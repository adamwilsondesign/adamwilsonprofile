/**
 * Final copy, verbatim from the brief (section 4). Do not rewrite or trim.
 * Typographic quotes and apostrophes only.
 *
 * Components never hard-code copy: chapters.ts arranges these blocks into pages.
 * To move to a CMS, replace this module with a fetch that returns the same shape.
 */

export interface CopyBlock {
  heading: string
  paragraphs: string[]
}

export const hero = {
  name: 'Adam Wilson',
  role: 'Product chef.',
  line: 'I cook. It’s delicious. That’s it.',
}

export const copy = {
  A: {
    heading: 'I love this business.',
    paragraphs: [
      'Let me say that up front, because a lot of what follows won’t sound like it. I love the tech industry the way you love a loud, crooked neighborhood: the noise, the money, the people who should not be allowed near either. For twenty years I’ve made things for the biggest names in it, Bloomberg, the New York Stock Exchange, Amazon, Disney, Coinbase, Reddit, Discord, Epic, and they’ve paid me very well to do it. They get something beautiful on the table. They don’t come in the back.',
      'This is the back.',
    ],
  },
  B: {
    heading: 'I didn’t come from this.',
    paragraphs: [
      'I came from a canola farm in Saskatchewan and a family of ranchers, and I rode rodeo through high school, which tells you most of what you need to know about my judgment. Then I went to culinary school, did my stage, got my Red Seal and cooked for a living. Everything useful I know, I learned on the line: how to move fast with people you don’t entirely trust, how to make something beautiful out of whatever came off the truck, and how to smile at the dining room and swear in the walk-in.',
      'Then I broke my back snowboarding. Design school seemed like something a man could do sitting down, so I enrolled, and I kept cooking to pay for it right up until I crushed my elbow skateboarding. That was the end of kitchens. By 2009, still in school, I was freelancing as a UI designer, back when almost nobody knew that was a job.',
      'None of this was a plan. It was a series of injuries.',
    ],
  },
  C: {
    heading: 'Nobody knew what any of this was for.',
    paragraphs: [
      'In 2010 I talked my way into a studio that had seven apps in the App Store the day it opened, and within two years I was running design. You have to understand how primitive it was. We drew apps in Photoshop, printed ninety-page specs and dropped them on engineers’ desks like phone books, and we made most of it up as we went.',
      'Some of what we made up turned out to be first. The first mass-market wearable. The first Netflix-style streaming box. The first Wi-Fi on a plane, which we tested at thirty-five thousand feet. The New York Stock Exchange’s first app. The Bloomberg terminal, hardware and software, which means a frightening amount of the world’s money has moved across screens I designed.',
    ],
  },
  D: {
    heading: 'Then the money got serious.',
    paragraphs: [
      'I started building companies, mine and other people’s. I co-founded Momentus and did R&D for Verizon, GE and Shell: machine learning a decade before anyone called it AI, and the first consumer VR headsets with Samsung and Oculus. We spun out a hardware company and ran a 30,000-square-foot factory in Hayward, California, building smart-store gear for Uniqlo, Lululemon and Under Armour. Cognizant bought us. I went inside Uniqlo and Lululemon to run R&D. I ran product at Jungle Scout while it went from a Chrome extension to a $110 million round. I was employee number two at FNX, which Li & Fung bought. Then I started Polyform, won an Emmy for live 3D broadcast graphics, and sold that too.',
    ],
  },
  E: {
    heading: 'So who actually builds this stuff?',
    paragraphs: [
      'Not the founders on the magazine covers. It’s crews like mine: dropouts, ex-cooks, insomniacs, a handful of genuine geniuses and a healthy number of degenerates, people for whom something went sideways somewhere along the way. Agencies run exactly like restaurants. Out front, white tablecloths and a client who believes it all happens by magic. In back, a pack of surly, tattooed lunatics working eighteen-hour days and partying like it’s the last night on earth.',
      'I’ve never wanted to be anywhere else.',
    ],
  },
  F: {
    heading: 'Some things that actually happened.',
    paragraphs: [
      'A client once handed me the brief as a threat: “If we don’t ship in sixty days, we’ll sue your ass into oblivion.”',
      'I’ve done blow at a company off-site in Bangkok and ended the night at a strip club, negotiating to buy a startup.',
      'I’ve watched million-dollar deals close over midnight drinks at the Soho club, with Russian escorts blessing the deal.',
      'I had a client who drove a gold Mustang, led the police on a chase and went to jail halfway through our project. We still shipped.',
      'None of that is in the case study.',
    ],
  },
  G: {
    heading: 'Now.',
    paragraphs: [
      'These days I run product design at Lazer. We’re forward deployed with Anthropic, OpenAI, Google Gemini and Figma, which means we go inside big, nervous companies and get AI working in how they actually design, build and ship. We’re a Shopify Diamond partner too.',
      'It’s 2010 all over again. Nobody knows what any of this is for yet, everybody is pretending they do, and somebody has to make it work by spring. I’ve been here before. I like it here.',
    ],
  },
  H: {
    heading: 'Somebody let me in.',
    paragraphs: [
      'Somebody let a line cook with a broken back into this business, so I try to return the favor. Four years mentoring founders at Techstars LA, five at Antler, six at Headstream, on product, go-to-market and design. I’ve taught design students at several universities, and I sit on the curriculum advisory boards of the Vancouver Art Institute and Vancouver Film School. Mostly I tell them the truth, which turns out to be rarer than talent.',
    ],
  },
  I: {
    heading: 'After service.',
    paragraphs: [
      'Tech is the day job. Here’s what I do after service.',
      'I run SKINNER, a counter-surveillance label. We make a jacket that makes you invisible to almost every form of mass surveillance, and we’ve sold thousands of them, along with burner phones, police scanners and walkie-talkies, gear that was never meant to be consumer friendly. Given what I’ve watched this industry build, it seemed like the responsible thing to do.',
      'In 2025 I ran an AI research lab called Lyminal with Tufts, Yale and UBC. We built a Discord bot, an app and a little device called Robbie for kids too young for a phone, to find out whether AI could help young people with their mental health. The way it was being built, it didn’t. It may have done harm. Somebody had to say so.',
      'And I’m making a board game called Plated, in which two Parisian chefs fight over recipes and ingredients to build the perfect tasting menu and win their restaurant a star.',
    ],
  },
  J: {
    heading: 'Agency Confidential',
    paragraphs: [
      'Coming soon.',
      'It’s everything I left off this page, which is most of it. If you want me on your stage, I’ll tell you the rest in person.',
    ],
  },
} satisfies Record<string, CopyBlock>

/** C¶2 rendered as a set list. Each entry is one verbatim sentence of C¶2, in order. */
export const firstsSetList = {
  lead: 'Some of what we made up turned out to be first.',
  items: [
    'The first mass-market wearable.',
    'The first Netflix-style streaming box.',
    'The first Wi-Fi on a plane, which we tested at thirty-five thousand feet.',
    'The New York Stock Exchange’s first app.',
    'The Bloomberg terminal, hardware and software, which means a frightening amount of the world’s money has moved across screens I designed.',
  ],
}

// Guard: the set list must reassemble to C¶2 exactly.
if (import.meta.dev) {
  const rebuilt = [firstsSetList.lead, ...firstsSetList.items].join(' ')
  if (rebuilt !== copy.C.paragraphs[1]) console.warn('[copy] firstsSetList drifted from C¶2')
}
