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

const officeHoursSms = ffcSmsHref(
  'I would like to join Free For Charity.org AI Volunteer Office Hours. My name is '
)
const teamsJoinUrl = 'https://teams.microsoft.com/meet/2605411840326313?p=GPc1Je3rbxjd6Mh460'
const facebookEventUrl = 'https://www.facebook.com/events/1525150543046908/'
const heading = 'font-[family-name:var(--font-faustina)] text-3xl leading-tight text-[#1D4F68]'
const linkStyle =
  'font-bold text-[#0567B1] underline underline-offset-4 hover:text-[#1D4F68] focus-visible:outline-2 focus-visible:outline-offset-4'

const agenda = [
  {
    time: '10 minutes',
    title: 'Welcome and find a task',
    detail: 'Charity backlog priorities and available starter tasks.',
  },
  {
    time: '40 minutes',
    title: 'Work together',
    detail: 'Hands-on tasks, access help, pull request reviews and troubleshooting.',
  },
  {
    time: '10 minutes',
    title: 'Leave with a next step',
    detail: 'Recap decisions, agree on an owner and record the next action.',
  },
]

const outcomes = [
  'Find a scoped, useful charity task and understand what success looks like.',
  'Get help with GitHub access, setting up an AI agent, or preparing a first PR.',
  'Bring your current PR or question and troubleshoot with other volunteers.',
  'Capture next actions in the relevant GitHub issue so work stays coordinated.',
]

const resources = [
  {
    title: 'Choose your first task',
    links: [
      {
        label: 'Find a first task on our practice site',
        href: 'https://github.com/FreeForCharity/FFC-EX-makeacalendarinvite.org/issues?q=is%3Aissue+is%3Aopen+label%3A%22good+first+issue%22',
      },
      { label: 'Contribution guidance', href: '/contribute/' },
      { label: 'First-two-weeks onboarding guide', href: '/volunteer-onboarding-guide/' },
    ],
  },
  {
    title: 'Get set up',
    links: [
      {
        label: 'Developer environment setup',
        href: ffcAdminUrl('/developer-environment-setup/'),
      },
      { label: 'Find your volunteer role', href: ffcAdminUrl('/get-involved/') },
      { label: 'Explore training tracks', href: ffcAdminUrl('/training/') },
    ],
  },
  {
    title: 'Grow your contribution',
    links: [
      { label: 'See the contributor ladder', href: ffcAdminUrl('/contributor-ladder/') },
      {
        label: 'Review website templates and footer standards',
        href: ffcAdminUrl('/guides/website-templates-and-footer-standard/'),
      },
    ],
  },
]

