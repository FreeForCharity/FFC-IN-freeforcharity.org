import internshipPages from '../../src/data/internship-pages.json'

const { pages } = internshipPages

describe('Penn State internship pages data', () => {
  it('covers the five courses with unique slugs and tracking ids', () => {
    expect(pages.map((p) => p.slug)).toEqual([
      'penn-state-ist-495',
      'penn-state-cmpsc-495',
      'penn-state-comm-495',
      'penn-state-digit-495',
      'penn-state-ba-495a',
    ])
    expect(new Set(pages.map((p) => p.trackingId)).size).toBe(pages.length)
  })

  it.each(pages)('$slug never promises credit and cites Penn State', (page) => {
    const credit = page.faqs.find((f) => f.question === 'Will I definitely get credit?')
    expect(credit?.answer).toMatch(/^We cannot promise that\./)

    const hosts = page.rules.sources.map((s) => new URL(s.href).host)
    expect(hosts.some((h) => h === 'psu.edu' || h.endsWith('.psu.edu'))).toBe(true)
  })

  it('states the 240-hour rule only for IST 495', () => {
    const withRule = pages.filter((p) => JSON.stringify(p).includes('240 hours'))
    expect(withRule.map((p) => p.slug)).toEqual(['penn-state-ist-495'])
  })
})
