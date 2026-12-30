import Link from 'next/link'
import { pageMetadata } from '@/lib/page-metadata'
import { FFC_TEXT_NUMBER, ffcSmsHref } from '@/data/charity-terms'
import { ffcAdminUrl } from '@/data/admin-links'
import { CONVERSION_EVENTS, conversionAttrs } from '@/lib/analytics-events'

export const metadata = pageMetadata({
  title: 'Free For Charity.org AI Volunteer Office Hours',
  description:
    'Bring your AI agent to a free, remote volunteer office hour. Get help choosing a charity task, setting up GitHub access, and shipping a reviewable pull request.',
  canonical: '/volunteer-office-hours/',
  image: {
    path: '/Images/share/volunteer.png',
    width: 1200,
    height: 630,
    alt: 'Free For Charity: Use your tech skills to help nonprofits',
  },
})

const h2 = 'font-[var(--font-faustina)] text-[32px] leading-[40px] mt-8 mb-4'
const officeHoursSms = ffcSmsHref(
  'I would like to join Free For Charity.org AI Volunteer Office Hours. My name is '
)

export default function VolunteerOfficeHours() {
  return (
    <div className="ffc-container py-16">
      <div className="max-w-4xl mx-auto">
        <h1 className="font-[var(--font-faustina)] text-[36px] md:text-[48px] leading-tight mb-6">
          Free For Charity.org AI Volunteer Office Hours
        </h1>
        <div className="prose max-w-none font-[var(--font-lato)] text-[18px] leading-[28px]">
          <p>
            Bring the AI assistant you already use and help a real charity. Whether you are
            exploring volunteering or already working with us, come troubleshoot, find a first task,
            or get your work ready for review.
          </p>
          <section
            aria-labelledby="office-hours-schedule"
            className="rounded-lg border-2 border-[#2A6682] p-5 md:p-8 my-8"
          >
            <h2 id="office-hours-schedule" className="font-bold text-[26px] leading-tight mb-3">
              Weekly online office hours
            </h2>
            <p className="font-bold">Wednesdays, 7:30–8:30 p.m. Eastern (4:30–5:30 p.m. Pacific)</p>
            <p>Online in Microsoft Teams. Audio first; cameras optional.</p>
            <p className="mb-5">
              Every Wednesday, starting <time dateTime="2026-12-30">December 30, 2026</time>.
            </p>
            <a
              {...conversionAttrs(CONVERSION_EVENTS.VOLUNTEER_APPLY, {
                conversion_id: 'office-hours',
                conversion_label: 'Office Hours text-to-join',
              })}
              href={officeHoursSms}
              className="inline-block px-6 py-3 bg-[#0056B3] text-white font-bold rounded-md hover:bg-[#004494] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0056B3]"
            >
              Text Free For Charity for meeting details: {FFC_TEXT_NUMBER}
            </a>
            <p className="text-[16px] leading-[24px] mt-3">
              Send your name and the Wednesday you want to attend. Confirm meeting details with Free
              For Charity before joining.
            </p>
            <p className="text-[16px] leading-[24px]">
              Can&rsquo;t send a text? Use our <Link href="/contact-us/">contact page</Link>.
            </p>
          </section>

          <h2 className={h2}>What we do together</h2>
          <ul className="list-disc pl-6">
            <li>Find a scoped, useful charity task and understand what success looks like.</li>
            <li>Get help with GitHub access, setting up an AI agent, or preparing a first PR.</li>
            <li>Bring your current PR or question and troubleshoot with other volunteers.</li>
            <li>Capture next actions in the relevant GitHub issue so work stays coordinated.</li>
          </ul>

          <h2 className={h2}>Before you join (optional)</h2>
          <p>
            New to volunteering? Set up your own GitHub account with multi-factor authentication
            (MFA), bring the AI assistant you already use, and find a first task if you can. No
            training or completed setup is required to attend.
          </p>
          <p>
            Already contributing? Bring an open issue or pull request link, a review question, or a
            setup blocker. We can help you move the work forward.
          </p>
          <p>Use these existing Free For Charity resources to prepare:</p>
          <ul className="list-disc pl-6">
            <li>
              <a href={ffcAdminUrl('/agentic-os/board/')}>Find a task on the live work board</a>
            </li>
            <li>
              <Link href="/contribute/">Contribution guidance</Link>
            </li>
            <li>
              <Link href="/volunteer-onboarding-guide/">First-two-weeks onboarding guide</Link>
            </li>
            <li>
              <a href={ffcAdminUrl('/developer-environment-setup/')}>Developer environment setup</a>
            </li>
            <li>
              <a href={ffcAdminUrl('/get-involved/')}>Find your volunteer role</a>
            </li>
            <li>
              <a href={ffcAdminUrl('/training/')}>Explore training tracks</a>
            </li>
            <li>
              <a href={ffcAdminUrl('/contributor-ladder/')}>See the contributor ladder</a>
            </li>
            <li>
              <a href={ffcAdminUrl('/guides/website-templates-and-footer-standard/')}>
                Review website templates and footer standards
              </a>
            </li>
          </ul>
          <p>Bring your issue link if you found a task. If not, we can choose one together.</p>

          <h2 className={h2}>An hour designed for practical work</h2>
          <ol className="list-decimal pl-6">
            <li>10 minutes: welcome, charity backlog priorities and available starter tasks.</li>
            <li>
              40 minutes: hands-on tasks, access help, pull request reviews and troubleshooting.
            </li>
            <li>10 minutes: recap decisions, agree on an owner and record the next action.</li>
          </ol>

          <h2 className={h2}>Keep charity information safe</h2>
          <p>
            We work in reviewable branches and pull requests, not directly on the main branch. Use
            your own accounts and never share credentials or private charity or donor information.
          </p>
          <p>
            Teams is configured to record sessions automatically, with transcription and Copilot
            enabled for follow-up. Recording and transcription require participant consent. Private
            meeting notes and raw transcripts are not published publicly.
          </p>
        </div>
      </div>
    </div>
  )
}
