import React from 'react'
import Link from 'next/link'
import { featuredCharities, featuredCharityPath } from '@/data/featured-charities'
import spotlightsData from '@/data/spotlights.json'

/**
 * Monthly charity spotlight (issue #380). Static-export friendly: the build
 * picks the queue entry matching the build month (YYYY-MM); when no entry
 * matches, the most recent past entry renders so the section never goes
 * empty. Consent per /publicity-consent-policy/ is recorded on each entry
 * in src/data/spotlights.json. Charities with their own page come from
 * src/data/featured-charities.json and link to that page.
 */

interface Spotlight {
  month: string
  organization: string
  website: string
  status: string
  blurb: string
  /** Our own page about the charity, when it has one. */
  page?: string
}

function pickSpotlight(): Spotlight | null {
  // Same publish gate as case studies: queued-but-unreviewed months never
  // auto-publish just because their date arrived.
  const featured: Spotlight[] = featuredCharities.flatMap((charity) =>
    charity.month
      ? {
          month: charity.month,
          organization: charity.name,
          website: charity.website,
          status: charity.status,
          blurb: charity.summary,
          page: featuredCharityPath(charity.slug),
        }
      : []
  )
  const entries = [...(spotlightsData.spotlights as Spotlight[]), ...featured]
    .filter((e) => e.status === 'published')
    .sort((a, b) => a.month.localeCompare(b.month))
  if (entries.length === 0) return null
  const buildMonth = new Date().toISOString().slice(0, 7)
  const current = entries.filter((e) => e.month <= buildMonth)
  // Before the first queued month, show the earliest entry rather than nothing.
  return current.length > 0 ? current[current.length - 1] : entries[0]
}

export default function CharitySpotlight() {
  const spotlight = pickSpotlight()
  if (!spotlight) return null
  return (
    <section className="py-[40px] bg-[#f4f9fd]">
      <div className="w-[90%] max-w-[900px] mx-auto text-center">
        <p
          className="text-[16px] font-[700] tracking-[2px] uppercase text-[#b35000] mb-2"
          data-font="lato-font"
        >
          Charity Spotlight
        </p>
        <h2
          className="font-[400] text-[32px] lg:text-[40px] leading-[44px] mb-4"
          data-font="faustina-font"
        >
          {spotlight.website ? (
            <a
              href={spotlight.website}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:underline"
            >
              {spotlight.organization}
            </a>
          ) : (
            spotlight.organization
          )}
        </h2>
        <p
          className="text-[17px] font-[500] leading-[27px] text-[#555] max-w-[700px] mx-auto"
          data-font="lato-font"
        >
          {spotlight.blurb}
          {spotlight.page ? (
            <>
              {' '}
              <Link href={spotlight.page} className="text-[#0567B1] underline">
                Read about their work
              </Link>
            </>
          ) : null}
        </p>
        {/* #6f6f6f (not #777): 4.74:1 on the section's #f4f9fd — WCAG AA needs 4.5. */}
        <p
          className="text-[15px] font-[500] leading-[24px] text-[#6f6f6f] mt-4"
          data-font="lato-font"
        >
          A different supported charity is featured each month.{' '}
          <Link href="/featured-charities/" className="text-[#0567B1] underline">
            See charity websites we have built
          </Link>{' '}
          or{' '}
          <Link href="/charities-we-support/" className="text-[#0567B1] underline">
            see every charity we support
          </Link>
          .
        </p>
      </div>
    </section>
  )
}
