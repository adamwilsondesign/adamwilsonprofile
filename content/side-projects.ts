/** "Built on the side": copy verbatim from the update brief. */

/** A stat line: strong segments render bold */
export type StatLine = { text: string; strong?: boolean }[]

export interface SideProject {
  id: string
  name: string
  stat: StatLine
  text: string
  /** image id in content/images.ts */
  image: string
  /** outbound link; empty = no link shown */
  href: string
}

export const sideProjects: SideProject[] = [
  {
    id: 'skinner',
    name: 'SKINNER',
    stat: [
      { text: '~$3M', strong: true },
      { text: ' sold · ' },
      { text: '500K', strong: true },
      { text: ' TikTok followers' },
    ],
    text: 'Counter-surveillance clothing and gear, built with a team of two. I took it from concept through R&D to manufacturing.',
    image: 'side-skinner',
    href: 'https://www.skinnerwear.com',
  },
  {
    id: 'lyminal',
    name: 'Lyminal',
    stat: [{ text: 'Tufts · Yale · UBC', strong: true }],
    text: 'A 2025 AI research lab. We tested whether AI helps young people’s mental health. As it was built, it didn’t.',
    image: 'side-lyminal',
    href: '', // TODO: Adam: Lyminal URL
  },
  {
    id: 'plated',
    name: 'Plated',
    stat: [{ text: 'Coming soon', strong: true }],
    text: 'A board game. Two Parisian chefs, one star.',
    image: 'side-plated',
    href: '', // TODO: Adam: Plated URL
  },
]
