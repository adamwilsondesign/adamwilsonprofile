/** Site-wide settings. URLs marked TODO: Adam are placeholders. */

export const site = {
  name: 'Adam Wilson',
  role: 'Product chef.',
  title: 'Adam Wilson — Product chef.',
  description:
    'Adam Wilson: twenty years designing and building products for the biggest companies in tech, a Red Seal chef before that. Speaker, advisor and author.',
  /** Loading screen hold, in ms. A deliberate breath before the page begins. */
  loaderHoldMs: 1800,
}

export const socials = [
  { label: 'Instagram', href: 'https://instagram.com/' }, // TODO: Adam: Instagram URL
  { label: 'LinkedIn', href: 'https://www.linkedin.com/' }, // TODO: Adam: LinkedIn URL
]

export const footer = {
  photoCredits: 'Photography: TODO: Adam', // TODO: Adam: photo credits
  privacyHref: '#privacy', // TODO: Adam: privacy policy page
  year: new Date().getFullYear(),
}

export const ventures = {
  skinner: { name: 'SKINNER', href: '' }, // TODO: Adam: SKINNER URL
  lyminal: { name: 'Lyminal', href: '' }, // TODO: Adam: Lyminal URL
  plated: { name: 'Plated', href: '' }, // TODO: Adam: Plated URL
}

export const partners = ['Anthropic', 'OpenAI', 'Google Gemini', 'Figma', 'Shopify']
export const mentorship = [
  'Techstars LA',
  'Antler',
  'Headstream',
  'Vancouver Art Institute',
  'Vancouver Film School',
]

export type ContactPathId = 'speaking' | 'press' | 'advisory' | 'book'

export interface ContactField {
  name: string
  label: string
  type: 'text' | 'email' | 'date' | 'textarea' | 'select'
  required?: boolean
  options?: string[]
  autocomplete?: string
}

export interface ContactPath {
  id: ContactPathId
  label: string
  note?: string
  /** Hidden unless the ENABLE_BOOK_PROPOSAL build flag is true */
  flag?: 'enableBookProposal'
  fields: ContactField[]
}

const name: ContactField = { name: 'name', label: 'Name', type: 'text', required: true, autocomplete: 'name' }
const email: ContactField = { name: 'email', label: 'Email', type: 'email', required: true, autocomplete: 'email' }
const message: ContactField = { name: 'message', label: 'Message', type: 'textarea', required: true }

export const contactPaths: ContactPath[] = [
  {
    id: 'speaking',
    label: 'Speaking',
    note: 'Booking 2027.',
    fields: [
      name,
      email,
      { name: 'event', label: 'Event', type: 'text', required: true },
      { name: 'date', label: 'Date', type: 'date' },
      { name: 'location', label: 'Location', type: 'text' },
      { name: 'audience', label: 'Audience size', type: 'text' },
      message,
    ],
  },
  {
    id: 'press',
    label: 'Podcasts & press',
    fields: [
      name,
      email,
      { name: 'outlet', label: 'Outlet', type: 'text', required: true },
      { name: 'format', label: 'Format', type: 'text' },
      { name: 'deadline', label: 'Deadline', type: 'date' },
      message,
    ],
  },
  {
    id: 'advisory',
    label: 'Advisory & mentoring',
    fields: [
      name,
      email,
      { name: 'company', label: 'Company', type: 'text', required: true },
      { name: 'stage', label: 'Stage', type: 'text' },
      { name: 'need', label: 'What you need', type: 'text' },
      message,
    ],
  },
  {
    id: 'book',
    label: 'Book',
    note: 'For editors.',
    flag: 'enableBookProposal',
    fields: [name, email, { name: 'publisher', label: 'Publisher / agency', type: 'text', required: true }, message],
  },
]
