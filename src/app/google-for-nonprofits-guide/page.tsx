import { pageMetadata } from '@/lib/page-metadata'
import Link from 'next/link'
import AdminGuideLink from '@/components/ui/AdminGuideLink'
import { ffcAdminUrl } from '@/data/admin-links'

export const metadata = pageMetadata({
  title: 'Google for Nonprofits & Ad Grants',
  description:
    'Claim Google for Nonprofits with your FFC-hosted site: eligibility, verification, the $10,000/month Ad Grant, and the rules that keep it active.',
  canonical: '/google-for-nonprofits-guide/',
})

const h2 = 'font-[var(--font-faustina)] text-[32px] leading-[40px] mt-8 mb-4'

export default function GoogleForNonprofitsGuide() {
  return (
    <div className="ffc-container py-16">
      <div className="max-w-4xl mx-auto">
        <h1 className="font-[var(--font-faustina)] text-[48px] leading-[60px] mb-8">
          Google for Nonprofits &amp; the $10,000/Month Ad Grant
        </h1>

        <div className="prose max-w-none font-[var(--font-lato)] text-[18px] leading-[28px]">
          <p>
            Most charities we support qualify for Google for Nonprofits and never claim it. The
            program is free and includes <strong>Google Ad Grants</strong> — up to{' '}
            <strong>$10,000 per month of in-kind search advertising</strong> — plus the YouTube
            Nonprofit Program and free Google Workspace email. If FFC hosts your site, it is already
            secure and fast, as Google asks. Google also looks for plenty of your own content, a
            clear mission, your EIN and a physical address, so check those before you apply.
          </p>

          <h2 className={h2}>Eligibility</h2>
          <ul>
            <li>
              Registered 501(c)(3) in good standing, <strong>verified by Goodstack</strong>{' '}
              (formerly Percent) — Google&rsquo;s nonprofit validation partner.
            </li>
            <li>
              Not a hospital/healthcare org, school, or government entity (those have separate
              programs).
            </li>
            <li>A working website that describes your mission — your FFC site.</li>
          </ul>

          <h2 className={h2}>Before you start — get verified with Goodstack</h2>
          <p>
            Google does not check your nonprofit status itself: it relies on{' '}
            <a href="https://goodstack.org/" target="_blank" rel="noopener noreferrer">
              Goodstack
            </a>{' '}
            (formerly Percent). Registering with Goodstack <strong>before</strong> you apply — with
            your EIN, legal name, and IRS determination letter — makes the Google step fast, and the
            same verification unlocks nonprofit pricing at Canva, Zoom, OpenAI and many other tools.
            That is why FFC recommends Goodstack alongside{' '}
            <Link href="/guidestar-guide/">Candid</Link> and TechSoup as a standard prerequisite.
          </p>

          <h2 className={h2}>Step 1 — Request the account</h2>
          <ol>
            <li>
              Go to{' '}
              <a
                href="https://www.google.com/nonprofits/"
                target="_blank"
                rel="noopener noreferrer"
              >
                google.com/nonprofits
              </a>{' '}
              and click <strong>Get started</strong>.
            </li>
            <li>
              Verify your nonprofit through Google&rsquo;s validation partner,{' '}
              <strong>Goodstack</strong> — if you registered there already, this is quick
              (you&rsquo;ll need your EIN). Sign in with an address the charity controls. If you
              want Google for your email, don&rsquo;t set up Microsoft email first.
            </li>
            <li>
              Google says most requests are reviewed in 2 to 14 business days. Turning on Ad Grants
              afterwards is a separate request with its own wait.
            </li>
          </ol>

          <h2 className={h2}>Step 2 — Activate Ad Grants</h2>
          <ol>
            <li>
              In the Google for Nonprofits console, activate <strong>Ad Grants</strong>.
            </li>
            <li>
              Follow the guided setup. Google offers two kinds of campaign, Performance Max and
              Search.
            </li>
            <li>
              Point ads at the pages on your site that ask for something specific — volunteer
              signup, donations, program enrollment.
            </li>
          </ol>

          <AdminGuideLink
            href={ffcAdminUrl('/guides/google-workspace-organization/')}
            description="Setting up Google Workspace itself (accounts, verification via Goodstack, admin console)? The detailed workflow is on FFC Admin:"
          />

          <h2 className={h2}>The rules that keep the grant alive</h2>
          <p>Google cancels inactive or low-quality grant accounts. The essentials:</p>
          <ul>
            <li>Check the account every month and keep a campaign running.</li>
            <li>
              Keep at least 5% of the people who see your ads clicking on them each month. After two
              months below that, Google turns the account off.
            </li>
            <li>
              Set up conversion tracking, and record at least one result a month, such as a donation
              or a volunteer sign-up.
            </li>
            <li>
              Answer Google&rsquo;s program survey every year. Watch for it in your Ad Grants
              account and your email.
            </li>
            <li>No single-word or overly generic keywords.</li>
            <li>Ads must land on your verified website (your FFC-hosted domain).</li>
          </ul>
          <p>
            If an account does get paused, it can be reinstated after fixing the flagged issue — ask
            us for help before abandoning it.
          </p>

          <h2 className={h2}>Also included (often overlooked)</h2>
          <ul>
            <li>
              <strong>YouTube Nonprofit Program</strong> — cards on your videos that link to your
              donation page.
            </li>
            <li>
              <strong>Google Workspace for Nonprofits</strong> — free tier if you prefer Google
              mail/docs over Microsoft 365 (most FFC charities use the{' '}
              <Link href="/m365-email-guide/">Microsoft grant</Link>; don&rsquo;t run both for
              email).
            </li>
            <li>
              <strong>Maps Platform credits</strong> — useful if your site shows service locations.
            </li>
          </ul>

          <p className="mt-8">
            Questions or a rejected verification? <Link href="/contact-us/">Contact us</Link> and a
            volunteer will walk it through with you.
          </p>
        </div>
      </div>
    </div>
  )
}
