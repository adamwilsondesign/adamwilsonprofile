/**
 * Chapter map. Four story spines plus Connect (which, like Root Food's,
 * only appears once you arrive). Names, groupings and page order live here.
 *
 * A chapter is one spine; it holds several "pages" (horizontal sections on
 * desktop, stacked blocks on mobile). Each page sets its own register, so
 * surface/crew can switch at chapter or page boundaries.
 */
import { copy, firstsSetList } from './copy'
import { partners, mentorship, ventures, clientsA, clientsD, lyminalPartners } from './config'
import type { LogoSlug } from './logos'

export type Register = 'surface' | 'crew'

export type Page =
  | { type: 'intro'; register: Register; heading: string; paragraphs: string[]; title: string[] }
  | { type: 'media'; register: Register; image: string; size?: 'wide' | 'narrow' }
  | { type: 'mediaCaption'; register: Register; image: string; heading?: string; paragraphs: string[]; variant?: 'default' | 'shifted' }
  | { type: 'boxed'; register: Register; image: string }
  | { type: 'text'; register: Register; heading?: string; paragraphs: string[] }
  | { type: 'line'; register: Register; heading?: string; text: string }
  | { type: 'setList'; register: Register; lead: string; items: string[] }
  | { type: 'story'; register: Register; index: number; total: number; heading?: string; text: string }
  | { type: 'logos'; register: Register; label: string; logos: LogoSlug[] }
  | { type: 'venture'; register: Register; name: string; href: string; image: string; text: string; logos?: LogoSlug[] }
  | { type: 'book'; register: Register; title: string; status: string; text: string; image: string }
  | { type: 'gallery'; register: Register; heading: string }

/** Cookbook binding for the chapter's spine: cloth colour and foil/ink colour */
export interface Binding {
  cloth: string
  foil: string
  /** metallic foil (gilt sheen) vs flat ink */
  metal?: boolean
}

export interface Chapter {
  id: string
  /** 01, 02… */
  number: string
  /** Spelled number for the label row ("One") */
  word: string
  /** Short name, used on the spine */
  name: string
  /** Display title lines for the giant heading */
  title: string[]
  /** Register of the spine and menu column */
  register: Register
  binding: Binding
  thumb: string
  pages: Page[]
}

const [storyLast, ...storiesRev] = [...copy.F.paragraphs].reverse()
const stories = storiesRev.reverse()

