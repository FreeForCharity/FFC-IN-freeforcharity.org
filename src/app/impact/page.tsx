import { pageMetadata } from '@/lib/page-metadata'
import Link from 'next/link'
import BarChart from '@/components/impact/BarChart'
import whmcsMembers from '@/data/whmcs-members.json'
import emailProviders from '@/data/email-providers.json'
import { textMetrics, metric, reportingYear } from '@/data/impact'

export const metadata = pageMetadata({
  title: 'Our Impact — Evidence-Based Metrics',
  description:
    'Free For Charity impact, from dated records: nonprofits served per year, domains under management, support interactions, and volunteers — computed the same way every time.',
  canonical: '/impact/',
})

interface ServedYear {
  servedNonprofits: number
  newMembers: number
  cumulativeMembers: number
  domainsUnderManagement: number
  acceptedApplicationOnly: number
  servedWithoutDatedRecord?: number
}

const served = (
  whmcsMembers as unknown as {
    served: {
      years: Record<string, ServedYear>
      ytdYear: string
      generatedAt: string
      nonprofitClientsAllTime: number
      nonprofitsActiveNow: number
    }
    candid: { profileUrl: string; publishedAt: string }
  }
).served
const candid = (whmcsMembers as unknown as { candid: { profileUrl: string; publishedAt: string } })
  .candid

// Candid is updated by hand, so say so whenever it is behind this page.
const candidIsCurrent = candid.publishedAt >= served.generatedAt

const servedYears = Object.keys(served.years).sort()
const completeYears = servedYears.filter((y) => y !== served.ytdYear)
const yearLabel = (y: string) => (y === served.ytdYear ? `${y}*` : y)

const servedSeries = servedYears.map((y) => ({
  label: yearLabel(y),
  value: served.years[y].servedNonprofits,
}))
const domainsSeries = servedYears.map((y) => ({
  label: yearLabel(y),
  value: served.years[y].domainsUnderManagement,
}))
const newMembersSeries = completeYears.slice(-6).map((y) => ({
  label: y,
  value: served.years[y].newMembers,
}))

const censusYears = Object.entries(textMetrics.years)
  .filter(([, y]) => y.status === 'classified')
  .map(([yr]) => yr)
  .sort()

const interactionsSeries = censusYears.map((y) => ({
  label: y,
  value: textMetrics.years[y].charityThreads ?? 0,
}))
const volunteersSeries = censusYears.map((y) => ({
  label: y,
  value: textMetrics.years[y].activeContacts?.volunteer ?? 0,
}))

const h2 = 'font-[var(--font-faustina)] text-[32px] leading-[40px] mt-10 mb-2'
const sectionNote = 'font-[var(--font-lato)] text-[16px] leading-[25px] text-[#555] mb-2'

