import data from '@/data/share-cards.json'

/**
 * Social share cards (1200x630), one per page we promote. Facebook shows a
 * large preview only for images of at least 600x315. Pages without their own
 * card share the "/" card. Text lives in src/data/share-cards.json; after
 * editing it, run `node scripts/render-share-cards.mjs` and commit the PNGs.
 */
export interface ShareCard {
  /** Canonical path of the page, with its trailing slash. */
  path: string
  file: string
  eyebrow: string
  title: string
  line: string
}

export const shareCards: ShareCard[] = data.cards

const basePath = process.env.NEXT_PUBLIC_BASE_PATH || ''

export function shareCardImage(path: string) {
  const card = shareCards.find((c) => c.path === path) ?? shareCards[0]
  return {
    url: `${basePath}/Images/share/${card.file}.png`,
    width: 1200,
    height: 630,
    alt: `Free For Charity. ${card.eyebrow}: ${card.title}. ${card.line}.`,
  }
}
