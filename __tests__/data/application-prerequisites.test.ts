import { APPLICATION_FIELD_SECTIONS } from '@/data/application-fields'
import {
  APPLICATION_PREREQUISITES,
  prerequisiteRequirement,
  prerequisitesFeed,
} from '@/data/application-prerequisites'

const sectionIds = new Set(APPLICATION_FIELD_SECTIONS.map((s) => s.id))
const fieldSlugs = new Set(APPLICATION_FIELD_SECTIONS.flatMap((s) => s.fields.map((f) => f.slug)))

describe('Application prerequisites (shared with FFC Admin)', () => {
  it('has unique keys', () => {
    const keys = APPLICATION_PREREQUISITES.map((p) => p.key)
    expect(new Set(keys).size).toBe(keys.length)
  })

  it.each(APPLICATION_PREREQUISITES)('$key points at a real section and real fields', (item) => {
    expect(sectionIds.has(item.section)).toBe(true)
    for (const slug of item.fields) expect(fieldSlugs.has(slug)).toBe(true)
    expect(item.guides.length).toBeGreaterThan(0)
  })

  it('reads required/optional from the WHMCS field data', () => {
    const zeffy = APPLICATION_PREREQUISITES.find((p) => p.key === 'zeffy')!
    expect(prerequisiteRequirement(zeffy, '501c3')).toBe('required')
    expect(prerequisiteRequirement(zeffy, 'pre501c3')).toBe('optional')
    const techsoup = APPLICATION_PREREQUISITES.find((p) => p.key === 'techsoup')!
    expect(prerequisiteRequirement(techsoup, '501c3')).toBe('not-asked')
    expect(prerequisiteRequirement(techsoup, 'pre501c3')).toBe('required')
  })

  it('publishes a versioned feed with field-guide anchors', () => {
    const feed = prerequisitesFeed()
    expect(feed.version).toBe(1)
    expect(feed.items).toHaveLength(APPLICATION_PREREQUISITES.length)
    expect(feed.items[0]['501c3'].fieldGuide).toMatch(/^https:\/\/freeforcharity\.org\/501c3\/#/)
  })
})
