import Link from 'next/link'
import AccordionItem from '@/components/ui/Accordian'
import { hubUrl } from '@/lib/config'
import { FFC_SMS_HREF, FFC_SUPPORT_EMAIL, FFC_TEXT_NUMBER } from '@/data/charity-terms'

// The ten most-repeated questions from the full census of FFC's support
// conversations (2023–2025), each answered with a link to the guide that
// resolves it (issue #376). Aggregate insight only — no thread content.
const faqs: { question: string; answer: React.ReactNode }[] = [
  {
    question: 'How do we get email at our own domain (you@yourcharity.org)?',
    answer: (
      <>
        Through Microsoft&rsquo;s free nonprofit grant — Microsoft 365 Business Basic costs
        qualified 501(c)(3)s nothing, and FFC handles the technical DNS steps for you. Follow the{' '}
        <Link href="/m365-email-guide/" className="text-[#0567B1] underline">
          M365 email guide
        </Link>
        . Google Workspace is free too, and it covers all your volunteers. See the{' '}
        <Link href="/google-for-nonprofits-guide/" className="text-[#0567B1] underline">
          Google for Nonprofits guide
        </Link>
        .
      </>
    ),
  },
  {
    question: 'Who owns our domain name — us or Free For Charity?',
    answer: (
      <>
        Your organization&rsquo;s right to the name is yours; FFC holds the registration and DNS so
        renewals never lapse and security stays configured. If you ever leave the program, we help
        you transfer the domain out — no lock-in. Details in{' '}
        <Link href="/domains/#check-your-domain" className="text-[#0567B1] underline">
          the domain guide
        </Link>
        .
      </>
    ),
  },
  {
    question: 'What does any of this cost our charity?',
    answer: (
      <>
        Nothing. FFC pays the hard costs (about $16.50/year per charity, mostly the .org domain) and
        volunteers donate the labor. See{' '}
        <Link href="/cost-transparency/" className="text-[#0567B1] underline">
          exactly what that covers
        </Link>
        .
      </>
    ),
  },
  {
    question: 'How long does onboarding take, and what happens when?',
    answer: (
      <>
        Your website comes first: it takes 2–6 weeks depending mostly on how complete your
        application is (the application collects your site content), and goes live on its free
        GitHub Pages address. Once it&rsquo;s validated, your domain lands the same week, and email
        follows once Microsoft or Google approves you. The full picture is in{' '}
        <Link
          href="/getting-started-checklist/#onboarding-journey"
          className="text-[#0567B1] underline"
        >
          your onboarding journey
        </Link>
        .
      </>
    ),
  },
  {
    question: 'Our website needs a change — who does it, and how fast is it?',
    answer: (
      <>
        Your site&rsquo;s maintainer asks an AI assistant for the change, reads it and publishes it,
        often the same day. See{' '}
        <a href="https://ffcadmin.org/site-owner/" className="text-[#0567B1] underline">
          how to edit your charity&rsquo;s website
        </a>
        . If you run into a problem, open a ticket in{' '}
        <a href={hubUrl()} className="text-[#0567B1] underline">
          your client area
        </a>
        , or email{' '}
        <a href={`mailto:${FFC_SUPPORT_EMAIL}`} className="text-[#0567B1] underline">
          {FFC_SUPPORT_EMAIL}
        </a>
        , which opens one too. Give the page address and what you want changed. If that
        doesn&rsquo;t solve it, text Clarke Moyer at{' '}
        <a href={FFC_SMS_HREF} className="text-[#0567B1] underline">
          {FFC_TEXT_NUMBER}
        </a>
        .
      </>
    ),
  },
  {
    question: 'Can you migrate our old WordPress (or other) site?',
    answer: (
      <>
        Yes — migrating legacy charity sites to fast, secure static hosting is a core FFC program.
        We rebuild your content on the FFC template, launch it at your domain, and retire the old
        hosting bill. Start via{' '}
        <Link href="/help-for-charities/" className="text-[#0567B1] underline">
          Help for Charities
        </Link>
        .
      </>
    ),
  },
  {
    question: 'Our email/website seems down — what do we check first?',
    answer: (
      <>
        First check whether it&rsquo;s just you (try another device/network). If it&rsquo;s down for
        everyone, text Clarke Moyer right away at{' '}
        <a href={FFC_SMS_HREF} className="text-[#0567B1] underline">
          {FFC_TEXT_NUMBER}
        </a>{' '}
        with what you saw and when. The{' '}
        <Link href="/charity-security-guide/" className="text-[#0567B1] underline">
          security guide
        </Link>{' '}
        also covers what to do if you suspect a compromise rather than an outage.
      </>
    ),
  },
  {
    question: 'How do we accept online donations without losing a cut to fees?',
    answer: (
      <>
        Use Zeffy — 0% fees, so 100% of each gift reaches you, with automatic tax receipts. We use
        it ourselves and can embed it on your FFC site. See the{' '}
        <Link href="/zeffy-donations-guide/" className="text-[#0567B1] underline">
          Zeffy guide
        </Link>
        .
      </>
    ),
  },
  {
    question: 'What is a Candid (GuideStar) seal and do we need one?',
    answer: (
      <>
        It&rsquo;s the nonprofit transparency badge funders check before giving. Earning Gold or
        Platinum takes a few hours once and ~30 minutes a year after that — and a 501(c)(3) needs at
        least Gold before it applies to FFC. Pre-501(c)(3) groups don&rsquo;t need one yet.
        Walkthrough:{' '}
        <Link href="/guidestar-guide/" className="text-[#0567B1] underline">
          GuideStar guide
        </Link>
        .
      </>
    ),
  },
  {
    question: "We're not a 501(c)(3) yet — can you still help us?",
    answer: (
      <>
        Yes. Pre-501c3 organizations are a big part of who we serve: we help with your website,
        domain and the path to determination. Charity email is for 501(c)(3) organizations, so
        pre-501(c)(3) groups get it once the IRS approves their 501(c)(3). Start with{' '}
        <Link href="/pre501c3/" className="text-[#0567B1] underline">
          Pre-501c3 onboarding
        </Link>{' '}
        and read the{' '}
        <Link href="/irs-990n-filing-guide/" className="text-[#0567B1] underline">
          990-N guide
        </Link>{' '}
        now. Unless you are a church, the IRS expects a yearly notice even while your application is
        waiting.
      </>
    ),
  },
]

