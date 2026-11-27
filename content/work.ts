/**
 * The work gallery. Only facts from the brief (section 7). Invent nothing.
 * Missing facts are marked `TODO: Adam` and are not rendered.
 */

import type { LogoSlug } from './logos'

export interface WorkItem {
  id: string
  /** image id in content/images.ts */
  image: string
  title: string
  /** studio, company or role, as given */
  meta: string
  /** Only where known */
  year?: string
  /** One-line caption for the expanded view: the facts, shortened */
  caption: string
  /** Client / partner logos named in the facts (content/logos.ts) */
  logos?: LogoSlug[]
}

export const work: WorkItem[] = [
  { id: 'wearable', image: 'work-01', title: 'The first mass-market wearable', meta: 'Atimi', year: '2010–12', caption: 'The first mass-market wearable. Atimi, 2010–12.' },
  // TODO: Adam: year for items below
  { id: 'streaming', image: 'work-02', title: 'The first Netflix-style streaming box', meta: 'Atimi', caption: 'The first Netflix-style streaming box. Atimi.' },
  { id: 'wifi', image: 'work-03', title: 'The first Wi-Fi on a plane', meta: 'Atimi', caption: 'The first Wi-Fi on a plane, tested in the air. Atimi.' },
  { id: 'nyse', image: 'work-04', title: 'The New York Stock Exchange’s first app', meta: 'Atimi', caption: 'The New York Stock Exchange’s first app. Atimi.', logos: ['nyse'] },
  { id: 'bloomberg', image: 'work-05', title: 'The Bloomberg terminal', meta: 'Atimi', caption: 'The Bloomberg terminal, hardware and software. Atimi.', logos: ['bloomberg'] },
  { id: 'magicband', image: 'work-06', title: 'Disney MagicBand', meta: 'Atimi', caption: 'Disney MagicBand. Atimi.', logos: ['disney'] },
  { id: 'momentus', image: 'work-07', title: 'Momentus R&D', meta: 'Co-founded · Acquired by Cognizant', caption: 'R&D for Verizon, GE and Shell. Co-founded Momentus; acquired by Cognizant.', logos: ['verizon', 'generalelectric', 'shell', 'cognizant'] },
  { id: 'virtual-visions', image: 'work-08', title: 'Virtual Visions', meta: 'Uniqlo · Lululemon · Under Armour', caption: 'A 30,000 sq ft retail hardware factory in Hayward, for Uniqlo, Lululemon and Under Armour.', logos: ['uniqlo', 'lululemon', 'underarmour'] },
  { id: 'lululemon-mirror', image: 'work-09', title: 'Lululemon smart mirror', meta: 'R&D', caption: 'Lululemon smart mirror. R&D.', logos: ['lululemon'] },
  { id: 'jungle-scout', image: 'work-10', title: 'Jungle Scout', meta: 'Head of Product', caption: 'Jungle Scout, from Chrome extension to a $110M round. Head of Product.', logos: ['junglescout'] },
  { id: 'fnx', image: 'work-11', title: 'FNX 3D garment pipeline', meta: 'Employee #2 · Acquired by Li & Fung', caption: 'FNX, 3D garment pipeline. Employee #2; acquired by Li & Fung.', logos: ['lifung'] },
  { id: 'rampage', image: 'work-12', title: 'Red Bull Rampage live AR broadcast', meta: 'Polyform · Emmy', caption: 'Red Bull Rampage live AR broadcast. Emmy. Polyform.', logos: ['redbull'] },
  { id: 'olympics', image: 'work-13', title: 'Olympics broadcast AR', meta: 'Polyform · Emmy nomination', caption: 'Olympics broadcast AR. Emmy nomination. Polyform.', logos: ['olympics'] },
  { id: 'rtfkt', image: 'work-14', title: 'RTFKT digital sneakers', meta: 'Polyform', caption: 'RTFKT digital sneakers. Polyform.', logos: ['rtfkt'] },
]
