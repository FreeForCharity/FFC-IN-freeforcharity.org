import { existsSync } from 'node:fs'
import { join } from 'node:path'
import data from '@/data/featured-charities.json'
import {
  approvedTestimonial,
  charityCategories,
  featuredCharities,
  featuredCharityPath,
  getFeaturedCharity,
} from '@/data/featured-charities'
import { shareCards } from '@/lib/share-cards'
import sitemap from '@/app/sitemap'

describe('featured charities', () => {
  it('publishes only entries marked published, sites we built first', () => {
    expect(featuredCharities.map((c) => c.slug).sort()).toEqual(
      data.charities
        .filter((c) => c.status === 'published')
        .map((c) => c.slug)
        .sort()
    )
    const builders = featuredCharities.map((c) => c.siteBuiltBy)
    expect(builders).toEqual([...builders].sort().reverse())
    expect(getFeaturedCharity('not-a-charity')).toBeUndefined()
  })

  it('uses unique kebab-case slugs and unique spotlight months', () => {
    const slugs = data.charities.map((c) => c.slug)
    const months = (data.charities as { month?: string }[]).flatMap((c) => c.month ?? [])
    expect(new Set(slugs).size).toBe(slugs.length)
    expect(new Set(months).size).toBe(months.length)
    for (const slug of slugs) expect(slug).toMatch(/^[a-z0-9]+(-[a-z0-9]+)*$/)
    for (const month of months) expect(month).toMatch(/^\d{4}-(0[1-9]|1[0-2])$/)
  })

  it('offers only categories that have a charity', () => {
    expect(charityCategories.map((c) => c.id)).toEqual(data.categories.map((c) => c.id))
  })

  it('shows a testimonial only when it is complete and approved', () => {
    const [charity] = featuredCharities
    const testimonial = {
      quote: 'Test quote',
      name: 'Test Name',
      role: 'Test role',
      contactLabel: 'Contact page',
      contactUrl: 'https://example.org/contact/',
      approvedOn: '2027-01-01',
    }
    expect(approvedTestimonial({ ...charity, testimonial: null })).toBeNull()
    expect(
      approvedTestimonial({ ...charity, testimonial: { ...testimonial, approvedOn: '' } })
    ).toBeNull()
    expect(approvedTestimonial({ ...charity, testimonial })).toEqual(testimonial)
  })

  it.each(featuredCharities.map((c) => [c.slug, c] as const))(
    '%s has its facts, a share card and a sitemap entry',
    (slug, charity) => {
      expect(charity.website).toMatch(/^https:\/\/(?!www\.)/)
      expect(charity.checked).toMatch(/^\d{4}-\d{2}-\d{2}$/)
      expect(charity.story.length).toBeGreaterThan(0)
      expect(charity.services.length).toBeGreaterThan(0)
      expect(existsSync(join('public', charity.screenshot.src))).toBe(true)
      expect(charity.siteFeatures.length).toBeGreaterThan(0)
      expect(['ffc', 'charity']).toContain(charity.siteBuiltBy)
      expect(charity.categories.length).toBeGreaterThan(0)
      const known = data.categories.map((c) => c.id)
      for (const category of charity.categories) expect(known).toContain(category)
      expect(charity.description.length).toBeLessThanOrEqual(165)
      const path = featuredCharityPath(slug)
      expect(shareCards.some((card) => card.path === path)).toBe(true)
      expect(sitemap().map((e) => e.url)).toContain(`https://freeforcharity.org${path}`)
    }
  )
})
