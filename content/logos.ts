/**
 * Client and partner logos (public/logos/<slug>.svg). Generated: each SVG is
 * normalised to a single ink with white artwork as cut-outs and a viewBox
 * cropped to the artwork. They render through a CSS mask, so every logo takes
 * the surrounding text colour: one uniform colour across the site.
 * Replace "Typeset stand-in" files with official vectors when available.
 */
export interface Logo {
  name: string
  /** width / height of the artwork */
  aspect: number
  source: string
}

export const logos = {
  amazon: { name: "Amazon", aspect: 1.099, source: "Simple Icons (CC0)" },
  anthropic: { name: "Anthropic", aspect: 1.407, source: "Simple Icons (CC0)" },
  antler: { name: "Antler", aspect: 3.933, source: "Official website" },
  artinstitute: { name: "Vancouver Art Institute", aspect: 6.093, source: "Official website" },
  atimi: { name: "Atimi", aspect: 2.947, source: "Typeset stand-in — TODO: Adam" },
  berkeley: { name: "UC Berkeley", aspect: 3.112, source: "Wikimedia Commons" },
  bloomberg: { name: "Bloomberg", aspect: 4.994, source: "Wikimedia Commons" },
  cognizant: { name: "Cognizant", aspect: 4.348, source: "Simple Icons (CC0)" },
  coinbase: { name: "Coinbase", aspect: 5.132, source: "Simple Icons (CC0)" },
  discord: { name: "Discord", aspect: 1.304, source: "Simple Icons (CC0)" },
  disney: { name: "Disney", aspect: 2.352, source: "Wikimedia Commons" },
  epicgames: { name: "Epic Games", aspect: 0.864, source: "Simple Icons (CC0)" },
  figma: { name: "Figma", aspect: 0.701, source: "Simple Icons (CC0)" },
  generalelectric: { name: "GE", aspect: 1.000, source: "Simple Icons (CC0)" },
  googlegemini: { name: "Google Gemini", aspect: 4.158, source: "Wikimedia Commons (wordmark, flattened)" },
  headstream: { name: "Headstream", aspect: 6.134, source: "Typeset stand-in — TODO: Adam" },
  junglescout: { name: "Jungle Scout", aspect: 6.441, source: "Typeset stand-in — TODO: Adam" },
  lifung: { name: "Li & Fung", aspect: 5.613, source: "Official website" },
  lululemon: { name: "Lululemon", aspect: 1.007, source: "Wikimedia Commons (mark re-traced)" },
  nyse: { name: "New York Stock Exchange", aspect: 1.974, source: "Wikimedia Commons" },
  oculus: { name: "Oculus", aspect: 1.635, source: "Simple Icons (CC0)" },
  olympics: { name: "Olympics", aspect: 2.186, source: "Wikimedia Commons" },
  openai: { name: "OpenAI", aspect: 0.987, source: "Simple Icons (CC0)" },
  redbull: { name: "Red Bull", aspect: 1.739, source: "Simple Icons (CC0)" },
  reddit: { name: "Reddit", aspect: 1.000, source: "Simple Icons (CC0)" },
  rtfkt: { name: "RTFKT", aspect: 3.155, source: "Typeset stand-in — TODO: Adam" },
  samsung: { name: "Samsung", aspect: 5.899, source: "Simple Icons (CC0)" },
  shell: { name: "Shell", aspect: 1.076, source: "Simple Icons (CC0)" },
  shopify: { name: "Shopify", aspect: 0.882, source: "Simple Icons (CC0)" },
  techstars: { name: "Techstars", aspect: 3.978, source: "Typeset stand-in — TODO: Adam" },
  tufts: { name: "Tufts", aspect: 2.281, source: "Official website" },
  ubc: { name: "UBC", aspect: 1.968, source: "Typeset stand-in — TODO: Adam" },
  underarmour: { name: "Under Armour", aspect: 1.676, source: "Simple Icons (CC0)" },
  uniqlo: { name: "Uniqlo", aspect: 1.000, source: "Simple Icons (CC0)" },
  verizon: { name: "Verizon", aspect: 0.837, source: "Simple Icons (CC0)" },
  vfs: { name: "Vancouver Film School", aspect: 2.959, source: "Official website" },
  yale: { name: "Yale", aspect: 1.000, source: "Simple Icons (CC0)" },
} satisfies Record<string, Logo>

export type LogoSlug = keyof typeof logos
