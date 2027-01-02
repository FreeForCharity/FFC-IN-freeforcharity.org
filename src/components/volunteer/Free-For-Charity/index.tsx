import React from 'react'
import Link from 'next/link'
import { adminLinks, ffcAdminUrl } from '@/data/admin-links'
import {
  ACCEPT_INVITATION_URL,
  FFC_SMS_HREF,
  FFC_TEXT_NUMBER,
  VOLUNTEER_FORM_URL,
  VOLUNTEER_NEXT_STEP,
} from '@/data/charity-terms'
import { getVolunteerRolePage, volunteerRolePath } from '@/data/volunteer-role-pages'
import internshipPages from '@/data/internship-pages.json'
import { NOT_A_CONVERSION } from '@/lib/analytics-events'
import HoursReportCallout from '@/components/volunteer/HoursReportCallout'

// Open starter tasks on the practice site, where every volunteer begins.
const FIRST_TASKS =
  'https://github.com/FreeForCharity/FFC-EX-makeacalendarinvite.org/issues?q=is%3Aissue+is%3Aopen+label%3A%22good+first+issue%22'

// Every live opportunity on Idealist. Postings for one role come from that role's
// landing page data, so the two pages always link to the same posting.
const IDEALIST_BOARD =
  'https://www.idealist.org/en/nonprofit/356bfc8e2ae64f83beea4a4e677e99d7-free-for-charity-state-college#opportunities'

const idealistUrlFor = (slug: string) => getVolunteerRolePage(slug)?.applyUrl ?? IDEALIST_BOARD

// Established volunteer roles beyond the featured Web Developer track. Each
// links to its landing page on this site (`slug`, see volunteer-role-pages.json)
// and a free training track on FFC Admin (`trainingPath`, null for non-track
// roles). Every role signs up the same way: FFC's volunteer form first (see
// SignUpLink), with an Idealist application second. `group` splits the
// skill-based technical tracks from the cross-cutting / operations roles.
type VolunteerRole = {
  title: string
  blurb: string
  slug: string
  trainingPath: string | null
  group: 'tech' | 'other'
}

const volunteerRoles: VolunteerRole[] = [
  {
    title: 'Microsoft 365 Administrator',
    blurb:
      'Run email, identity, and security for charities—and earn the AB-900 Microsoft 365 fundamentals certification (FFC sponsors the exam).',
    slug: 'microsoft-365-admin',
    trainingPath: '/training-plan/',
    group: 'tech',
  },
  {
    title: 'Google Workspace Administrator',
    blurb:
      'Provision users, drives, and security controls, and support charity staff across Google Workspace.',
    slug: 'google-workspace-admin',
    trainingPath: '/training/google-workspace-admin/',
    group: 'tech',
  },
  {
    title: 'Data & Analytics',
    blurb:
      'Measure impact with consent-gated analytics, dashboards, and on-page SEO alongside the web team.',
    slug: 'data-analytics',
    trainingPath: '/training/data-analytics/',
    group: 'tech',
  },
  {
    title: 'Canva Designer',
    blurb:
      'Create brand kits, social templates, and marketing collateral for nonprofits with Canva Pro.',
    slug: 'canva-designer',
    trainingPath: '/canva-designer-path/',
    group: 'tech',
  },
  {
    title: 'Social Media Volunteer',
    blurb:
      'Keep a charity visible with three good posts a week, drafted with an AI assistant and finished by you.',
    slug: 'social-media',
    trainingPath: null,
    group: 'other',
  },
  {
    title: 'Volunteer Recruiter & Onboarding Manager',
    blurb:
      'Manage FFC’s volunteer pipeline: post opportunities, screen applicants, and onboard new volunteers.',
    slug: 'recruiter',
    trainingPath: null,
    group: 'other',
  },
  {
    title: 'Military Volunteers (MOVSM)',
    blurb:
      'Serving or a veteran? Contribute in any FFC role and track hours toward MOVSM recognition.',
    slug: 'military-volunteers',
    trainingPath: null,
    group: 'other',
  },
]

