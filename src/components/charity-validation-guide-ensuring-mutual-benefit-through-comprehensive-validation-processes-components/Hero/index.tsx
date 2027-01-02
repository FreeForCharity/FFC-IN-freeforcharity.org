import React from 'react'
import Link from 'next/link'
import { ffcAdminUrl } from '@/data/admin-links'

interface Check {
  title: string
  us: React.ReactNode
  you: React.ReactNode
}

const linkClass = 'text-[#0567B1] underline'
const strong = 'text-[#666] text-[14px] font-[700]'

const adminGuide = (slug: string, label: string) => (
  <a href={ffcAdminUrl(`/guides/${slug}/`)} className={linkClass}>
    {label}
  </a>
)

/** What other organizations and services confirm about a charity. */
const EXTERNAL_CHECKS: Check[] = [
  {
    title: '501(c)(3) status and the Gold seal on Candid (501(c)(3) organizations only)',
    us: 'We look your charity up by its EIN on Candid, formerly GuideStar. It shows your 501(c)(3) status, and the code for your type of work (NTEE) shows us that your mission matches.',
    you: (
      <>
        Donors and funders look there too. You need at least the Gold seal before you apply. A new
        charity with no money in or out yet can report 0.{' '}
        <Link href="/guidestar-guide/" className={linkClass}>
          How to earn the Gold seal
        </Link>
      </>
    ),
  },
  {
    title: 'TechSoup validation (required for 501(c)(3) organizations)',
    us: 'TechSoup checks on its own that you are a 501(c)(3), so we have a second answer that doesn’t come from you or from us.',
    you: (
      <>
        TechSoup is how you get QuickBooks, the accounting software we use, at the nonprofit price.
        It also has discounts on other software. If you are still waiting on the IRS, you can join
        now, but TechSoup can’t validate you or give you offers until you are approved.{' '}
        {adminGuide('techsoup', 'How to get validated on TechSoup')}
      </>
    ),
  },
  {
    title: 'An Idealist page, formerly VolunteerMatch (required for 501(c)(3) organizations)',
    us: 'It shows us that you look for volunteers, and that you can find someone technical to help with your website.',
    you: (
      <>
        People who want to volunteer can find you.{' '}
        {adminGuide('idealist-organization', 'How to set up Idealist')}
      </>
    ),
  },
  {
    title: 'A Facebook Page and a LinkedIn Page for the charity (every organization)',
    us: 'We check that what your Pages say matches what you put on your application.',
    you: (
      <>
        Supporters, volunteers and businesses can find you and see what you do.{' '}
        {adminGuide('facebook', 'How to make a Facebook Page')} and{' '}
        {adminGuide('linkedin', 'how to make a LinkedIn Page')}
      </>
    ),
  },
  {
    title:
      'Email with Microsoft or Google (501(c)(3) organizations; other groups once the IRS approves them)',
    us: 'Your email doesn’t depend on your website or on us, so a change to one can’t stop the other. We also know both services well enough to help you.',
    you: (
      <>
        Free email at your own domain, with shared files and calendars. Mail from your own domain
        also looks more official to donors than a personal address. Compare{' '}
        <Link href="/m365-email-guide/" className={linkClass}>
          Microsoft 365
        </Link>{' '}
        and{' '}
        <Link href="/google-for-nonprofits-guide/" className={linkClass}>
          Google Workspace
        </Link>
        .
      </>
    ),
  },
  {
    title:
      'An account in our application system, and a Zeffy donation form (the form is required for 501(c)(3) organizations)',
    us: 'You apply through your own account, which cuts down on spam and keeps your answers in one place. A working Zeffy form shows us that your charity can take gifts in its own name.',
    you: (
      <>
        The form becomes the Donate button on your website. Zeffy charges your charity no fees and
        emails each donor a receipt.{' '}
        <Link href="/zeffy-donations-guide/" className={linkClass}>
          How to set up Zeffy
        </Link>
      </>
    ),
  },
]