export default function CharityFaqSection() {
  return (
    <section id="charity-faq" className="mt-16 scroll-mt-24 print:hidden">
      <div>
        <h2 className="font-[var(--font-faustina)] text-[40px] leading-[50px] mb-4">
          Charity Support FAQ
        </h2>
        <p className="font-[var(--font-lato)] text-[18px] leading-[28px] text-[#555] mb-8">
          These are the ten questions charities actually ask us most — taken from a full census of
          our support conversations, answered once, properly. If yours isn&rsquo;t here,{' '}
          <Link href="/contact-us/" className="text-[#0567B1] underline">
            ask us
          </Link>{' '}
          and it may become number eleven.
        </p>

        <div>
          {faqs.map((faq, idx) => (
            <AccordionItem key={faq.question} number={String(idx + 1)} title={` ${faq.question}`}>
              <p className="font-[var(--font-lato)] text-[17px] leading-[27px] text-[#555] pb-2">
                {faq.answer}
              </p>
            </AccordionItem>
          ))}
        </div>

        <p className="font-[var(--font-lato)] text-[16px] leading-[26px] text-[#555] mt-8">
          Looking for deeper walkthroughs? Every topic above has a full guide in the{' '}
          <Link href="#guides" className="text-[#0567B1] underline">
            guides hub
          </Link>
          .
        </p>
      </div>
    </section>
  )
}
