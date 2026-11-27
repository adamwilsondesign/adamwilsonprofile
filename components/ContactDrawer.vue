<script setup lang="ts">
/**
 * Short form for one contact path, in a drawer from the right edge.
 * Fields come from content/config.ts. Posts to /api/contact (Resend).
 */
import { computed, nextTick, reactive, ref, watch } from 'vue'
import { gsap } from 'gsap'
import { contactPaths, type ContactPath } from '~/content/config'

const book = useBook()
const root = ref<HTMLElement | null>(null)
const panel = ref<HTMLElement | null>(null)
const visible = ref(false)
const path = ref<ContactPath | null>(null)
const values = reactive<Record<string, string>>({})
const honeypot = ref('')
const status = ref<'idle' | 'sending' | 'sent' | 'error'>('idle')
const errorMsg = ref('')
const fieldErrors = reactive<Record<string, string>>({})
const active = computed(() => visible.value)

useFocusTrap(root, active, () => close(), () => panel.value?.querySelector<HTMLElement>('input, textarea'))

async function open(id: string) {
  const p = contactPaths.find((c) => c.id === id)
  if (!p) return
  path.value = p
  Object.keys(values).forEach((k) => delete values[k])
  Object.keys(fieldErrors).forEach((k) => delete fieldErrors[k])
  p.fields.forEach((f) => (values[f.name] = ''))
  status.value = 'idle'
  errorMsg.value = ''
  visible.value = true
  book.lock()
  await nextTick()
  if (!book.state.reduced && panel.value && root.value) {
    gsap.fromTo(panel.value, { xPercent: 100 }, { xPercent: 0, duration: 0.9, ease: 'expo.out' })
    gsap.fromTo(root.value.querySelector('.drawer__scrim'), { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.5 })
  }
}

function close() {
  if (!visible.value) return
  const finish = () => {
    visible.value = false
    book.state.contactPath = null
    book.unlock()
  }
  if (book.state.reduced || !panel.value || !root.value) return finish()
  gsap.to(root.value.querySelector('.drawer__scrim'), { autoAlpha: 0, duration: 0.4 })
  gsap.to(panel.value, { xPercent: 100, duration: 0.6, ease: 'expo.in', onComplete: finish })
}

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function validate(): boolean {
  Object.keys(fieldErrors).forEach((k) => delete fieldErrors[k])
  for (const f of path.value?.fields ?? []) {
    const v = (values[f.name] ?? '').trim()
    if (f.required && !v) fieldErrors[f.name] = `${f.label} is required.`
    else if (f.type === 'email' && v && !EMAIL.test(v)) fieldErrors[f.name] = 'Enter a valid email address.'
  }
  const first = Object.keys(fieldErrors)[0]
  if (first) document.getElementById(`f-${first}`)?.focus()
  return !first
}

async function submit() {
  if (!path.value || status.value === 'sending' || !validate()) return
  status.value = 'sending'
  errorMsg.value = ''
  try {
    await $fetch('/api/contact', {
      method: 'POST',
      body: { path: path.value.id, fields: { ...values }, website: honeypot.value },
    })
    status.value = 'sent'
    await nextTick()
    document.getElementById('drawer-status')?.focus()
  } catch (e: unknown) {
    const err = e as { data?: { message?: string; statusMessage?: string } }
    errorMsg.value =
      err.data?.message || err.data?.statusMessage || 'Something went wrong. Please try again in a moment.'
    status.value = 'error'
  }
}

watch(
  () => book.state.contactPath,
  (id) => {
    if (id && !visible.value) open(id)
  },
)
</script>

