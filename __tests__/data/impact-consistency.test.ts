/**
 * The public impact numbers must agree with each other and must not be typed
 * into pages. In 2026 the homepage, the impact page and the annual report
 * showed three different domain counts, because each read a different source.
 */
import { readFileSync, readdirSync } from 'node:fs'
import { join } from 'node:path'
import impact from '@/data/impact.json'
import members from '@/data/whmcs-members.json'

const { served } = members
const years = served.years as Record<
  string,
  {
    servedNonprofits: number
    newMembers: number
    cumulativeMembers: number
    domainsUnderManagement: number
  }
>

function sources(dir: string): string[] {
  return readdirSync(dir, { withFileTypes: true }).flatMap((e) => {
    const p = join(dir, e.name)
    return e.isDirectory() ? sources(p) : /\.tsx?$/.test(e.name) ? [p] : []
  })
}

describe('impact numbers agree across the site', () => {
  it('headline cards match the yearly series and its active totals', () => {
    expect(impact.metrics.organizationsSupported.value).toBe(years[served.ytdYear].servedNonprofits)
    expect(impact.metrics.domainsManaged.value).toBe(served.charityDomainsActiveNow)
    expect(String(impact.reportingYear)).toBe(served.ytdYear)
    expect(impact.generatedAt).toBe(served.generatedAt)
  })

  it('the yearly series is internally consistent', () => {
    let total = 0
    for (const y of Object.keys(years).sort()) {
      total += years[y].newMembers
      expect(years[y].cumulativeMembers).toBe(total)
      const undated =
        (years[y] as { servedWithoutDatedRecord?: number }).servedWithoutDatedRecord ?? 0
      expect(years[y].servedNonprofits - undated).toBeLessThanOrEqual(total)
      expect(years[y].servedNonprofits).toBeGreaterThanOrEqual(years[y].newMembers)
    }
    expect(total).toBe(served.nonprofitClientsAllTime)
  })

  it('domains active today never exceed the domains counted for this year', () => {
    expect(served.charityDomainsActiveNow).toBeLessThanOrEqual(
      years[served.ytdYear].domainsUnderManagement
    )
  })

  it('no page types an impact count by hand', () => {
    const src = join(__dirname, '..', '..', 'src')
    // The two pages that quote the old figures in order to correct them.
    const quotesOldFigures = ['how-we-count/page.tsx', 'annual-report-2025/page.tsx']
    const claim =
      /\b\d{2,4}\+?\s+(?:active\s+|small\s+)?(?:nonprofits|charities|charity domains|charity websites|organizations)\b/i
    const typed = [...sources(join(src, 'app')), ...sources(join(src, 'components'))]
      .filter((f) => !quotesOldFigures.some((q) => f.replaceAll('\\', '/').endsWith(q)))
      .flatMap((f) =>
        readFileSync(f, 'utf8')
          .split('\n')
          .filter((l) => claim.test(l))
          .map((l) => `${f.slice(src.length)}: ${l.trim().slice(0, 140)}`)
      )
    expect(typed).toEqual([])
  })
})