export default function VolunteerOfficeHours() {
  return (
    <div className="font-sans text-[#333]">
      <section className="bg-[#1D4F68] text-white">
        <div className="ffc-container pt-[96px] pb-12 md:pt-[130px] md:pb-16">
          <div className="mx-auto grid max-w-6xl items-start gap-8 lg:grid-cols-[1.1fr_1fr]">
            <div>
              <nav aria-label="Breadcrumb" className="mb-5 text-sm">
                <Link href="/volunteer/" className="underline underline-offset-4">
                  Volunteer
                </Link>
                <span aria-hidden="true"> / </span>
                <span aria-current="page">Office hours</span>
              </nav>
              <p className="mb-3 font-bold tracking-wide text-[#FFD2A1]">
                Weekly virtual volunteer meetup
              </p>
              <h1 className="mb-5 font-[family-name:var(--font-faustina)] text-[34px] leading-tight md:text-[52px]">
                Free For Charity.org AI Volunteer Office Hours
              </h1>
              <p className="max-w-xl text-lg leading-relaxed text-white">
                Bring the AI assistant you already use and help a real charity. Whether you are
                exploring volunteering or already working with us, come troubleshoot, find a first
                task, or get your work ready for review.
              </p>
            </div>

            <section
              aria-labelledby="office-hours-schedule"
              className="rounded-xl border-t-8 border-accent bg-white p-6 text-[#1D4F68] shadow-lg sm:p-8"
            >
              <p className="mb-1 text-sm font-bold tracking-wide text-[#A85400]">
                Free • Online • Drop in
              </p>
              <h2 id="office-hours-schedule" className="text-2xl font-bold leading-tight">
                Weekly online office hours
              </h2>
              <p className="mt-3 text-xl font-bold">
                Wednesdays, 7:30–8:30 p.m. Eastern
                <span className="block text-base font-normal">(4:30–5:30 p.m. Pacific)</span>
              </p>
              <p className="mt-3">Online in Microsoft Teams. Audio first; cameras optional.</p>
              <p className="mt-2">
                Every Wednesday, starting <time dateTime="2026-12-30">December 30, 2026</time>.
              </p>
              <div className="mt-6 grid gap-3">
                <a
                  href={teamsJoinUrl}
                  className="rounded-md bg-[#0056B3] px-5 py-4 text-center font-bold text-white hover:bg-[#004494] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0056B3]"
                >
                  Join on Microsoft Teams
                </a>
                <a
                  href={facebookEventUrl}
                  className="rounded-md border-2 border-[#0056B3] px-5 py-3 text-center font-bold text-[#0056B3] hover:bg-[#F3F8FA] focus-visible:outline-2 focus-visible:outline-offset-4"
                >
                  RSVP on Facebook
                </a>
                <a
                  href="/volunteer-office-hours.ics"
                  download="volunteer-office-hours.ics"
                  className="rounded-md border-2 border-[#2A6682] px-5 py-3 text-center font-bold text-[#1D4F68] hover:bg-[#F3F8FA] focus-visible:outline-2 focus-visible:outline-offset-4"
                >
                  Add to my calendar (.ics)
                </a>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-[#333]">
                A Facebook account may be required to RSVP. You do not need to RSVP on Facebook to
                join the Teams meeting.
              </p>
              <p className="mt-3 text-sm leading-relaxed text-[#333]">
                Download the recurring event and import it into Outlook, Apple Calendar, Google
                Calendar, or another calendar app. This adds a personal calendar reminder; it does
                not RSVP for you.
              </p>
              <p className="mt-4 text-sm leading-relaxed text-[#333]">
                Questions or trouble joining?{' '}
                <a
                  href={officeHoursSms}
                  {...conversionAttrs(CONVERSION_EVENTS.VOLUNTEER_APPLY, {
                    conversion_id: 'office-hours',
                    conversion_label: 'Office Hours text for access/questions',
                  })}
                  className={linkStyle}
                >
                  Text Free For Charity: {FFC_TEXT_NUMBER}
                </a>{' '}
                or use our{' '}
                <Link href="/contact-us/" className={linkStyle}>
                  contact page
                </Link>
                .
              </p>
            </section>
          </div>
        </div>
      </section>

      <div className="ffc-container">
        <div className="mx-auto max-w-6xl space-y-14 py-12 md:space-y-20 md:py-16">
          <section aria-labelledby="what-we-do">
            <h2 id="what-we-do" className={heading}>
              What we do together
            </h2>
            <ul className="mt-6 grid gap-4 sm:grid-cols-2">
              {outcomes.map((outcome) => (
                <li
                  key={outcome}
                  className="rounded-xl border border-[#D8E5EC] bg-[#F3F8FA] p-5 text-base leading-relaxed"
                >
                  <span aria-hidden="true" className="mr-2 font-bold text-[#A85400]">
                    ✓
                  </span>
                  {outcome}
                </li>
              ))}
            </ul>
          </section>

          <section aria-labelledby="office-hours-agenda">
            <h2 id="office-hours-agenda" className={heading}>
              An hour designed for practical work
            </h2>
            <ol className="mt-6 grid gap-4 md:grid-cols-3">
              {agenda.map((step, index) => (
                <li key={step.title} className="rounded-xl border border-[#D8E5EC] p-6 shadow-sm">
                  <span className="inline-block rounded-full bg-[#FCEBDC] px-3 py-1 text-sm font-bold text-[#824000]">
                    {step.time}
                  </span>
                  <h3 className="mt-4 text-xl font-bold text-[#1D4F68]">
                    <span className="mr-2 text-[#A85400]">{index + 1}.</span>
                    {step.title}
                  </h3>
                  <p className="mt-2 leading-relaxed">{step.detail}</p>
                </li>
              ))}
            </ol>
          </section>

          <section aria-labelledby="prepare">
            <h2 id="prepare" className={heading}>
              Before you join (optional)
            </h2>
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <div className="rounded-xl border-l-4 border-accent bg-[#FFF7F0] p-5">
                <h3 className="text-xl font-bold text-[#1D4F68]">New to volunteering?</h3>
                <p className="mt-2 leading-relaxed">
                  Set up your own GitHub account with multi-factor authentication (MFA), bring the
                  AI assistant you already use, and find a first task if you can. No training or
                  completed setup is required to attend.
                </p>
              </div>
              <div className="rounded-xl border-l-4 border-primary bg-[#F3F8FA] p-5">
                <h3 className="text-xl font-bold text-[#1D4F68]">Already contributing?</h3>
                <p className="mt-2 leading-relaxed">
                  Bring an open issue or pull request link, a review question, or a setup blocker.
                  We can help you move the work forward.
                </p>
              </div>
            </div>
            <p className="mt-6 leading-relaxed">
              Use these existing Free For Charity resources to prepare:
            </p>
            <div className="mt-4 grid gap-4 md:grid-cols-3">
              {resources.map((group) => (
                <div key={group.title} className="rounded-xl border border-[#D8E5EC] p-5">
                  <h3 className="text-lg font-bold text-[#1D4F68]">{group.title}</h3>
                  <ul className="mt-3 space-y-3">
                    {group.links.map((resource) => (
                      <li key={resource.href}>
                        <Link
                          href={resource.href}
                          className={`${linkStyle} flex items-start gap-2 rounded-md py-1`}
                        >
                          <span className="min-w-0 flex-1">{resource.label}</span>
                          <span aria-hidden="true" className="shrink-0">
                            →
                          </span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
            <p className="mt-5 leading-relaxed">
              Bring your issue link if you found a task. If not, we can choose one together.
            </p>
          </section>

          <section
            aria-labelledby="privacy"
            className="rounded-xl border border-[#D8E5EC] bg-[#F3F8FA] p-6 md:p-8"
          >
            <h2 id="privacy" className="text-2xl font-bold text-[#1D4F68]">
              Keep charity information safe
            </h2>
            <p className="mt-3 leading-relaxed">
              We work in reviewable branches and pull requests, not directly on the main branch. Use
              your own accounts and never share credentials or private charity or donor information.
            </p>
            <p className="mt-3 leading-relaxed">
              Teams is configured to record sessions automatically, with transcription and Copilot
              enabled for follow-up. Recording and transcription require participant consent.
              Private meeting notes and raw transcripts are not published publicly.
            </p>
          </section>
        </div>
      </div>
    </div>
  )
}
