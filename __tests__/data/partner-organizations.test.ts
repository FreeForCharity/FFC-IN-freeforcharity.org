import { partnerCategories } from '@/data/partner-organizations'
import sitemap from '@/app/sitemap'

const allOrgs = partnerCategories.flatMap((c) => c.organizations)

describe('partner organizations data', () => {
  it('has unique category ids usable as page anchors', () => {
    const ids = partnerCategories.map((c) => c.id)
    expect(new Set(ids).size).toBe(ids.length)
    for (const id of ids) expect(id).toMatch(/^[a-z0-9-]+$/)
  })

  it('every category has at least one organization', () => {
    for (const cat of partnerCategories) expect(cat.organizations.length).toBeGreaterThan(0)
  })

  it('has no duplicate organizations or links', () => {
    const names = allOrgs.map((o) => o.name)
    const hrefs = allOrgs.map((o) => o.href)
    expect(new Set(names).size).toBe(names.length)
    expect(new Set(hrefs).size).toBe(hrefs.length)
  })

  it('links are https or a site-relative path with a trailing slash', () => {
    for (const org of allOrgs) {
      if (org.href.startsWith('/')) {
        expect(org.href).toMatch(/\/$/)
      } else {
        expect(org.href).toMatch(/^https:\/\//)
      }
      expect(org.description.trim().length).toBeGreaterThan(0)
    }
  })

  it('shows Online Impacts as retired and Develop for Good as a sister organization', () => {
    const byName = (n: string) => allOrgs.find((o) => o.name === n)
    expect(byName('Online Impacts')?.status).toBe('retired')
    expect(byName('Develop for Good')?.status).toBe('sister')
  })

  it('points the retired partner at our own page, not its old site', () => {
    for (const org of allOrgs.filter((o) => o.status === 'retired')) {
      expect(org.href.startsWith('/')).toBe(true)
    }
  })

  it('the page is in the sitemap', () => {
    const urls = sitemap().map((e) => e.url)
    expect(urls).toContain('https://www.freeforcharity.org/partner-and-sister-organizations/')
  })
})
