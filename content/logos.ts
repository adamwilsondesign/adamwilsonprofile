/**
 * Logos. Each entry: name, file in /public/logos (or null), approved, aspect
 * (width / height of the artwork, from the file).
 *
 * `approved: true` renders the SVG through a CSS mask, so every logo takes
 * the surrounding ink. Anything without an approved file renders as a neat
 * typeset wordmark placeholder. Adam to confirm or replace files; never use
 * the Olympic rings.
 */
export interface Logo {
  name: string
  file: string | null
  approved: boolean
  aspect: number | null
}

export const logos = {
  anthropic: { name: "Anthropic", file: "/logos/anthropic.svg", approved: true, aspect: 1.407 },
  shopify: { name: "Shopify", file: "/logos/shopify.svg", approved: true, aspect: 0.882 },
  figma: { name: "Figma", file: "/logos/figma.svg", approved: true, aspect: 0.701 },
  nike: { name: "Nike", file: "/logos/nike.svg", approved: true, aspect: 2.757 },
  disney: { name: "Disney", file: "/logos/disney.svg", approved: true, aspect: 2.352 },
  amazon: { name: "Amazon", file: "/logos/amazon.svg", approved: true, aspect: 1.099 },
  google: { name: "Google", file: "/logos/google.svg", approved: true, aspect: 0.975 },
  bloomberg: { name: "Bloomberg", file: "/logos/bloomberg.svg", approved: true, aspect: 4.994 },
  nyse: { name: "New York Stock Exchange", file: "/logos/nyse.svg", approved: true, aspect: 1.974 },
  verizon: { name: "Verizon", file: "/logos/verizon.svg", approved: true, aspect: 0.837 },
  samsung: { name: "Samsung", file: "/logos/samsung.svg", approved: true, aspect: 5.899 },
  redbull: { name: "Red Bull", file: "/logos/redbull.svg", approved: true, aspect: 1.739 },
  epicgames: { name: "Epic Games", file: "/logos/epicgames.svg", approved: true, aspect: 0.864 },
  paramount: { name: "Paramount", file: "/logos/paramount.svg", approved: true, aspect: 1.234 },
  coinbase: { name: "Coinbase", file: "/logos/coinbase.svg", approved: true, aspect: 5.132 },
  reddit: { name: "Reddit", file: "/logos/reddit.svg", approved: true, aspect: 1.000 },
  discord: { name: "Discord", file: "/logos/discord.svg", approved: true, aspect: 1.304 },
  niantic: { name: "Niantic", file: "/logos/niantic.svg", approved: true, aspect: 0.771 },
  magicleap: { name: "Magic Leap", file: "/logos/magicleap.svg", approved: true, aspect: 3.581 },
  lululemon: { name: "Lululemon", file: "/logos/lululemon.svg", approved: true, aspect: 1.007 },
  openai: { name: "OpenAI", file: "/logos/openai.svg", approved: true, aspect: 0.987 },
  googlegemini: { name: "Google Gemini", file: "/logos/googlegemini.svg", approved: true, aspect: 4.158 },
  generalelectric: { name: "GE", file: "/logos/generalelectric.svg", approved: true, aspect: 1.000 },
  shell: { name: "Shell", file: "/logos/shell.svg", approved: true, aspect: 1.076 },
  oculus: { name: "Oculus", file: "/logos/oculus.svg", approved: true, aspect: 1.635 },
  uniqlo: { name: "Uniqlo", file: "/logos/uniqlo.svg", approved: true, aspect: 1.000 },
  underarmour: { name: "Under Armour", file: "/logos/underarmour.svg", approved: true, aspect: 1.676 },
  universal: { name: "Universal", file: "/logos/universal.svg", approved: true, aspect: 1.859 },
  rtfkt: { name: "RTFKT", file: null, approved: false, aspect: null }, // TODO: Adam: approved SVG
  gamestop: { name: "GameStop", file: "/logos/gamestop.svg", approved: true, aspect: 4.478 },
  opensea: { name: "OpenSea", file: "/logos/opensea.svg", approved: true, aspect: 1.000 },
  moonpay: { name: "MoonPay", file: null, approved: false, aspect: null }, // TODO: Adam: approved SVG
  ro: { name: "Ro", file: null, approved: false, aspect: null }, // TODO: Adam: approved SVG
  classdojo: { name: "ClassDojo", file: null, approved: false, aspect: null }, // TODO: Adam: approved SVG
  nooks: { name: "Nooks", file: null, approved: false, aspect: null }, // TODO: Adam: approved SVG
  mercedes: { name: "Mercedes F1", file: "/logos/mercedes.svg", approved: true, aspect: 1.000 },
  nba: { name: "NBA", file: "/logos/nba.svg", approved: true, aspect: 0.452 },
  nhl: { name: "NHL", file: "/logos/nhl.svg", approved: true, aspect: 0.884 },
  lifung: { name: "Li & Fung", file: "/logos/lifung.svg", approved: true, aspect: 5.613 },
  junglescout: { name: "Jungle Scout", file: null, approved: false, aspect: null }, // TODO: Adam: approved SVG
  tempursealy: { name: "Tempur Sealy", file: null, approved: false, aspect: null }, // TODO: Adam: approved SVG
  techstars: { name: "Techstars LA", file: null, approved: false, aspect: null }, // TODO: Adam: approved SVG
  antler: { name: "Antler", file: "/logos/antler.svg", approved: true, aspect: 3.933 },
  headstream: { name: "Headstream", file: null, approved: false, aspect: null }, // TODO: Adam: approved SVG
  artinstitute: { name: "Vancouver Art Institute", file: "/logos/artinstitute.svg", approved: true, aspect: 6.093 },
  vfs: { name: "Vancouver Film School", file: "/logos/vfs.svg", approved: true, aspect: 2.959 },
  berkeley: { name: "UC Berkeley", file: "/logos/berkeley.svg", approved: true, aspect: 3.112 },
} satisfies Record<string, Logo>

export type LogoSlug = keyof typeof logos

/** "Those I've cooked with.", rendered in this order */
export const wall: LogoSlug[] = [
  'anthropic', 'shopify', 'figma', 'nike', 'disney', 'amazon', 'google', 'bloomberg', 'nyse', 'verizon',
  'samsung', 'redbull', 'epicgames', 'paramount', 'coinbase', 'reddit', 'discord', 'niantic', 'magicleap', 'lululemon',
]

/** Reserve list: kept in data, not rendered */
export const reserve: LogoSlug[] = [
  'openai', 'googlegemini', 'generalelectric', 'shell', 'oculus', 'uniqlo', 'underarmour', 'universal', 'rtfkt',
  'gamestop', 'opensea', 'moonpay', 'ro', 'classdojo', 'nooks', 'mercedes', 'nba', 'nhl',
]

/** Mentorship row */
export const mentorshipLogos: LogoSlug[] = ['techstars', 'antler', 'headstream', 'artinstitute', 'vfs', 'berkeley']
