import Link from 'next/link'
import { pageMetadata } from '@/lib/page-metadata'
import { FFC_TEXT_NUMBER, ffcSmsHref } from '@/data/charity-terms'

export const metadata = pageMetadata({
  title: 'FFC AI Volunteer Office Hours',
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

export default function VolunteerOfficeHours() {
  return (
    <div className="ffc-container py-16">
      <div className="max-w-4xl mx-auto">
        <h1 className="font-[var(--font-faustina)] text-[36px] md:text-[48px] leading-tight mb-6">
          FFC AI Volunteer Office Hours
        </h1>
        <div className="prose max-w-none font-[var(--font-lato)] text-[18px] leading-[28px]">
          <p>
            Bring the AI assistant you already use and help a real charity. Whether you are exploring
            volunteering or already working with us, come troubleshoot, find a first task, or get your
            work ready for review.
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
              href={ffcSmsHref('I would like to join FFC AI Volunteer Office Hours. My name is ')}
              className="inline-block px-6 py-3 bg-[#0056B3] text-white font-bold rounded-md hover:bg-[#004494] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0056B3]"
            >
              Text FFC for meeting details: {FFC_TEXT_NUMBER}
            </a>
            <p className="text-[16px] leading-[24px] mt-3">
              Send your name and the Wednesday you want to attend. Confirm meeting details with FFC
              before joining.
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

          <h2 className={h2}>An hour designed for practical work</h2>
          <ol className="list-decimal pl-6">
            <li>10 minutes: backlog priorities and starter tasks.</li>
            <li>40 minutes: questions, access help and collaborative work.</li>
            <li>10 minutes: decisions and next steps.</li>
          </ol>
          <p>
            No training is required before coming to office hours. If you are ready to start, our{' '}
            <Link href="/contribute/">contributor guide</Link> explains how to pick up a task, and the{' '}
            <Link href="/volunteer-onboarding-guide/">onboarding guide</Link> covers your first two
            weeks.
          </p>

          <h2 className={h2}>Keep charity information safe</h2>
          <p>
            We work in reviewable branches and pull requests, not directly on the main branch. Use
            your own accounts and never share credentials or private charity or donor information. We plan
            to record and transcribe sessions for follow-up, subject to meeting settings and
            participant consent. Private meeting notes and raw transcripts are not published publicly.
          </p>
        </div>
      </div>
    </div>
  )
}
