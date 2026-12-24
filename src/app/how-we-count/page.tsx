import { pageMetadata } from '@/lib/page-metadata'
import Link from 'next/link'
import whmcsMembers from '@/data/whmcs-members.json'

export const metadata = pageMetadata({
  title: 'How We Count What We Report',
  description:
    'The methodology behind every Free For Charity metric: delivered services and accepted applications from dated records, a full census of support conversations, and the corrections we made to our own history.',
  canonical: '/how-we-count/',
})

const { ytdYear, years } = whmcsMembers.served
const y2025 = years['2025']
const ytd = (years as Record<string, typeof y2025>)[ytdYear]

const automation = 'https://github.com/FreeForCharity/FFC-Cloudflare-Automation/blob/main'
const site = 'https://github.com/FreeForCharity/FFC-IN-freeforcharity.org/blob/main'
const external = { target: '_blank', rel: 'noopener noreferrer' }

const h2 = 'font-[var(--font-faustina)] text-[32px] leading-[40px] mt-8 mb-4'

export default function HowWeCount() {
  return (
    <div className="ffc-container py-16">
      <div className="max-w-4xl mx-auto">
        <h1 className="font-[var(--font-faustina)] text-[48px] leading-[60px] mb-8">
          How We Count What We Report
        </h1>

        <div className="prose max-w-none font-[var(--font-lato)] text-[18px] leading-[28px]">
          <p>
            Most nonprofit metrics are estimates typed into a form once a year. Ours are computed —
            every number on our <Link href="/impact/">impact page</Link> is derived programmatically
            from records that carry their own dates, so anyone re-running the derivation gets the
            same answer. This page states each definition and the honest caveats.
          </p>

          <h2 className={h2}>&ldquo;Nonprofits served&rdquo;</h2>
          <p>
            A nonprofit counts as served in a year when a service we{' '}
            <strong>actually delivered</strong>, or a domain we registered for it, was in force at
            any time during that year. We measure from each record&rsquo;s start date to its end
            date; active services run through today.
          </p>
          <p>
            <strong>Accepted applications.</strong> A nonprofit also counts in the year we accept
            its application, because working through the application helps a charity form and
            formalize. It counts in that year only, not in every later year its record stays open.
            In 2025, {y2025.acceptedApplicationOnly} of the {y2025.servedNonprofits} nonprofits
            count for this reason alone. In {ytdYear} so far it is {ytd.acceptedApplicationOnly} of{' '}
            {ytd.servedNonprofits}.
          </p>
          <p>These never count:</p>
          <ul>
            <li>orders marked as fraud, and applications still pending;</li>
            <li>signups cancelled before we ever approved them;</li>
            <li>for-profit customers, and Free For Charity&rsquo;s own sites and domains.</li>
          </ul>
          <p>
            We do not count from billing, because our services are free and most invoices are $0.
            Records name no exact end date for a service that stopped, so we use its next-due or
            expiry date.
          </p>

          <p>
            <strong>Charities without a dated record.</strong> We build or host websites for some
            charities that never had a customer record with us. A live website is proof that we
            serve them now, so they count in the current year. Nothing dates when we started, so
            they are missing from earlier years, which makes those years a little low.
          </p>

          <h2 className={h2}>&ldquo;Charity domains&rdquo;</h2>
          <p>
            Domains registered through us and owned by the nonprofits counted above. The figure for
            a year covers every domain in force at any time during it. The figure labeled
            &ldquo;active&rdquo; or &ldquo;today&rdquo; counts only registrations active on the date
            of the data.
          </p>

          <h2 className={h2}>&ldquo;Charity email&rdquo;</h2>
          <p>
            For each active charity domain in our sites inventory, we look up the public mail (MX)
            record that tells other servers where to deliver its email, and note whether it points
            to Microsoft, Google, another provider or nowhere. The record shows where mail goes. It
            does not show who administers the account, so we do not present these counts as accounts
            we manage. The inventory is a separate source from the domain count above, so the two
            totals can differ slightly.
          </p>

          <h2 className={h2}>&ldquo;Live charity websites&rdquo;</h2>
          <p>
            Nonprofit websites that answered our automated check on the date of the data and that we
            support in one of three ways: we keep a site repository for them, we host them, or we
            hold their domain and have opened the site to confirm it is real. Redirects, sites that
            were down, for-profit sites and our own sites are left out.
          </p>

          <h2 className={h2}>Support and volunteer metrics — a full census</h2>
          <p>
            For 2023–2025 we individually classified <strong>every conversation thread</strong> on
            the FFC support line — 5,951 threads read and categorized by hand, of which 1,153 were
            charity or volunteer traffic. Per-year interaction counts, active volunteers, active
            charity partners, and text-support hours all come from that census. No sampling, no
            extrapolation; only aggregate counts are ever published.
          </p>

          <h2 className={h2}>Volunteer hours — a conservative floor</h2>
          <p>
            We publish modeled hours from the census (each thread costed by its support category)
            rather than guessed totals. This <em>undercounts</em> — founder hours and untracked
            project work aren&rsquo;t included — and we say so on the profile rather than inflating
            the number.
          </p>

          <h2 className={h2} id="corrections">
            The corrections we made to our own history
          </h2>
          <p>Radical transparency includes our mistakes. We have corrected these figures twice.</p>
          <p>
            <strong>December 2026.</strong> We found that our July 2026 figures counted every signup
            from the day it was ordered, whether or not we ever approved it or delivered anything.
            They also counted some domains that belonged to for-profit customers. We removed those
            and recomputed every year since 2014 the same way:
          </p>
          <ul>
            <li>
              Nonprofits served in 2025: <strong>{y2025.servedNonprofits}</strong>, not 248.
            </li>
            <li>
              New nonprofits in 2025: <strong>{y2025.newMembers}</strong>, not 106.
            </li>
            <li>
              Charity domains in 2025: <strong>{y2025.domainsUnderManagement}</strong>, not 224.
            </li>
            <li>
              Our homepage said 376 domains under management. That was every domain in our
              inventory, including expired and cancelled ones.
            </li>
          </ul>
          <p>
            For a few hours on December 24, this page and our homepage showed corrected figures that
            were too low (116 nonprofits served in 2025). They left out hosted charities that had
            never filed an application form, and charities whose application we had accepted. We now
            also recognize a charity by the website we maintain for it, and count an accepted
            application in the year we accepted it.
          </p>
          <p>
            <strong>July 2026.</strong> We stopped using dashboard readings taken on different days
            with different methods. The most visible error was the 2023 member count of 221, which
            was a reading of all accounts, taken in 2024.
          </p>
          <p>We chose to publish the smaller, defensible numbers.</p>

          <h2 className={h2} id="repeat">
            How to repeat it
          </h2>
          <p>The rules, the code and the totals behind these pages are public:</p>
          <ol>
            <li>
              <strong>Read the records.</strong> A{' '}
              <a href={`${automation}/scripts/whmcs-served-metrics.ps1`} {...external}>
                read-only report
              </a>{' '}
              goes through our customer system and applies the rules above. Every service we offer
              is sorted in{' '}
              <a href={`${automation}/config/metrics-charity-products.json`} {...external}>
                one public list
              </a>
              , and the report stops if it meets one that is not on it.
            </li>
            <li>
              <strong>Save the totals.</strong> The{' '}
              <a href={`${site}/docs/metrics/whmcs_served_metrics.json`} {...external}>
                report behind today&rsquo;s numbers
              </a>{' '}
              shows what was counted and what was left out, by reason.
            </li>
            <li>
              <strong>Check the websites.</strong> We combine it with our{' '}
              <a href={`${automation}/sites-list/sites_list.json`} {...external}>
                public list of sites
              </a>
              , which records whether each one answered.
            </li>
            <li>
              <strong>Build the pages.</strong>{' '}
              <a href={`${site}/scripts/refresh-impact.mjs`} {...external}>
                One script
              </a>{' '}
              turns those files into the counts of nonprofits, domains and websites on this site.
              Automated tests stop a release if a page and the data disagree.
            </li>
          </ol>
          <p>
            Anyone can repeat steps 2 to 4 with the{' '}
            <a href={`${automation}/docs/runbooks/public-metrics-refresh.md`} {...external}>
              written procedure
            </a>
            . Step 1 needs access to our customer system, which holds private contact details, so
            outside readers can check its rules and its totals but not run it. We refresh the
            year-to-date figures monthly and close each year in the first week of January.
          </p>

          <h2 className={h2}>Privacy</h2>
          <p>
            All published figures are aggregate integer counts. No donor, charity contact, or
            volunteer&rsquo;s personal information is ever included in the data files that drive
            this site.
          </p>

          <p className="mt-8">
            Questions about a specific number? <Link href="/contact-us/">Ask us</Link> — the
            derivation exists in code and we&rsquo;re glad to show our work.
          </p>
        </div>
      </div>
    </div>
  )
}
