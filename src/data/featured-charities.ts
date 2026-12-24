import data from '@/data/featured-charities.json'

/** A charity's own approved words. Entries keep this null until it approves them. */
export interface CharityTestimonial {
  quote: string
  name: string
  role: string
  contactLabel: string
  /** A contact page or organization address the charity already publishes. */
  contactUrl: string
  /** YYYY-MM-DD the charity approved publication. */
  approvedOn: string
}

export interface FeaturedCharity {
  slug: string
  name: string
  status: string
  /** Set for a site we host that is not a charity's own. */
  kind?: 'project' | 'memorial'
  /** YYYY-MM the charity is the homepage spotlight, when it has a month. */
  month?: string
  website: string
  /** Empty when the site names no place. */
  location: string
  /** Ids from `charityCategories`. */
  categories: string[]
  /** Who built the charity's website: us with the charity, or its own team. */
  siteBuiltBy: 'ffc' | 'charity'
  cause: string
  /** Metadata: browser title and search description. */
  title: string
  description: string
  summary: string
  story: string[]
  /** As published on the charity's own site; empty when it publishes none. */
  numbers: { value: string; label: string }[]
  /** What a visitor finds on the charity's website. */
  siteFeatures: string[]
  /** One of the charity's own public pages, 1280x800, and which page it is. */
  screenshot: { src: string; page: string }
  services: string[]
  testimonial: CharityTestimonial | null
  /** YYYY-MM-DD the facts were last checked against the charity's site. */
  checked: string
}

/** Published entries only: sites we built first, then by name. */
export const featuredCharities: FeaturedCharity[] = (data.charities as FeaturedCharity[])
  .filter((charity) => charity.status === 'published')
  .sort(
    (a, b) =>
      Number(b.siteBuiltBy === 'ffc') - Number(a.siteBuiltBy === 'ffc') ||
      a.name.localeCompare(b.name)
  )

/** Categories that have at least one published charity. */
export const charityCategories = data.categories.filter(({ id }) =>
  featuredCharities.some((charity) => charity.categories.includes(id))
)

export const getFeaturedCharity = (slug: string) =>
  featuredCharities.find((charity) => charity.slug === slug)

export const featuredCharityPath = (slug: string) => `/featured-charities/${slug}/`

/** The testimonial, only when every part of it is there and approved. */
export function approvedTestimonial(charity: FeaturedCharity): CharityTestimonial | null {
  const t = charity.testimonial
  if (!t) return null
  const complete = [t.quote, t.name, t.role, t.contactLabel, t.contactUrl, t.approvedOn].every(
    (value) => value?.trim()
  )
  return complete ? t : null
}
