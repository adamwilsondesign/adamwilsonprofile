/**
 * Image manifest. Every image slot on the site reads from here.
 *
 * To use a real photo: put the file in /public/images and set `src`
 * (e.g. '/images/hero-portrait.jpg'). Nothing else changes: MediaImage
 * switches from the labeled placeholder to <NuxtImg>. `ratio` is
 * width/height and reserves space (no layout shift).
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
  { id: 'hero-portrait', alt: 'Portrait of Adam Wilson', ratio: [4, 5], note: 'Portrait, Adam, present day, restrained editorial light.' },
  { id: 'chef-line', alt: 'A cook in chef whites on the line, early 2000s', ratio: [4, 5], note: 'Disposable camera, early 2000s, chef whites, on the line.' },
  { id: 'side-skinner', alt: 'SKINNER counter-surveillance clothing', ratio: [4, 3], note: 'SKINNER jacket product shot.' },
  { id: 'side-lyminal', alt: 'Robbie, a small AI device built by Lyminal', ratio: [4, 3], note: 'Lyminal: the Robbie device.' },
  { id: 'side-plated', alt: 'Plated board game', ratio: [4, 3], note: 'Plated board game art.' },
  { id: 'book-cover', alt: 'Agency Confidential book cover', ratio: [2, 3], note: 'Agency Confidential cover.' },
  { id: 'og', alt: 'Adam Wilson, Product chef', ratio: [1200, 630], note: 'Open Graph image, 1200×630.' },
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