export const chapters: Chapter[] = [
  {
    id: 'front-of-house',
    number: '01',
    word: 'One',
    name: 'Front of house',
    title: ['Front', 'of house'],
    register: 'surface',
    binding: { cloth: '#e6dcc6', foil: '#6b1e1a' },
    thumb: 'thumb-01',
    pages: [
      { type: 'intro', register: 'surface', heading: copy.A.heading, paragraphs: [copy.A.paragraphs[0]!], title: ['Front', 'of house'] },
      { type: 'logos', register: 'surface', label: 'Made for', logos: clientsA },
      { type: 'media', register: 'surface', image: 'foh-room' },
      { type: 'line', register: 'surface', text: copy.A.paragraphs[1]! },
      // Crew register begins: "This is the back."
      { type: 'media', register: 'crew', image: 'line-01', size: 'narrow' },
      { type: 'mediaCaption', register: 'crew', image: 'line-02', heading: copy.B.heading, paragraphs: [copy.B.paragraphs[0]!], variant: 'shifted' },
      { type: 'text', register: 'crew', paragraphs: [copy.B.paragraphs[1]!] },
      { type: 'boxed', register: 'crew', image: 'line-03' },
      { type: 'line', register: 'crew', text: copy.B.paragraphs[2]! },
    ],
  },
  {
    id: 'the-work',
    number: '02',
    word: 'Two',
    name: 'The work',
    title: ['The', 'work'],
    register: 'surface',
    binding: { cloth: '#9b4429', foil: '#f0e3c6', metal: true },
    thumb: 'thumb-02',
    pages: [
      { type: 'intro', register: 'surface', heading: copy.C.heading, paragraphs: [copy.C.paragraphs[0]!], title: ['The', 'work'] },
      { type: 'media', register: 'surface', image: 'work-studio' },
      { type: 'setList', register: 'surface', lead: firstsSetList.lead, items: firstsSetList.items },
      { type: 'mediaCaption', register: 'surface', image: 'work-hardware', heading: copy.D.heading, paragraphs: copy.D.paragraphs },
      { type: 'logos', register: 'surface', label: 'Built with, built for, bought by', logos: clientsD },
      { type: 'boxed', register: 'surface', image: 'work-boxed' },
      { type: 'gallery', register: 'surface', heading: 'The work' },
    ],
  },
  {
    id: 'back-of-house',
    number: '03',
    word: 'Three',
    name: 'Back of house',
    title: ['Back', 'of house'],
    register: 'crew',
    binding: { cloth: '#171513', foil: '#c9a457', metal: true },
    thumb: 'thumb-03',
    pages: [
      { type: 'intro', register: 'crew', heading: copy.E.heading, paragraphs: [copy.E.paragraphs[0]!], title: ['Back', 'of house'] },
      { type: 'line', register: 'crew', text: copy.E.paragraphs[1]! },
      { type: 'media', register: 'crew', image: 'boh-01' },
      ...stories.map(
        (text, i): Page => ({
          type: 'story',
          register: 'crew',
          index: i + 1,
          total: stories.length,
          heading: i === 0 ? copy.F.heading : undefined,
          text,
        }),
      ),
      { type: 'boxed', register: 'crew', image: 'boh-02' },
      { type: 'line', register: 'crew', text: storyLast! },
    ],
  },
  {
    id: 'now',
    number: '04',
    word: 'Four',
    name: 'Now',
    title: ['Now'],
    register: 'surface',
    binding: { cloth: '#4b5533', foil: '#eee3c8', metal: true },
    thumb: 'thumb-04',
    pages: [
      { type: 'intro', register: 'surface', heading: copy.G.heading, paragraphs: [copy.G.paragraphs[0]!], title: ['Now'] },
      { type: 'logos', register: 'surface', label: 'Forward deployed with', logos: partners },
      { type: 'text', register: 'surface', paragraphs: [copy.G.paragraphs[1]!] },
      { type: 'media', register: 'surface', image: 'now-portrait' },
      { type: 'mediaCaption', register: 'surface', image: 'now-mentoring', heading: copy.H.heading, paragraphs: copy.H.paragraphs, variant: 'shifted' },
      { type: 'logos', register: 'surface', label: 'Mentoring and teaching', logos: mentorship },
      // After service: crew
      { type: 'line', register: 'crew', heading: copy.I.heading, text: copy.I.paragraphs[0]! },
      { type: 'venture', register: 'crew', name: ventures.skinner.name, href: ventures.skinner.href, image: 'venture-skinner', text: copy.I.paragraphs[1]! },
      { type: 'venture', register: 'crew', name: ventures.lyminal.name, href: ventures.lyminal.href, image: 'venture-lyminal', text: copy.I.paragraphs[2]!, logos: lyminalPartners },
      { type: 'venture', register: 'crew', name: ventures.plated.name, href: ventures.plated.href, image: 'venture-plated', text: copy.I.paragraphs[3]! },
      // Agency Confidential: surface
      { type: 'book', register: 'surface', title: copy.J.heading, status: copy.J.paragraphs[0]!, text: copy.J.paragraphs[1]!, image: 'book-cover' },
    ],
  },
]

/** The Connect spine (05). Not part of the right-hand stack. */
export const connectChapter = {
  id: 'connect',
  number: '05',
  word: 'Five',
  name: 'Connect',
  title: ['Connect'],
  register: 'surface' as Register,
  binding: { cloth: '#5b1a17', foil: '#c9a457', metal: true } as Binding,
  thumb: 'thumb-05',
}

export const allSpines = [...chapters, connectChapter]