<template>
  <div v-if="visible && path" ref="root" class="drawer" data-fixed-ui>
    <div class="drawer__scrim" @click="close" />
    <div
      ref="panel"
      class="drawer__panel r-surface"
      role="dialog"
      aria-modal="true"
      aria-labelledby="drawer-title"
    >
      <div class="drawer__head">
        <h2 id="drawer-title" class="drawer__title">{{ path.label }}</h2>
        <button type="button" class="label drawer__close" @click="close">Close</button>
      </div>
      <p v-if="path.note" class="drawer__note"><em>{{ path.note }}</em></p>

      <div v-if="status === 'sent'" id="drawer-status" class="drawer__state" tabindex="-1" role="status">
        <p class="drawer__state-title">Sent.</p>
        <p>Thank you. Your note is on its way to Adam.</p>
        <button type="button" class="label drawer__btn" @click="close">Close</button>
      </div>

      <form v-else class="drawer__form" novalidate @submit.prevent="submit">
        <div v-for="f in path.fields" :key="f.name" class="field" :class="{ 'has-error': fieldErrors[f.name] }">
          <label :for="`f-${f.name}`" class="label">{{ f.label }}<span v-if="f.required" aria-hidden="true"> *</span></label>
          <textarea
            v-if="f.type === 'textarea'"
            :id="`f-${f.name}`"
            v-model="values[f.name]"
            :name="f.name"
            rows="5"
            :required="f.required"
            :aria-invalid="fieldErrors[f.name] ? 'true' : undefined"
            :aria-describedby="fieldErrors[f.name] ? `e-${f.name}` : undefined"
            maxlength="5000"
          />
          <input
            v-else
            :id="`f-${f.name}`"
            v-model="values[f.name]"
            :name="f.name"
            :type="f.type"
            :autocomplete="f.autocomplete"
            :required="f.required"
            :aria-invalid="fieldErrors[f.name] ? 'true' : undefined"
            :aria-describedby="fieldErrors[f.name] ? `e-${f.name}` : undefined"
            maxlength="300"
          >
          <p v-if="fieldErrors[f.name]" :id="`e-${f.name}`" class="field__error">{{ fieldErrors[f.name] }}</p>
        </div>

        <!-- Honeypot: hidden from people, tempting to bots -->
        <div class="hp" aria-hidden="true">
          <label for="f-website">Website</label>
          <input id="f-website" v-model="honeypot" name="website" type="text" tabindex="-1" autocomplete="off">
        </div>

        <p v-if="status === 'error'" class="drawer__error" role="alert">{{ errorMsg }}</p>

        <button type="submit" class="label drawer__btn" :disabled="status === 'sending'">
          {{ status === 'sending' ? 'Sending…' : 'Send' }}
        </button>
        <p class="drawer__fine">* Required. Your details are only used to reply to you.</p>
      </form>
    </div>
  </div>
</template>

<style scoped>
.drawer {
  position: fixed;
  inset: 0;
  z-index: 130;
}
.drawer__scrim {
  position: absolute;
  inset: 0;
  background: rgb(13 12 11 / 0.55);
}
.drawer__panel {
  position: absolute;
  top: 0;
  right: 0;
  bottom: 0;
  width: min(560px, 100vw);
  overflow-y: auto;
  overscroll-behavior: contain;
  padding: 28px 24px 40px;
  background: var(--bg);
  color: var(--ink);
}
.drawer__head {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 16px;
}
.drawer__title {
  font-size: 44px;
  line-height: 1;
}
.drawer__close {
  padding: 8px 0;
}
.drawer__note {
  margin-top: 6px;
  font-size: 22px;
  color: var(--muted);
}
.drawer__form {
  margin-top: 32px;
  display: grid;
  gap: 20px;
}
.field {
  display: grid;
  gap: 8px;
}
.field label {
  color: var(--muted);
}
.field input,
.field textarea {
  width: 100%;
  font: inherit;
  font-size: 20px;
  color: var(--ink);
  background: transparent;
  border: 0;
  border-bottom: 1px solid var(--line);
  padding: 6px 0 8px;
  border-radius: 0;
}
.field textarea {
  resize: vertical;
  border: 1px solid var(--line);
  padding: 10px;
}
.field input:focus-visible,
.field textarea:focus-visible {
  outline: none;
  border-color: var(--ink);
  box-shadow: 0 1px 0 0 var(--ink);
}
.field.has-error input,
.field.has-error textarea {
  border-color: #a3271c;
}
.field__error,
.drawer__error {
  color: #a3271c;
  font-size: 16px;
}
.drawer__btn {
  justify-self: start;
  margin-top: 8px;
  padding: 12px 20px 11px;
  border-radius: 999px;
  background: var(--ink);
  color: var(--bg);
}
.drawer__btn:disabled {
  opacity: 0.6;
  cursor: progress;
}
.drawer__fine {
  font-size: 14px;
  color: var(--muted);
}
.drawer__state {
  margin-top: 40px;
  display: grid;
  gap: 12px;
  font-size: 20px;
}
.drawer__state:focus {
  outline: none;
}
.drawer__state-title {
  font-family: var(--font-display);
  text-transform: uppercase;
  font-size: 64px;
  line-height: 0.9;
}
.hp {
  position: absolute;
  left: -10000px;
  width: 1px;
  height: 1px;
  overflow: hidden;
}
@media (min-width: 1024px) {
  .drawer__panel {
    padding: 44px 48px 56px;
  }
  .drawer__title {
    font-size: 56px;
  }
}
</style>
