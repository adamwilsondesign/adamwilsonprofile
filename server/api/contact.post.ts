/**
 * Contact form delivery via Resend.
 * Env: RESEND_API_KEY, CONTACT_TO_EMAIL, optional CONTACT_FROM_EMAIL,
 *      ENABLE_BOOK_PROPOSAL (the book path is rejected unless "true").
 * Spam: a honeypot field plus a per-IP rate limit (in-memory: per serverless
 * instance, so it's a speed bump rather than a wall; see docs/decisions.md).
 */
import { Resend } from 'resend'
import { contactPaths } from '~/content/config'

const WINDOW_MS = 10 * 60 * 1000
const MAX_PER_WINDOW = 5
const hits = new Map<string, number[]>()

function rateLimited(ip: string): boolean {
  const now = Date.now()
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS)
  recent.push(now)
  hits.set(ip, recent)
  if (hits.size > 5000) hits.clear()
  return recent.length > MAX_PER_WINDOW
}

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const escape = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!)

export default defineEventHandler(async (event) => {
  const body = await readBody<{ path?: string; fields?: Record<string, unknown>; website?: string }>(event)

  // Honeypot: pretend success so bots learn nothing
  if (body?.website) return { ok: true }

  const ip = getRequestIP(event, { xForwardedFor: true }) ?? 'unknown'
  if (rateLimited(ip)) {
    throw createError({ statusCode: 429, message: 'Too many messages. Please try again a little later.' })
  }

  const path = contactPaths.find((p) => p.id === body?.path)
  const bookEnabled = process.env.ENABLE_BOOK_PROPOSAL === 'true'
  if (!path || (path.flag === 'enableBookProposal' && !bookEnabled)) {
    throw createError({ statusCode: 400, message: 'Unknown contact path.' })
  }

  const fields: Record<string, string> = {}
  for (const f of path.fields) {
    const raw = body?.fields?.[f.name]
    const v = typeof raw === 'string' ? raw.trim().slice(0, f.type === 'textarea' ? 5000 : 300) : ''
    if (f.required && !v) throw createError({ statusCode: 400, message: `${f.label} is required.` })
    if (f.type === 'email' && v && !EMAIL.test(v)) {
      throw createError({ statusCode: 400, message: 'Enter a valid email address.' })
    }
    fields[f.name] = v
  }

  const config = useRuntimeConfig(event)
  const apiKey = process.env.RESEND_API_KEY || config.resendApiKey
  const to = process.env.CONTACT_TO_EMAIL || config.contactToEmail
  const from = process.env.CONTACT_FROM_EMAIL || config.contactFromEmail || 'Adam Wilson site <onboarding@resend.dev>'
  if (!apiKey || !to) {
    console.error('[contact] RESEND_API_KEY or CONTACT_TO_EMAIL is not set')
    throw createError({ statusCode: 503, message: 'The form isn’t connected yet. Please try again later.' })
  }

  const rows = path.fields.map((f) => ({ label: f.label, value: fields[f.name] || '—' }))
  const text = rows.map((r) => `${r.label}: ${r.value}`).join('\n\n')
  const html = `<h2 style="font-family:Georgia,serif">${escape(path.label)}</h2>${rows
    .map(
      (r) =>
        `<p style="font-family:Georgia,serif"><strong style="font-family:Arial,sans-serif;font-size:11px;text-transform:uppercase;letter-spacing:.05em">${escape(r.label)}</strong><br>${escape(r.value).replace(/\n/g, '<br>')}</p>`,
    )
    .join('')}`

  const resend = new Resend(apiKey)
  const { error } = await resend.emails.send({
    from,
    to: [to],
    replyTo: fields.email,
    subject: `[${path.label}] ${fields.name} via adamwilson site`,
    text,
    html,
  })
  if (error) {
    console.error('[contact] Resend error', error)
    throw createError({ statusCode: 502, message: 'The message couldn’t be sent. Please try again.' })
  }
  return { ok: true }
})
