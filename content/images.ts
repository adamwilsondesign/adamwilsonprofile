/**
 * Image manifest. Every image slot on the site reads from here.
 *
 * To use a real photo: put the file in /public/images and set `src`
 * (e.g. '/images/hero-portrait.jpg'). Nothing else changes:
 * the component switches from the labeled placeholder to <NuxtImg>.
 * `ratio` is width/height and reserves space (no layout shift).
 */

export interface ImageEntry {
  id: string
  alt: string
  /** [width, height]: used for aspect-ratio and intrinsic size */
  ratio: [number, number]
  /** Art direction note shown on the placeholder */
  note: string
  src?: string
}

const list: ImageEntry[] = [
  // Hero
  { id: 'hero-portrait', alt: 'Portrait of Adam Wilson', ratio: [16, 10], note: 'Portrait, Adam, present day, restrained editorial light.' },

  // 01 Front of house
  { id: 'foh-room', alt: 'A dining room before service', ratio: [1024, 900], note: 'Front of house before service: linen, low light, an empty room. No plated food.' },
  { id: 'foh-detail', alt: 'Detail of Adam in present day', ratio: [3, 2], note: 'Portrait detail, Adam, present day, same light as the hero.' },
  { id: 'line-01', alt: 'Cooks on the line, early 2000s', ratio: [754, 900], note: 'Disposable camera, early 2000s, chef whites, on the line.' },
  { id: 'line-02', alt: 'A kitchen during service, early 2000s', ratio: [3, 2], note: 'Disposable camera, early 2000s, chef whites, on the line.' },
  { id: 'line-03', alt: 'Adam in chef whites, early 2000s', ratio: [3, 2], note: 'Disposable camera, early 2000s, chef whites, on the line.' },

  // 02 The work
  { id: 'work-studio', alt: 'A design studio around 2010', ratio: [1024, 900], note: 'Studio, circa 2010: Photoshop on screen, printed specs stacked like phone books.' },
  { id: 'work-hardware', alt: 'Hardware from the Hayward factory era', ratio: [3, 2], note: 'Archival: the Hayward factory floor or smart-store hardware.' },
  { id: 'work-boxed', alt: 'Archival product image', ratio: [3, 2], note: 'Archival product shot, editorial crop. Supply from the work archive.' },

  // 03 Back of house
  { id: 'boh-01', alt: 'A crew at night, lit by direct flash', ratio: [1024, 900], note: 'Direct flash, night, crew energy, no identifiable people.' },
  { id: 'boh-02', alt: 'A crew at night, lit by direct flash', ratio: [3, 2], note: 'Direct flash, night, crew energy, no identifiable people.' },
  { id: 'boh-03', alt: 'A crew at night, lit by direct flash', ratio: [754, 900], note: 'Direct flash, night, crew energy, no identifiable people.' },

  // 04 Now
  { id: 'now-portrait', alt: 'Adam Wilson at work today', ratio: [1024, 900], note: 'Adam at work now, natural light, working session not posed.' },
  { id: 'now-mentoring', alt: 'Adam mentoring founders', ratio: [3, 2], note: 'Mentoring or teaching: a room of founders or students, candid.' },
  { id: 'venture-skinner', alt: 'SKINNER counter-surveillance jacket', ratio: [4, 5], note: 'SKINNER jacket product shot.' },
  { id: 'venture-lyminal', alt: 'Robbie, a small AI device for kids', ratio: [4, 5], note: 'Robbie device.' },
  { id: 'venture-plated', alt: 'Plated board game art', ratio: [4, 5], note: 'Plated board game art.' },
  { id: 'book-cover', alt: 'Agency Confidential book cover', ratio: [2, 3], note: 'Agency Confidential cover. Placeholder until cover art exists.' },

  // Menu thumbnails
  { id: 'thumb-01', alt: '', ratio: [168, 208], note: 'Menu thumb: front of house.' },
  { id: 'thumb-02', alt: '', ratio: [168, 208], note: 'Menu thumb: the work.' },
  { id: 'thumb-03', alt: '', ratio: [168, 208], note: 'Menu thumb: back of house.' },
  { id: 'thumb-04', alt: '', ratio: [168, 208], note: 'Menu thumb: now.' },
  { id: 'thumb-05', alt: '', ratio: [168, 208], note: 'Menu thumb: connect.' },

  // Work gallery (one per work item; see content/work.ts)
  ...Array.from({ length: 14 }, (_, i): ImageEntry => {
    const n = String(i + 1).padStart(2, '0')
    return { id: `work-${n}`, alt: '', ratio: [1, 1], note: `Work item ${n}: archival or product image.` }
  }),

  // Social sharing
  { id: 'og', alt: 'Adam Wilson, Product chef.', ratio: [1200, 630], note: 'Open Graph image, 1200×630.' },
]

/**
 * Stock stand-ins (Lorem Picsum / Unsplash licence) so the layout can be judged
 * with real photography. Each lives at /public/images/stock/<id>.jpg. Set an
 * entry's own `src` to override, or flip this off to see the labeled placeholders.
 */
const USE_STOCK = true
const STOCK = new Set(list.filter((i) => i.id !== 'og').map((i) => i.id))

export const images: Record<string, ImageEntry> = Object.fromEntries(
  list.map((i) => [
    i.id,
    { ...i, src: i.src ?? (USE_STOCK && STOCK.has(i.id) ? `/images/stock/${i.id}.jpg` : undefined) },
  ]),
)

export function img(id: string): ImageEntry {
  const entry = images[id]
  if (!entry) throw new Error(`[images] unknown image id "${id}"`)
  return entry
}
