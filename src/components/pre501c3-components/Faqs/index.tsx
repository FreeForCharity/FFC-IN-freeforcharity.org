import React from 'react'
import Link from 'next/link'
import AccordionItem from '@/components/ui/Accordian'

const index = () => {
  return (
    <div>
      <div className="w-full bg-[#FCFCFC] pb-6">
        <div className="w-full max-w-[90%] mx-auto">
          <AccordionItem
            number="1"
            title="  Charity Mission Plan “Pitch Deck” Assistance (Powered by Liveplan.com AI)"
          >
            Are you a charity looking to create the perfect pitch deck for your mission? Look no
            further! At Free For Charity, we offer free one-on-one consulting sessions to help you
            craft a Charity Mission Plan “Pitch Deck” that will leave a lasting impression. Powered
            by Liveplan.com AI, our talented team of MBA’s will work closely with you to understand
            your goals, values, and impact. We’ll help you create a compelling narrative,
            captivating visuals, and persuasive language that effectively communicates your mission
            to potential donors, partners, and stakeholders. With our expertise and the power of
            artificial intelligence, your pitch deck will stand out from the crowd and inspire
            support for your cause.
          </AccordionItem>

          <AccordionItem
            number="2"
            title=" Full Charity Mission Plan Assistance (Powered by Liveplan.com AI)"
          >
            Unlocking the full potential of your charity requires a comprehensive plan that aligns
            with your mission and goals. With our Full Charity Mission Plan (Powered by Liveplan.com
            AI), you gain the valuable tools and insights needed to drive impactful change.
            Partnering with Free For Charity and Live Plan AI, your organization receives strategic
            guidance, data-driven analysis, and innovative solutions tailored to your specific
            needs. Together, we empower your charity to make a lasting difference in the world.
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
            The State and Local Nonprofit Establishment Support Product, powered by Northwest
            Registered Agent. With our state-level nonprofit corporation setup, you can set up your
            initial documents and register with the state of your founding. We also help with
            setting up your nonprofit’s charitable solicitation registration at the state level. We
            understand the unique needs of nonprofits and are dedicated to helping you navigate the
            complex process of establishment.
          </AccordionItem>

          <AccordionItem number="5" title=" Charity Banking Services Consultation">
            Setting up your first nonprofit bank account is an important step towards managing your
            organization’s finances. At Free For Charity we recommend both a Ground Bank, Wells
            Fargo and an online brokerage account, Edward Jones. We understand the unique needs of
            nonprofit organizations. With our expertise and dedicated support, we can help you
            navigate through the process and ensure that your funds are secure.
          </AccordionItem>

          <AccordionItem number="6" title=" Federal 501c3 Nonprofit Establishment Support">
            Setting up your Federal 501c3 Nonprofit Establishment is now easier than ever. At Free
            For Charity, we provide comprehensive assistance in obtaining your IRS Direct EIN Number
            and 501c3 Tax Exempt 1023 Application. Powered by Northwest Registered Agent, our team
            of talented professionals will guide you through the entire process, ensuring a seamless
            and successful application. Take advantage of our expertise and let us help you make a
            difference.
          </AccordionItem>

          <AccordionItem number="7" title=" Charity Donation Processing Consultation">
            We recommend Zeffy for donations. It charges your charity no fees, and you can open it
            before the IRS approves you. You need an EIN and a bank account in the charity’s name,
            and one leader has to show ID. Until the IRS approves you as a 501(c)(3), don’t promise
            donors a tax deduction. Our{' '}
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