export default function ImpactPage() {
  const latestYear = completeYears[completeYears.length - 1]
  const domains = metric('domainsManaged')

  return (
    <div className="ffc-container py-16">
      <div className="max-w-4xl mx-auto">
        <h1 className="font-[var(--font-faustina)] text-[48px] leading-[60px] mb-4">
          Our Impact — From Dated Records, Not Estimates
        </h1>
        <p className="font-[var(--font-lato)] text-[18px] leading-[28px] text-[#555]">
          Every number on this page is derived programmatically from records that carry their own
          dates — service registrations, domain lifespans, and a full census of our support
          conversations. Read{' '}
          <Link href="/how-we-count/" className="text-[#0567B1] underline">
            how we count
          </Link>{' '}
          for definitions and honest caveats.
        </p>

        {/* Headline stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-8">
          {[
            {
              value: served.years[latestYear]?.servedNonprofits,
              label: `Nonprofits served in ${latestYear}`,
            },
            {
              value: served.years[served.ytdYear].servedNonprofits,
              label: `Nonprofits served in ${served.ytdYear}, year to date`,
            },
            { value: domains.value, label: 'Active charity domains today' },
            {
              value: textMetrics.years[latestYear]?.charityThreads,
              label: `Support interactions in ${latestYear}`,
            },
          ].map((s) => (
            <div key={s.label} className="border border-gray-200 rounded-lg p-4 text-center">
              <div
                className="font-[var(--font-faustina)] text-[36px] leading-[42px] text-[#0567B1]"
                data-font="aria-font"
              >
                {String(s.value)}
              </div>
              <div className="font-[var(--font-lato)] text-[14px] text-[#555] mt-1">{s.label}</div>
            </div>
          ))}
        </div>

        <h2 className={h2}>Nonprofits served per year</h2>
        <p className={sectionNote}>
          A nonprofit counts as served in a year when a service we delivered, or a domain we
          registered for it, was in force during that year, or when we accepted its application that
          year. (*{served.ytdYear} is year to date.) We support {served.nonprofitsActiveNow}{' '}
          charities today. The {served.ytdYear} figure includes{' '}
          {served.years[served.ytdYear].servedWithoutDatedRecord} charities whose live website we
          support but whose service has no recorded start date. We cannot place them in earlier
          years, so part of the rise from {Number(served.ytdYear) - 1} comes from better records. In{' '}
          {served.ytdYear}, {served.years[served.ytdYear].acceptedApplicationOnly} of the charities
          count because we accepted their application and helped them form and formalize. They have
          no website, domain or email service recorded for the year.
        </p>
        <BarChart
          title={`Nonprofits served, ${servedYears[0]}–${served.ytdYear}`}
          unit="nonprofits served"
          data={servedSeries}
          source={`Source: dated WHMCS service records, ${served.generatedAt}.`}
        />

        <h2 className={h2}>Charity domains</h2>
        <p className={sectionNote}>
          Each domain is a charity&rsquo;s web and email identity that we keep registered, secured,
          and renewed. A domain counts for every year in which its registration was in force, so
          this is a count for the whole year, not for one day.
        </p>
        <BarChart
          title="Charity domains registered during each year"
          unit="domains"
          data={domainsSeries}
          source={`Source: dated WHMCS domain registrations, ${served.generatedAt}.`}
        />

        <h2 className={h2}>Charity email</h2>
        <p className={sectionNote}>
          Of the {emailProviders.domainsChecked} active charity domains we checked,{' '}
          {emailProviders.withEmail} are set up to receive email.
        </p>
        <table className="mt-4 border-collapse font-[var(--font-lato)] text-[16px]">
          <caption className="sr-only">Where charity domains receive email</caption>
          <thead>
            <tr>
              {['Email provider', 'Charity domains'].map((heading) => (
                <th
                  key={heading}
                  scope="col"
                  className="border border-gray-300 px-3 py-1 text-left"
                >
                  {heading}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {[
              ['Microsoft', emailProviders.microsoft],
              ['Google', emailProviders.google],
              ['Another provider', emailProviders.other],
              ['No email set up', emailProviders.none],
              ['Could not be checked', emailProviders.lookupFailed],
            ].map(([label, value]) => (
              <tr key={label}>
                <td className="border border-gray-300 px-3 py-1">{label}</td>
                <td className="border border-gray-300 px-3 py-1">{value}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <p className="font-[var(--font-lato)] text-[14px] text-[#555] mt-2">
          Source: the live mail (MX) record of each domain, {emailProviders.checkedAt}.
        </p>

        <h2 className={h2}>New nonprofits served</h2>
        <BarChart
          title={`Nonprofits first served that year, last ${newMembersSeries.length} complete years`}
          unit="new nonprofits"
          data={newMembersSeries}
          source="Source: the start date of each nonprofit's first delivered service or accepted application in WHMCS."
        />

        <h2 className={h2}>Hands-on support, from a full census</h2>
        <p className={sectionNote}>
          We individually classified every conversation thread on our support line for{' '}
          {censusYears.join(', ')} — {Number(metric('textMessagesHandled').value)} charity and
          volunteer threads in total. No sampling, no extrapolation.
        </p>
        <BarChart
          title="Charity support interactions per year"
          unit="support threads"
          data={interactionsSeries}
          color="#F26721"
          source="Source: full census of the FFC support text line (aggregate counts only)."
        />
        <BarChart
          title="Active volunteers engaged per year"
          unit="active volunteers"
          data={volunteersSeries}
          color="#F26721"
          source="Source: distinct volunteers with at least one coordination thread in the year."
        />

        {/* Candid profile card (#390) */}
        <h2 className={h2}>Verified transparency</h2>
        <div className="border border-gray-200 rounded-lg p-6 mt-4 flex flex-col sm:flex-row items-center gap-6">
          <a
            aria-label="Free For Charity Candid profile"
            href={candid.profileUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="shrink-0"
          >
            {/* eslint-disable-next-line @next/next/no-img-element -- external dynamic Candid badge; not a local optimizable asset */}
            <img
              src="https://widgets.guidestar.org/prod/v1/pdp/transparency-seal/9326392/svg"
              alt="Candid Seal of Transparency"
              width={120}
              height={120}
            />
          </a>
          <div className="font-[var(--font-lato)] text-[16px] leading-[26px] text-[#555]">
            <p>
              Free For Charity&rsquo;s Candid (GuideStar) nonprofit profile — EIN 46-2471893 — was
              last updated on <strong>{candid.publishedAt}</strong>.{' '}
              {candidIsCurrent
                ? 'It carries the same metrics as this page.'
                : 'We have corrected our figures since then, so until its next update this page is the current source.'}{' '}
              The seal shown here is served live by Candid and always reflects our current
              transparency level.
            </p>
            <p className="mt-2">
              <a
                href={candid.profileUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#0567B1] underline"
              >
                View our Candid profile →
              </a>
            </p>
          </div>
        </div>

        <p className="font-[var(--font-lato)] text-[16px] leading-[26px] text-[#555] mt-8">
          Want the economics behind these numbers? See{' '}
          <Link href="/cost-transparency/" className="text-[#0567B1] underline">
            what ${String(metric('costPerCharityUsdPerYear').value)} per charity per year buys
          </Link>
          , or read the{' '}
          <Link href="/annual-report-2025/" className="text-[#0567B1] underline">
            2025 annual report
          </Link>
          . Reporting year: {reportingYear}. Data as of {served.generatedAt}.
        </p>
      </div>
    </div>
  )
}
