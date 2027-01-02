import React from 'react'
import Link from 'next/link'
import AccordionItem from '@/components/ui/Accordian'

const index = () => {
  return (
    <div>
      <div className="w-full bg-[#FCFCFC] pb-6">
        <div className="w-full max-w-[90%] mx-auto">
          <AccordionItem number="1" title="  Charity Mission Plan “Pitch Deck” Assistance">
            A pitch deck is the short version of your mission plan. It is a few slides that show a
            donor or partner who you help, how, and what you need. You write it with an AI
            assistant, from your full plan (see number 2). We offer free one-on-one sessions to help
            you with your story.
          </AccordionItem>

          <AccordionItem number="2" title=" Full Charity Mission Plan Assistance">
            Your mission plan is your charity’s business plan, and one of its core documents. It
            says who you help, how, what it costs and where the money comes from. Claude is our pick
            for writing it, and Meta Muse is the free assistant we recommend. Our tech stack page
            has{' '}
            <Link href="/techstack/#legal" className="text-[#0567B1] underline">
              a request you can copy
            </Link>
            , and a list of the other core documents to keep with it.
          </AccordionItem>

          <AccordionItem number="3" title=" Initial Board Considerations Consultation">
            Introducing Charity Board – your modern solution for effective board management. With
            our innovative features, we ensure seamless operations and empower your board to make a
            lasting impact. Enjoy the convenience of a single mandatory annual meeting, streamlining
            your board’s commitment. Embrace the digital age with our virtual meetings, facilitating
            collaboration and saving valuable time. Our online voting system empowers board members
            to participate and contribute, even from a distance. Enhance your board’s capabilities
            with specialized training, including QuickBooks review, enabling efficient ad hoc
            management. Seamlessly handle board member elections and removals for a smooth
            transition of leadership. Additionally, our structured board roles and mandatory
            officers ensure clear accountability and maximum efficiency. With dedicated committees
            such as Volunteer Management, Technology Management, and Fundraising, we facilitate
            targeted efforts for optimum results. Trust in our comprehensive conflict of interest
            policies to maintain transparency and uphold ethical standards. Join Charity Board today
            and revolutionize your board’s potential.
          </AccordionItem>

          <AccordionItem number="4" title=" State and Local Nonprofit Establishment Support">
            We recommend Northwest Registered Agent for this. It files your nonprofit’s first
            documents with your state, takes your legal mail, and can file your yearly state report.
            We can help you get started, and we also help with setting up your nonprofit’s
            charitable solicitation registration at the state level. We understand the unique needs
            of nonprofits and are dedicated to helping you navigate the complex process of
            establishment.
          </AccordionItem>

          <AccordionItem number="5" title=" Charity Banking Services Consultation">
            Open a bank account in your charity’s name before you take your first gift. We recommend
            Wells Fargo for the bank account, and Edward Jones for a brokerage account once you have
            savings to invest. Our tech stack page shows{' '}
            <Link href="/techstack/#legal" className="text-[#0567B1] underline">
              what each one costs and what to bring
            </Link>
            . We can help you with the steps, but we can’t give investment advice.
          </AccordionItem>

          <AccordionItem number="6" title=" Federal 501c3 Nonprofit Establishment Support">
            You file your own IRS application, Form 1023-EZ or Form 1023. We can explain the steps
            and help you get your free EIN from the IRS, but we can’t file the application for you
            or give legal advice. Our{' '}
            <Link href="/pre501c3/help/getting-501c3/" className="text-[#0567B1] underline">
              steps to 501(c)(3) status
            </Link>{' '}
            page shows the order, the two forms and where each one starts.
          </AccordionItem>

          <AccordionItem number="7" title=" Charity Donation Processing Consultation">
            We recommend Zeffy for donations. It charges your charity no fees, and you can open it
            before the IRS approves you. You need an EIN and a bank account in the charity’s name,
            and one leader has to show ID. You can add PayPal as a second way to give. It costs
            2.89% + $0.49 a gift until PayPal confirms you as a charity. Giving on Facebook has to
            wait, because it is only for groups the IRS has approved. Until the IRS approves you as
            a 501(c)(3), don’t promise donors a tax deduction. Our{' '}
            <Link href="/zeffy-donations-guide/" className="text-[#0567B1] underline">
              donations guide
            </Link>{' '}
            walks you through it.
          </AccordionItem>

          <AccordionItem number="8" title=" Free For Charity - Pre-501(c)(3) Technology Package">
            <ul className="list-disc list-inside">
              <li>A password manager for your organization’s accounts</li>
              <li>
                A free organization-owned email address, such as yourcharityname@gmail.com or
                yourcharityname@outlook.com, to use until your 501(c)(3) is approved
              </li>
              <li>
                Your free .org domain (yourcharityname.org), registered once your website is
                approved
              </li>
              <li>
                Temporary forwarding, once your domain is live: mail sent to info@ at your own
                domain reaches your free Gmail or Outlook.com address. Your replies still come from
                that free address. This is only for groups waiting on the IRS. Once you are
                approved, you must apply for Microsoft or Google nonprofit email.
              </li>
              <li>
                Your charity website on GitHub Pages (a fast, secure static site), which also helps
                with your IRS application
              </li>
              <li>
                Step-by-step guides for your Facebook Page and LinkedIn Page, which you need before
                you apply
              </li>
              <li>
                Charity email at your own domain (Microsoft 365 Business Basic or Google Workspace)
                after the IRS approves your 501(c)(3)
              </li>
            </ul>
          </AccordionItem>
        </div>
      </div>
    </div>
  )
}

export default index