/** The one volunteer sign-up action (FFC's Zeffy form), with what happens next. */
const SignUpLink = ({ compact = false }: { compact?: boolean }) =>
  compact ? (
    <a
      href={VOLUNTEER_FORM_URL}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center gap-[6px] text-[15px] font-[600] text-[#b35000] underline underline-offset-4"
      data-font="lato-font"
    >
      <span>Sign up to volunteer</span>
      <span aria-hidden="true">&rarr;</span>
      <span className="sr-only">(opens our Zeffy form in a new tab)</span>
    </a>
  ) : (
    <div className="max-w-[360px]">
      <a
        href={VOLUNTEER_FORM_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-block px-6 py-3 text-[16px] font-bold text-white bg-[#0056B3] rounded-md text-center no-underline transition-colors duration-300 ease-in-out hover:bg-[#004494]"
        data-font="aria-font"
      >
        Sign up to volunteer<span className="sr-only"> (opens our Zeffy form in a new tab)</span>
      </a>
      <p
        className="text-[14px] font-[500] leading-[22px] mt-[10px] text-[#555]"
        data-font="lato-font"
      >
        {VOLUNTEER_NEXT_STEP}
      </p>
    </div>
  )

/** The secondary sign-up path: an Idealist application, visibly below the form. */
const IdealistLink = ({
  href,
  label = 'Or apply on Idealist',
  className = 'text-[#555]',
}: {
  href: string
  label?: string
  /** Text color and spacing; defaults to muted gray on a white background. */
  className?: string
}) => (
  <a
    href={href}
    target="_blank"
    rel="noopener noreferrer"
    className={`inline-flex items-center gap-[6px] text-[14px] font-[500] underline underline-offset-4 ${className}`}
    data-font="lato-font"
  >
    <span>{label}</span>
    <span className="sr-only">(opens Idealist in a new tab)</span>
  </a>
)

const Index = () => {
  const techRoles = volunteerRoles.filter((r) => r.group === 'tech')
  const otherRoles = volunteerRoles.filter((r) => r.group === 'other')

  const roleCard = (role: VolunteerRole) => (
    <div
      key={role.title}
      className="flex flex-col bg-white rounded-[20px] shadow-[0px_2px_18px_0px_rgba(0,0,0,0.08)] p-6"
    >
      <h4 className="text-[22px] font-[700] text-[#1D6E90] mb-[10px]" data-font="lato-font">
        {role.title}
      </h4>
      <p
        className="text-[16px] font-[500] leading-[26px] text-[#333] mb-[18px] grow"
        data-font="lato-font"
      >
        {role.blurb}
      </p>
      <div className="flex flex-wrap gap-x-[20px] gap-y-[8px]">
        <Link
          href={volunteerRolePath(role.slug)}
          className="inline-flex items-center gap-[6px] text-[15px] font-[600] text-[#1D6E90] underline underline-offset-4"
          data-font="lato-font"
        >
          <span>Role details</span>
          <span aria-hidden="true">&rarr;</span>
          <span className="sr-only">for {role.title}</span>
        </Link>
        {role.trainingPath ? (
          <a
            href={ffcAdminUrl(role.trainingPath)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-[6px] text-[15px] font-[600] text-[#1D6E90] underline underline-offset-4"
            data-font="lato-font"
          >
            <span>Free training</span>
            <span aria-hidden="true">&rarr;</span>
            <span className="sr-only">on FFC Admin (opens in a new tab)</span>
          </a>
        ) : null}
        <SignUpLink compact />
        <IdealistLink href={idealistUrlFor(role.slug)} />
      </div>
    </div>
  )

  return (
    <div className="w-full pt-[60px] pb-[40px] bg-[#FCFCFC]">
      {/* Main Content Container */}
      <div className="w-full max-w-[90%] md:max-w-[80%] py-4 mx-auto">
        {/* Header Section */}
        <div className="text-center">
          <h1 className="text-[30px] md:text-[40px] font-[700] leading-[44px] text-[#b35000] mb-[20px]">
            Free For Charity Volunteer Options
          </h1>
          <p className="text-[18px] font-[500] text-black pb-[1em]" data-font="lato-font">
            Free For Charity is always looking for motivated and skilled people from around the US
            to help guide and participate in our training programs and direct support to charities.
          </p>
          <p className="text-[18px] font-[700] text-black mb-[50px]" data-font="lato-font">
            You can help in the following ways:
          </p>
        </div>

        {/* Two audiences: helping FFC, or managing your own charity's site */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-[24px]" data-font="lato-font">
          <section
            aria-labelledby="help-ffc-heading"
            className="flex flex-col rounded-[20px] bg-[#2A6682] p-8 text-white"
          >
            <h2 id="help-ffc-heading" className="text-[26px] font-[700] leading-[32px] mb-[10px]">
              Help Free For Charity
            </h2>
            <p className="text-[16px] font-[500] leading-[26px] mb-[16px]">
              There is no training to finish first. Automatic checks and a person&rsquo;s review
              protect every change you make.
            </p>
            <ol className="list-decimal pl-[22px] space-y-[8px] text-[16px] font-[500] leading-[26px] mb-[24px] grow">
              <li>
                Set up{' '}
                <a
                  href={ffcAdminUrl('/guides/')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline underline-offset-4"
                >
                  your accounts
                  <span className="sr-only"> (opens FFC Admin in a new tab)</span>
                </a>
                : GitHub, two-step sign-in, a password manager, and an AI assistant.
              </li>
              <li>
                <a
                  href={`${ACCEPT_INVITATION_URL}#organization`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline underline-offset-4"
                >
                  Join our GitHub organization
                  <span className="sr-only"> (opens FFC Admin in a new tab)</span>
                </a>
                . Every volunteer does, even if you never edit a website, because our shared task
                list is there. Sign up with your GitHub username on the form below, then accept the
                invitation GitHub emails you.
              </li>
              <li>
                Claim a{' '}
                <a
                  href={FIRST_TASKS}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline underline-offset-4"
                >
                  small task on our practice site
                  <span className="sr-only"> (opens GitHub in a new tab)</span>
                </a>{' '}
                with a comment.
              </li>
              <li>
                Your AI agent makes the change in your own copy, tests it and shows you. When you
                say yes, it sends us a pull request, and one of our approvers merges it.{' '}
                <Link href="/contribute/" className="underline underline-offset-4">
                  Read the contribution guide
                </Link>
                .
              </li>
            </ol>
            <Link
              href="/volunteer-onboarding-guide/"
              className="mb-4 self-start font-bold underline underline-offset-4"
            >
              Follow your first-two-weeks onboarding guide
            </Link>
            <a
              href={VOLUNTEER_FORM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block self-start rounded-[10px] bg-white px-[24px] py-[10px] text-[16px] font-[700] text-[#2A6682] transition-opacity hover:opacity-90"
            >
              Sign up to volunteer
              <span className="sr-only"> (opens our Zeffy form in a new tab)</span>
            </a>
            <p className="text-[14px] font-[500] leading-[22px] mt-[10px]">{VOLUNTEER_NEXT_STEP}</p>
            <IdealistLink
              href={IDEALIST_BOARD}
              className="mt-[10px] self-start text-white underline"
            />
          </section>

          <section
            aria-labelledby="manage-site-heading"
            className="flex flex-col rounded-[20px] border-2 border-[#2A6682] bg-white p-8 text-[#333]"
          >
            <h2
              id="manage-site-heading"
              className="text-[26px] font-[700] leading-[32px] text-[#2A6682] mb-[10px]"
            >
              Manage your own charity&rsquo;s site
            </h2>
            <p className="text-[16px] font-[500] leading-[26px] mb-[16px]">
              For the person a charity has chosen to look after the website we built for it.
            </p>
            <ol className="list-decimal pl-[22px] space-y-[8px] text-[16px] font-[500] leading-[26px] mb-[24px] grow">
              <li>
                Create a GitHub account, text us its username, and accept the invitation to your
                website&rsquo;s files. You don&rsquo;t need to join our organization.
              </li>
              <li>Set up your AI assistant.</li>
              <li>Describe the change you want, check it, and publish it.</li>
            </ol>
            <a
              href={ffcAdminUrl(adminLinks['site-owner'].newModel)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block self-start rounded-[10px] bg-[#2A6682] px-[24px] py-[10px] text-[16px] font-[700] text-white transition-opacity hover:opacity-90"
            >
              Edit my charity&rsquo;s website
              <span className="sr-only"> (opens FFC Admin in a new tab)</span>
            </a>
            <p className="text-[14px] font-[500] leading-[22px] mt-[10px]">
              Founding a charity? See the{' '}
              <Link
                href="/ffc-volunteer-proving-ground-core-competencies/"
                className="text-[#0567B1] underline"
              >
                core competencies training for founders
              </Link>
              .
            </p>
          </section>
        </div>
      </div>

      {/* Volunteer Roles We're Seeking */}
      <div className="w-full max-w-[90%] md:max-w-[80%] mx-auto pt-[20px] pb-[20px]">
        <div className="text-center mb-[40px]">
          <h2 className="text-[28px] md:text-[36px] font-[700] leading-[40px] text-[#b35000] mb-[14px]">
            Volunteer Roles We&rsquo;re Seeking
          </h2>
          <p
            className="text-[18px] font-[500] leading-[28px] text-black max-w-[820px] mx-auto"
            data-font="lato-font"
          >
            Our biggest need is building free charity websites with AI development agents&mdash;but
            we staff every part of a nonprofit&rsquo;s technology: Microsoft 365 and Google
            Workspace administration, data &amp; analytics, design, and the people who recruit and
            onboard volunteers. Each role has its own page with what you will do and how to start.
            Pick the one that fits you, then sign up on our volunteer form (or apply on Idealist if
            you prefer a formal application). Have a question first? Text FFC at{' '}
            <a
              href={FFC_SMS_HREF}
              data-ffc-conversion={NOT_A_CONVERSION}
              className="whitespace-nowrap font-[700] text-[#1D6E90] underline underline-offset-4"
            >
              {FFC_TEXT_NUMBER}
            </a>
            .
          </p>
        </div>

        {/* Featured: AI-assisted web development (our largest workflow) */}
        <div className="bg-[#2A6682] rounded-[20px] p-8 text-white mb-[24px]">
          <span className="inline-block text-[13px] font-[700] uppercase tracking-wider bg-white text-[#2A6682] px-[12px] py-[4px] rounded-full mb-[14px]">
            Most needed
          </span>
          <h3 className="text-[26px] font-[700] mb-[10px]" data-font="lato-font">
            AI-Assisted Web Developers
          </h3>
          <p className="text-[16px] font-[500] leading-[26px] mb-[20px]" data-font="lato-font">
            Build fast, secure GitHub Pages websites for nonprofits using AI development agents
            (Claude, Codex, Google Antigravity, GitHub Copilot or Meta Muse) with Next.js, React,
            and Tailwind CSS. This is our largest and fastest-growing volunteer workflow&mdash;every
            site you help ship puts another charity online for free.
          </p>
          <div className="flex flex-wrap gap-x-[24px] gap-y-[12px] items-center">
            <a
              href={VOLUNTEER_FORM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-[8px] rounded-[10px] bg-white px-[24px] py-[10px] text-[16px] font-[700] text-[#2A6682] transition-opacity hover:opacity-90"
              data-font="lato-font"
            >
              <span>Sign up to volunteer</span>
              <span aria-hidden="true">&rarr;</span>
              <span className="sr-only">(opens our Zeffy form in a new tab)</span>
            </a>
            <IdealistLink href={idealistUrlFor('web-developer')} className="text-white" />
            <Link
              href={volunteerRolePath('web-developer')}
              className="inline-flex items-center gap-[8px] text-[16px] font-[600] text-white underline underline-offset-4"
              data-font="lato-font"
            >
              <span>Web developer role details</span>
              <span aria-hidden="true">&rarr;</span>
            </Link>
            <a
              href={ffcAdminUrl(adminLinks['web-developer-training'].newModel)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-[8px] text-[16px] font-[600] text-white underline underline-offset-4"
              data-font="lato-font"
            >
              <span>Free web developer training</span>
              <span aria-hidden="true">&rarr;</span>
              <span className="sr-only">(opens FFC Admin in a new tab)</span>
            </a>
            <a
              href={ffcAdminUrl(adminLinks['developer-environment-setup'].newModel)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-[8px] text-[16px] font-[600] text-white underline underline-offset-4"
              data-font="lato-font"
            >
              <span>Set up your AI dev environment</span>
              <span aria-hidden="true">&rarr;</span>
              <span className="sr-only">(opens FFC Admin in a new tab)</span>
            </a>
          </div>
          <p
            className="text-[14px] font-[500] leading-[22px] mt-[14px] text-white/90"
            data-font="lato-font"
          >
            {VOLUNTEER_NEXT_STEP}
          </p>
        </div>

        {/* Technical tracks */}
        <h3
          className="text-[22px] md:text-[26px] font-[700] text-[#333] mb-[16px] mt-[8px]"
          data-font="lato-font"
        >
          Build &amp; run charity technology
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-[24px]">{techRoles.map(roleCard)}</div>

        {/* More ways to serve */}
        <h3
          className="text-[22px] md:text-[26px] font-[700] text-[#333] mb-[16px] mt-[40px]"
          data-font="lato-font"
        >
          More ways to serve
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-[24px]">{otherRoles.map(roleCard)}</div>

        {/* Penn State internships, one landing page per course */}
        <h3
          className="text-[22px] md:text-[26px] font-[700] text-[#333] mb-[6px] mt-[44px]"
          data-font="lato-font"
        >
          Penn State internships
        </h3>
        <p
          className="text-[16px] font-[500] leading-[26px] text-[#555] mb-[16px] max-w-[820px]"
          data-font="lato-font"
        >
          Taking an internship course? Pick yours to see how it works with Free For Charity.
          Internships are unpaid, and FFC pays for the AI credits and other program costs your work
          needs.
        </p>
        <ul className="flex flex-wrap gap-x-[24px] gap-y-[10px]">
          {internshipPages.pages.map((page) => (
            <li key={page.slug}>
              <Link
                href={`/internships/${page.slug}/`}
                className="inline-flex items-center gap-[6px] text-[15px] font-[600] text-[#1D6E90] underline underline-offset-4"
                data-font="lato-font"
              >
                <span>{page.eyebrow}</span>
                <span aria-hidden="true">&rarr;</span>
              </Link>
            </li>
          ))}
        </ul>

        {/* Grow with us — certifications, CE credits, advancement */}
        <h3
          className="text-[22px] md:text-[26px] font-[700] text-[#333] mb-[6px] mt-[44px]"
          data-font="lato-font"
        >
          Grow with us
        </h3>
        <p
          className="text-[16px] font-[500] leading-[26px] text-[#555] mb-[20px] max-w-[820px]"
          data-font="lato-font"
        >
          Volunteering at Free For Charity is also a career on-ramp: earn industry certifications,
          log professional continuing-education credits for your hours, and advance as you
          contribute.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-[24px]">
          <div className="rounded-[20px] border border-[#e5e5e5] bg-white p-6">
            <h4 className="text-[18px] font-[700] text-[#1D6E90] mb-[8px]" data-font="lato-font">
              Free certifications
            </h4>
            <p className="text-[15px] font-[500] leading-[24px] text-[#333]" data-font="lato-font">
              Work toward AB-900 (Microsoft 365 Copilot &amp; agent fundamentals; FFC sponsors the
              exam), GitHub Foundations, and Canva Design School credentials while you serve.
            </p>
          </div>
          <div className="flex flex-col rounded-[20px] border border-[#e5e5e5] bg-white p-6">
            <h4 className="text-[18px] font-[700] text-[#1D6E90] mb-[8px]" data-font="lato-font">
              Professional CE credits
            </h4>
            <p
              className="text-[15px] font-[500] leading-[24px] text-[#333] mb-[12px] grow"
              data-font="lato-font"
            >
              Log your volunteer hours as ISC2 CPEs, PMI PDUs, CompTIA CEUs, or CFRE points.
            </p>
            <a
              href={ffcAdminUrl('/continuing-education/')}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-[6px] text-[15px] font-[600] text-[#9a3412] underline underline-offset-4"
              data-font="lato-font"
            >
              <span>See the credits you can earn</span>
              <span aria-hidden="true">&rarr;</span>
              <span className="sr-only">on FFC Admin (opens in a new tab)</span>
            </a>
          </div>
          <div className="flex flex-col rounded-[20px] border border-[#e5e5e5] bg-white p-6">
            <h4 className="text-[18px] font-[700] text-[#1D6E90] mb-[8px]" data-font="lato-font">
              A path to grow
            </h4>
            <p
              className="text-[15px] font-[500] leading-[24px] text-[#333] mb-[12px] grow"
              data-font="lato-font"
            >
              Advance the contributor ladder: Contributor &rarr; Intern &rarr; Mentor &rarr;
              Maintainer.
            </p>
            <a
              href={ffcAdminUrl(adminLinks['contributor-ladder'].newModel)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-[6px] text-[15px] font-[600] text-[#9a3412] underline underline-offset-4"
              data-font="lato-font"
            >
              <span>See the contributor ladder</span>
              <span aria-hidden="true">&rarr;</span>
              <span className="sr-only">on FFC Admin (opens in a new tab)</span>
            </a>
          </div>
        </div>

        {/* New-volunteer path: fit quiz, first two weeks, logging hours */}
        <h3
          className="text-[22px] md:text-[26px] font-[700] text-[#333] mb-[16px] mt-[44px]"
          data-font="lato-font"
        >
          Your first steps
        </h3>
        <ul
          className="grid grid-cols-1 md:grid-cols-2 gap-[16px] list-none pl-0"
          data-font="lato-font"
        >
          <li className="rounded-[20px] border border-[#e5e5e5] bg-white p-6">
            <Link
              href="/volunteer-quiz/"
              className="text-[18px] font-[700] text-[#1D6E90] underline underline-offset-4"
            >
              Not sure which role? Take the 1-minute quiz &rarr;
            </Link>
          </li>
          <li className="rounded-[20px] border border-[#e5e5e5] bg-white p-6">
            <Link
              href="/volunteer-onboarding-guide/"
              className="text-[18px] font-[700] text-[#1D6E90] underline underline-offset-4"
            >
              Your first two weeks: the onboarding guide &rarr;
            </Link>
          </li>
        </ul>
        <HoursReportCallout />
      </div>

      {/* Two-Column Section - Responsive */}
      <div className="w-full max-w-[90%] mx-auto py-[3%] flex flex-col md:flex-row gap-8 md:gap-0">
        {/* Left Column */}
        <div className="w-full md:w-[47%] md:mr-[5.5%]">
          <h1 className="text-[28px] font-[700] leading-[31px] text-[#b35000]">
            You can create a measurable impact to the success of charities nation wide with your
            donation or volunteer hours.
          </h1>
          <p
            className="text-[18px] font-[500] leading-[27px] mb-[5.82%] mt-[20px]"
            data-font="lato-font"
          >
            Every organizations success ultimately falls down to how much support the organization
            received for its causes. Here at Free For Charity it is our mission to provide world
            class training programs that at the same time help charities throughout the United
            States.
          </p>
          <h1 className="text-[28px] font-[700] leading-[31px] text-[#b35000]">
            We cannot do the work we do without your support.
          </h1>
          <p
            className="text-[18px] font-[500] leading-[27px] pb-[1em] mt-[20px]"
            data-font="lato-font"
          >
            From the day to day costs of running servers, websites, and paying for software to
            support our training programs; Free For Charity can always put to good use your
            donation. Consider your options to donate today.
          </p>
          <p className="text-[18px] font-[500] leading-[27px] mb-[5.82%]" data-font="lato-font">
            In addition to financial support, Free For Charity also needs community support through{' '}
            <Link href="/volunteer/" className="text-[#0567B1] underline underline-offset-4">
              skilled volunteers
            </Link>{' '}
            and gifts in kind (such as services or products sold by your business). Take a look at
            the volunteer opportunities today.
          </p>
        </div>

        {/* Right Column - Button */}
        <div>
          <SignUpLink />
          <IdealistLink
            href={IDEALIST_BOARD}
            label="Or browse all volunteer opportunities on Idealist"
            className="mt-[12px] text-[#555]"
          />
        </div>
      </div>
    </div>
  )
}

export default Index
