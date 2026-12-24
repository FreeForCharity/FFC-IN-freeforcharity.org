import { pageMetadata } from '@/lib/page-metadata'
import Link from 'next/link'

// One page holds the texting terms AND the texting privacy statement, because
// carriers (10DLC campaign review) ask for a public link to each. Keep the
// STOP/HELP wording, "message frequency varies", "message and data rates may
// apply" and the no-sharing sentence: reviewers look for them.

export const metadata = pageMetadata({
  title: 'Text Messaging Terms and Privacy',
  description:
    'How Free For Charity uses text messages: how you opt in, how to stop, what it costs, and how we protect your phone number.',
  canonical: '/text-messaging-terms/',
})

export default function TextMessagingTerms() {
  return (
    <div className="pt-[130px] pb-[54px]">
      <div className="py-[27px] w-[90%] md:w-[80%] mx-auto">
        <div data-font="aria-font">
          <p className="text-[14px] text-[#666] pb-[10px] leading-[24px] font-[500]">
            <em>Effective Date: 12-24-2026</em>
          </p>
          <h1 className="text-[30px] text-[#333] pb-[10px] leading-[1.2em] font-[500]">
            Free For Charity Text Messaging Terms and Privacy
          </h1>
          <p className="text-[14px] text-[#666] pb-[10px] leading-[24px] font-[500]">
            These terms cover text messages (SMS) between you and Free For Charity (“FFC,” “we,”
            “us”). They add to our{' '}
            <Link href="/terms-of-service/" className="text-[#0567B1] underline">
              Terms of Service
            </Link>{' '}
            and{' '}
            <Link href="/privacy-policy/" className="text-[#0567B1] underline">
              Privacy Policy
            </Link>
            .
          </p>
          <h2 className="text-[26px] text-[#333] pb-[10px] leading-[26px] font-[500]">
            What we text about
          </h2>
          <p className="text-[14px] text-[#666] pb-[10px] leading-[24px] font-[500]">
            Our texts are one-to-one conversations between you and a person at FFC. We text about:
          </p>
          <ul className="list-inside list-disc space-y-[4px] pb-[1em]">
            <li className="text-[14px] text-[#666] leading-[24px] font-[500]">
              Questions you ask us about our free services for nonprofits.
            </li>
            <li className="text-[14px] text-[#666] leading-[24px] font-[500]">
              Volunteer and internship interest, applications, and onboarding.
            </li>
            <li className="text-[14px] text-[#666] leading-[24px] font-[500]">
              Help with a website, domain, or email account we support for your charity.
            </li>
          </ul>
          <p className="text-[14px] text-[#666] pb-[10px] leading-[24px] font-[500]">
            We do not send marketing blasts or automated campaigns by text.
          </p>
          <h2 className="text-[26px] text-[#333] pb-[10px] leading-[26px] font-[500]">
            People we text with
          </h2>
          <p className="text-[14px] text-[#666] pb-[10px] leading-[24px] font-[500]">
            Most people we text with contacted us first. They are usually:
          </p>
          <ul className="list-inside list-disc space-y-[4px] pb-[1em]">
            <li className="text-[14px] text-[#666] leading-[24px] font-[500]">
              <strong>Charities</strong> asking about our free services, applying for them, or
              getting help with a site, domain, or email account.
            </li>
            <li className="text-[14px] text-[#666] leading-[24px] font-[500]">
              <strong>Volunteers</strong> asking about a role, finishing their application or
              onboarding, or coordinating their work with us.
            </li>
            <li className="text-[14px] text-[#666] leading-[24px] font-[500]">
              <strong>Internship applicants and interns</strong> asking about a placement, their
              application, or their schedule.
            </li>
          </ul>
          <h2 className="text-[26px] text-[#333] pb-[10px] leading-[26px] font-[500]">
            When you text us first
          </h2>
          <p className="text-[14px] text-[#666] pb-[10px] leading-[24px] font-[500]">
            A person at FFC reads your message and replies to you. Your text is your agreement to
            get replies about what you asked. It does not sign you up for anything else.
          </p>
          <ul className="list-inside list-disc space-y-[4px] pb-[1em]">
            <li className="text-[14px] text-[#666] leading-[24px] font-[500]">
              We may ask for your name, your charity’s name, or the role you want, so we can help
              you.
            </li>
            <li className="text-[14px] text-[#666] leading-[24px] font-[500]">
              We may send you a link to the right page or form on our website.
            </li>
            <li className="text-[14px] text-[#666] leading-[24px] font-[500]">
              We may ask to continue by phone or email when a text is not a good fit.
            </li>
            <li className="text-[14px] text-[#666] leading-[24px] font-[500]">
              We may not answer spam, sales offers, or abusive messages, and we may block those
              numbers.
            </li>
            <li className="text-[14px] text-[#666] leading-[24px] font-[500]">
              If you text STOP, we stop, even if your question is still open.
            </li>
          </ul>
          <p className="text-[14px] text-[#666] pb-[10px] leading-[24px] font-[500]">
            Replies are not instant. Do not text us in an emergency. Call 911.
          </p>
          <h2 className="text-[26px] text-[#333] pb-[10px] leading-[26px] font-[500]">
            How you opt in
          </h2>
          <p className="text-[14px] text-[#666] pb-[10px] leading-[24px] font-[500]">
            You agree to receive texts from FFC when you text a number we publish, or when you give
            us your mobile number and ask us to text you. Your agreement covers replies and
            follow-up about that conversation. You do not have to agree to texts to use our
            services, volunteer, or donate. You can email or call us instead.
          </p>
          <h2 className="text-[26px] text-[#333] pb-[10px] leading-[26px] font-[500]">
            How often we text, and what it costs
          </h2>
          <p className="text-[14px] text-[#666] pb-[10px] leading-[24px] font-[500]">
            Message frequency varies with the conversation. FFC does not charge you for texts.
            Message and data rates may apply from your mobile carrier. Carriers are not responsible
            for delayed or undelivered messages.
          </p>
          <h2 className="text-[26px] text-[#333] pb-[10px] leading-[26px] font-[500]">
            How to stop
          </h2>
          <p className="text-[14px] text-[#666] pb-[10px] leading-[24px] font-[500]">
            Reply STOP to any text from us to opt out. QUIT, END, REVOKE, OPT OUT, CANCEL, and
            UNSUBSCRIBE work too. You may get one message confirming that you opted out. Opting out
            applies to the FFC number you replied to. To stop texts from every FFC number, email us.
            Reply START to the same number if you want texts again.
          </p>
          <h2 className="text-[26px] text-[#333] pb-[10px] leading-[26px] font-[500]">
            How to get help
          </h2>
          <p className="text-[14px] text-[#666] pb-[10px] leading-[24px] font-[500]">
            Reply HELP to any text from us, email{' '}
            <a href="mailto:clarkemoyer@freeforcharity.org" className="text-[#0567B1] underline">
              clarkemoyer@freeforcharity.org
            </a>
            , or call{' '}
            <a href="tel:5202228104" className="text-[#0567B1] underline">
              520-222-8104
            </a>
            .
          </p>
          <h2 className="text-[26px] text-[#333] pb-[10px] leading-[26px] font-[500]">
            Text messaging privacy
          </h2>
          <p className="text-[14px] text-[#666] pb-[10px] leading-[24px] font-[500]">
            When we text, we keep your mobile number, the messages, and the dates and times. We use
            them to answer you, provide the help you asked for, and keep a record of your consent.
          </p>
          <p className="text-[14px] text-[#666] pb-[10px] leading-[24px] font-[500]">
            <strong>
              We do not sell your mobile information, and we do not share it with third parties or
              affiliates for marketing or promotional purposes. Text messaging opt-in data and
              consent are not shared with any third party
            </strong>
            , except the phone and messaging companies that deliver the texts for us.
          </p>
          <p className="text-[14px] text-[#666] pb-[10px] leading-[24px] font-[500]">
            Please do not text passwords, Social Security numbers, bank details, or card numbers.
            Text messages are not encrypted from end to end.
          </p>
          <h2 className="text-[26px] text-[#333] pb-[10px] leading-[26px] font-[500]">
            Electronic consent
          </h2>
          <p className="text-[14px] text-[#666] pb-[10px] leading-[24px] font-[500]">
            By texting us or asking us to text you, you agree that we may keep your consent and
            these terms in electronic form. You can ask us for a copy, or withdraw your consent, at
            any time.
          </p>
          <h2 className="text-[26px] text-[#333] pb-[10px] leading-[26px] font-[500]">
            Age and permission
          </h2>
          <p className="text-[14px] text-[#666] pb-[10px] leading-[24px] font-[500]">
            Adults can text with us directly. If you are 13 to 17, you may text us with a parent’s
            or guardian’s permission. We may ask for their name and contact details, and they can
            ask us to stop at any time. If you are under 13, a parent or guardian must text us for
            you. Whatever your age, use a mobile number that is yours or that you have permission to
            use.
          </p>
          <p className="text-[14px] text-[#666] pb-[10px] leading-[24px] font-[500]">
            Volunteers under 18 join through an organized program, such as Boy Scouts, Girl Scouts
            or a similar club, a high school program, or a college program. If that is you, tell us
            which program when you text.
          </p>
          <h2 className="text-[26px] text-[#333] pb-[10px] leading-[26px] font-[500]">
            Changes and contact
          </h2>
          <p className="text-[14px] text-[#666] pb-[10px] leading-[24px] font-[500]">
            If we change these terms, we will post the new version here with a new effective date.
            Questions go to{' '}
            <a href="mailto:clarkemoyer@freeforcharity.org" className="text-[#0567B1] underline">
              clarkemoyer@freeforcharity.org
            </a>{' '}
            or{' '}
            <a href="tel:5202228104" className="text-[#0567B1] underline">
              520-222-8104
            </a>
            . Free For Charity is a 501(c)(3) nonprofit, EIN 46-2471893.
          </p>
        </div>
      </div>
    </div>
  )
}
