import { pageMetadata } from '@/lib/page-metadata'
import Link from 'next/link'
import React from 'react'
import HeroSection from '@/components/ui/HeroSection'
import AdminGuideLink from '@/components/ui/AdminGuideLink'
import { adminLinks, ffcAdminUrl } from '@/data/admin-links'
import { FFC_OFFICE_TEL_HREF } from '@/data/charity-terms'

export const metadata = pageMetadata({
  title: 'Charity and Nonprofit Technology Directory',
  description:
    'Explore free and open source technology tools for nonprofit organizations. Find solutions for static-site web hosting, AI-assisted development, office automation, CRM, and more.',
  canonical: '/charity-and-nonprofit-technology-directory/',
})

const categories = [
  {
    name: 'Charity Websites',
    items: [
      'GitHub Pages Static Site Hosting',
      'AI-Assisted Site Development (Claude, GitHub Copilot)',
      'Next.js / React / Tailwind CSS',
      'Legacy: WordPress Hosting, Themes & Plugins',
    ],
  },
  {
    name: 'Accounting',
    items: ['Installed Software', 'Cloud Based'],
  },
  {
    name: 'Office Automation',
    items: ['Office Suites', 'Customer Relationship Management Systems'],
  },
  {
    name: 'Management Tools',
    items: ['Time Tracking', 'Volunteer Management'],
  },
]

const TechDirectoryPage = () => {
  return (
    <div>
      <HeroSection
        heading="Technology Directory"
        paragraph="A nonprofit technology directory focused on startup charities with a preference for open source and free solutions."
        heroImg="/Images/donation.webp"
      />

      <div className="w-[90%] max-w-[720px] mx-auto mt-[32px]">
        <AdminGuideLink
          href={ffcAdminUrl(adminLinks.consulting.newModel)}
          description="See the curated guides and partner tools FFC recommends on the FFC Admin portal."
        />
      </div>

      {/* Intro */}
      <section className="py-[60px] bg-[#fcfcfc]">
        <div className="w-[90%] md:w-[80%] max-w-[900px] mx-auto">
          <h2 className="text-[28px] md:text-[36px] font-[700] leading-[40px] text-center text-[#b35000] mb-8">
            Charity Nonprofit Tech Directory
          </h2>

          <div className="space-y-6 mb-12" data-font="lato-font">
            <p className="text-[18px] font-[500] leading-[28px] text-[#333]">
              The Nonprofit technology directory will focus on the startup charity and will have a
              heavy preference for items that are open source or free. At the end of the day however
              it is up to each and every nonprofit or charity to decide what is best for them.
            </p>

            <p className="text-[18px] font-[500] leading-[28px] text-[#333]">
              This Nonprofit Technology Directory expands on the great work of techsoup.org and
              grassroots.org by moving the focus on products outside those that have directly
              partnered with us to show you all offers both from for-profit and nonprofit companies.
            </p>

            <p className="text-[18px] font-[500] leading-[28px] text-[#333]">
              Many of the providers on other directories are tailored to the nonprofit sector but do
              not offer the best solutions and should be compared to the best solutions industry
              wide.
            </p>

            <p className="text-[18px] font-[500] leading-[28px] text-[#333]">
              For the organizations we work alongside and the companies with nonprofit programs, see
              our{' '}
              <Link
                href="/partner-and-sister-organizations/"
                className="text-[#0567B1] underline font-[600]"
              >
                partner and sister organizations
              </Link>
              .
            </p>
          </div>

          {/* Category Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {categories.map((cat) => (
              <div
                key={cat.name}
                className="bg-white rounded-[10px] shadow-[0px_2px_12px_0px_rgba(0,0,0,0.08)] p-6"
              >
                <h3 className="text-[20px] font-[700] text-[#1D6E90] mb-3">{cat.name}</h3>
                <ul className="space-y-2">
                  {cat.items.map((item) => (
                    <li
                      key={item}
                      className="text-[16px] font-[500] text-[#333] pl-4 border-l-2 border-[#b35000]"
                      data-font="lato-font"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section className="py-[50px] bg-[#0c5575]">
        <div className="w-[90%] md:w-[80%] max-w-[900px] mx-auto text-center">
          <h2 className="text-[28px] md:text-[36px] font-[700] text-white leading-[40px] mb-4">
            Have Questions?
          </h2>
          <p
            className="text-[18px] text-white font-[500] leading-[28px] mb-4"
            data-font="lato-font"
          >
            Have questions about consultation or hosting? Want to know more about nonprofits? Give a
            real person a call:
          </p>
          <div className="space-y-1 mb-6">
            <p className="text-[18px] text-white font-[600]">
              State College office:{' '}
              <a href={FFC_OFFICE_TEL_HREF} className="text-white underline">
                (814) 699-8028
              </a>
            </p>
            <p className="text-[18px] text-white font-[600]">
              Clarke Moyer, direct:{' '}
              <a href="tel:+15202228104" className="text-white underline">
                (520) 222-8104
              </a>
            </p>
          </div>
          <Link
            href="/contact-us/"
            className="inline-block px-[30px] py-[10px] text-white border border-[#b35000] rounded-[10px] text-[18px] bg-[#b35000] font-[600] shadow-md hover:shadow-[0px_12px_18px_-6px_#b35000] transition-all duration-300"
            data-font="montserrat-font"
          >
            Contact Us
          </Link>
        </div>
      </section>
    </div>
  )
}

export default TechDirectoryPage
