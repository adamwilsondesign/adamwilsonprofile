/** Site-wide settings. URLs marked TODO: Adam are placeholders. */

export const site = {
  name: 'Adam Wilson',
  role: 'Product chef.',
  title: 'Adam Wilson, Product chef',
  description:
    'Product and design leader. Twenty years owning products from first idea to acquisition, from the first mass-market wearable to an Emmy-winning AR broadcast.',
  /** Loading screen hold, in ms. A deliberate breath before the page begins. */
  loaderHoldMs: 1800,
}

/** Header and menu sections, in page order. `id` is the section anchor. */
export const nav = [
  { id: 'work', label: 'Work' },
  { id: 'side-projects', label: 'Side projects' },
  { id: 'about', label: 'About' },
  { id: 'contact', label: 'Contact' },
]

export const socials = [
  { label: 'LinkedIn', href: 'https://www.linkedin.com/' }, // TODO: Adam: LinkedIn URL
  { label: 'Instagram', href: 'https://instagram.com/' }, // TODO: Adam: Instagram URL
]

export const footer = {
  /** e.g. 'Photography: Name'. Hidden while empty. */
  photoCredits: '', // TODO: Adam: photo credits
  privacyHref: '#privacy', // TODO: Adam: privacy policy page
  year: new Date().getFullYear(),
}

export type ContactPathId = 'contact' | 'speaking' | 'advisory' | 'book'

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
const company: ContactField = { name: 'company', label: 'Company', type: 'text', autocomplete: 'organization' }
const message: ContactField = { name: 'message', label: 'Message', type: 'textarea', required: true }

export const contactPaths: ContactPath[] = [
  {
    // also covers podcasts and press
    id: 'contact',
    label: 'Get in touch',
    fields: [name, email, company, message],
  },
  {
    id: 'speaking',
    label: 'Speaking',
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
    id: 'advisory',
    label: 'Advisory',
    fields: [
      name,
      email,
      { ...company, required: true },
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
