/**
 * The work timeline, newest first. Copy verbatim from the update brief.
 * No invented numbers, clients, roles or dates: gaps are `TODO: Adam` here
 * in the data and never rendered.
 */
import type { LogoSlug } from './logos'

export interface Stat {
  /** the big number, as written ("0 → $8M", "Emmy") */
  value: string
  /** the small label; some stats have none */
  label?: string
}

export interface Role {
  id: string
  company: string
  role: string
  /** shown in the header line; omitted when unknown */
  years?: string
  /** label in the year rail; "—" when unknown */
  railYear: string
  summary: string
  /** image id in content/images.ts */
  image: string
  /** three callouts; Atimi uses `list` instead */
  stats?: [Stat, Stat, Stat]
  list?: string[]
  logos: LogoSlug[]
  owned?: string[]
  more?: string
}

export const roles: Role[] = [
  {
    id: 'lazer',
    image: 'role-lazer',
    company: 'Lazer Technologies',
    role: 'Head of Product Design',
    years: '2026–now',
    railYear: '2026',
    summary: 'Turned a money-losing design department into a profitable one, and rebuilt it around AI.',
    stats: [
      { value: '45', label: 'projects scoped, sold and shipped' },
      { value: 'Break-even → 63%', label: 'margin' },
      { value: '+150%', label: 'revenue' },
    ],
    logos: ['anthropic', 'shopify', 'figma'],
    owned: ['P&L', 'team', 'sales', 'AI transformation', 'delivery'],
    more: 'We do forward deployed design and engineering with Anthropic, Shopify and Figma, inside big companies, getting AI working across how they design, build and ship. I cut the team by two-thirds and rebuilt it 144% larger.',
  },
  {
    id: 'polyform',
    image: 'role-polyform',
    company: 'Polyform',
    role: 'Co-founder',
    years: '2020–2026',
    railYear: '2020',
    summary: 'Built a studio from nothing, won an Emmy, and sold it.',
    stats: [
      { value: '0 → 40+', label: 'people' },
      { value: 'Emmy', label: 'Red Bull Rampage AR broadcast and app' },
      { value: 'Acquired' },
    ],
    logos: ['redbull', 'nike', 'epicgames', 'paramount', 'universal', 'rtfkt', 'gamestop'],
    owned: ['P&L', 'sales', 'CEO duties', 'hiring', 'the sale'],
    more: 'Three co-founders. Zero to $10M+ revenue at 70%+ margins. Profits funded SKINNER, a GameStop NFT platform partnership, and DesignBake, which became North America’s number one cannabis design agency. Emmy nomination for the Olympics, plus an Auggie, Webbies, Awwwards and Red Dots.',
  },
  {
    id: 'fnx',
    image: 'role-fnx',
    company: 'FNX',
    role: 'Hire #2, Head of Product',
    years: '2018–2020',
    railYear: '2018',
    summary: 'The whole product and design department, from day one to acquisition.',
    stats: [
      { value: 'Hire #2' },
      { value: 'Dozens', label: 'of client stakeholders' },
      { value: 'Acquired', label: 'by Li & Fung' },
    ],
    logos: ['lifung'],
    owned: ['roadmap', 'product management', 'design', 'brand and marketing'],
    more: 'Worked directly with the acquirer to shape the product for their business.',
  },
  {
    id: 'jungle-scout',
    image: 'role-jungle-scout',
    company: 'Jungle Scout',
    role: 'Head of Product',
    years: '2017–2019',
    railYear: '2017',
    summary: 'From a Chrome extension to the number one platform for Amazon sellers in the world.',
    stats: [
      { value: '3×', label: 'user base' },
      { value: '2×+', label: 'every retention metric' },
      { value: '6 products → 1', label: 'platform' },
    ],
    logos: ['junglescout'],
    owned: ['roadmap', 'platform integration', 'product team'],
    more: 'The company raised $110 million during my tenure.',
  },
  {
    id: 'virtual-visions',
    image: 'role-virtual-visions',
    company: 'Virtual Visions',
    role: 'Product, hardware and software lead',
    // TODO: Adam: years for Virtual Visions (header line and year rail)
    railYear: '—',
    summary: 'Retail hardware spun out of Momentus, from zero to Fortune 500 stores.',
    stats: [
      { value: '0 → 1,000+', label: 'devices in stores' },
      { value: '20+', label: 'states and provinces' },
      { value: '6', label: 'industrial designers hired and led' },
    ],
    logos: ['uniqlo', 'lululemon', 'underarmour', 'tempursealy'],
    owned: ['product definition', 'hardware design', 'all software'],
    more: 'Sole owner of the software, both the fleet-management system and the experience on the devices. With clients from the first requirements meeting to in-store training.',
  },
  {
    id: 'momentus',
    image: 'role-momentus',
    company: 'Momentus',
    role: 'Founding designer',
    years: '2012–2015',
    railYear: '2012',
    summary: 'First design hire. Built the department and ran it through to acquisition.',
    stats: [
      { value: '0 → 28', label: 'team' },
      { value: '0 → $8M', label: 'design revenue' },
      { value: 'Acquired', label: 'by Cognizant' },
    ],
    logos: ['verizon', 'generalelectric', 'shell', 'samsung', 'oculus', 'reddit'],
    owned: ['sales', 'scoping', 'staffing', 'recruiting', 'delivery'],
    more: 'Margins above 50% the whole way. Clients won a Red Dot and several Awwwards.',
  },
  {
    id: 'atimi',
    image: 'role-atimi',
    company: 'Atimi',
    role: 'Director of Product Design',
    years: '2010–2012',
    railYear: '2010',
    summary: 'The studio had seven apps in the App Store the day it opened. Some of what we made was first.',
    list: [
      'The first mass-market wearable',
      'The first Netflix-style streaming box',
      'The first Wi-Fi on a plane',
      'The NYSE’s first app',
      'The Bloomberg terminal, hardware and software',
    ],
    logos: ['nike', 'disney', 'google', 'amazon', 'bloomberg', 'nyse'],
  },
]