/** What FFC checks itself, from the application. */
const INTERNAL_CHECKS: Check[] = [
  {
    title: 'Three named officers',
    us: 'Your Chair, Secretary and Treasurer are each named, with a working personal LinkedIn profile. That shows us real people run the charity, and that it doesn’t rest on one person.',
    you: (
      <>
        Donors can see who leads you, because all three appear on your website.{' '}
        <Link href="/501c3/help/board-requirements/" className={linkClass}>
          What we ask of your board
        </Link>
      </>
    ),
  },
  {
    title: 'A website maintainer with a GitHub account',
    us: 'We know who will look after the website once it is live, and whom to ask about it.',
    you: (
      <>
        Your charity can change its own website, with an AI assistant doing the work.{' '}
        {adminGuide('github-account', 'How to create a GitHub account')}
      </>
    ),
  },
  {
    title: 'Size and funding',
    us: 'We check that you take in less than $1 million a year, and that federal grants or contracts aren’t most of your funding. That keeps our volunteers with the charities that need them most.',
    you: 'You know before you apply whether our free program is for you.',
  },
  {
    title: 'The website content on your application',
    us: 'We read your answers to check that they describe a real charity, and that they match your mission.',
    you: 'A volunteer builds your website from these answers, so clear ones give you a better website.',
  },
  {
    title: 'Who you help',
    us: (
      <>
        We look at the people and places you serve. We use your application, your Candid profile,
        your yearly IRS filing (Form 990) and your{' '}
        <a href="https://nccs.urban.org/publication/irs-activity-codes" className={linkClass}>
          NTEE code
        </a>
        . We also look at how your work fits the{' '}
        <a href="https://sdgs.un.org/goals" className={linkClass}>
          United Nations’ 17 goals
        </a>
        .
      </>
    ),
    you: 'Donors and volunteers who care about the same people can see that you serve them.',
  },
]

const CheckList: React.FC<{ checks: Check[]; start?: number }> = ({ checks, start = 1 }) => (
  <ol start={start} className="list-decimal list-inside">
    {checks.map((check) => (
      <li key={check.title} className="text-[14px] font-[500] text-[#666] leading-[24px] pb-[1em]">
        <strong className={strong}>{check.title}</strong>
        <ul className="list-disc list-inside ml-8 mt-2 space-y-1">
          <li>
            <strong className={strong}>Our Benefit:</strong> {check.us}
          </li>
          <li>
            <strong className={strong}>Charity’s Benefit:</strong> {check.you}
          </li>
        </ul>
      </li>
    ))}
  </ol>
)

export default function CharityValidationGuide() {
  return (
    <div className="pt-40 pb-12 bg-white min-h-screen" data-font="aria-font">
      <div className="w-[90%] mx-auto md:max-w-[80%]">
        <h1 className="text-[30px] font-[500] text-[#333] mb-[30px] leading-[30px]">
          Charity Validation Guide: Ensuring Mutual Benefit Through Comprehensive Validation
          Processes
        </h1>

        <section>
          <h2 className="text-[26px] font-[500] text-[#333] pb-[5px]">Introduction</h2>
          <p className="text-[14px] font-[500] text-[#666] leading-[24px] pb-[1em]">
            Effective validation of charitable entities is not only pivotal for the credibility and
            integrity of the charity but also brings significant value to both the validating
            organization and the charity being validated. These are the checks we make on every
            charity that applies to us, and how each one helps both of us. What the application asks
            for, field by field, is on the{' '}
            <Link href="/501c3/" className={linkClass}>
              501(c)(3)
            </Link>{' '}
            and{' '}
            <Link href="/pre501c3/" className={linkClass}>
              pre-501(c)(3)
            </Link>{' '}
            pages.
          </p>
        </section>

        <section className="pb-[1em]">
          <h2 className="text-[22px] font-[500] text-[#333] pb-[5px]">
            External Trusted Validation Sources
          </h2>
          <CheckList checks={EXTERNAL_CHECKS} />
        </section>

        <section className="pb-[1em]">
          <h2 className="text-[22px] font-[500] text-[#333] pb-[5px]">Internal Validation Steps</h2>
          <CheckList checks={INTERNAL_CHECKS} start={EXTERNAL_CHECKS.length + 1} />
        </section>

        <section className="mb-10">
          <h2 className="text-[26px] font-[500] text-[#333] pb-[5px]">Conclusion</h2>
          <p className="text-[14px] font-[500] text-[#666] leading-[24px]">
            These checks protect donors, volunteers and the charities we already support. They also
            leave your charity better prepared, because funders and other programs ask for many of
            the same things.
          </p>
        </section>
      </div>
    </div>
  )
}
