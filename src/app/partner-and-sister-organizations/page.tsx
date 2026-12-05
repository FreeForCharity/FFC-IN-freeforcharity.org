import { pageMetadata } from '@/lib/page-metadata'
import Link from 'next/link'
import React from 'react'
import HeroSection from '@/components/ui/HeroSection'
import { partnerCategories, type PartnerOrganization } from '@/data/partner-organizations'

export const metadata = pageMetadata({
  title: 'Partner and Sister Organizations',
  description:
    'Sister organizations, nonprofits like TechSoup working in the same space, and companies with free or discounted programs for nonprofits, grouped by category.',
  canonical: '/partner-and-sister-organizations/',
})

const statusLabel: Record<NonNullable<PartnerOrganization['status']>, string> = {
  sister: 'Sister organization',
  retired: 'Retired',
}

const statusClass: Record<NonNullable<PartnerOrganization['status']>, string> = {
  sister: 'bg-[#e6f2f7] text-[#0c5575]',
  retired: 'bg-[#eeeeee] text-[#555]',
}

function OrganizationLink({ org }: { org: PartnerOrganization }) {
  const className = 'text-[18px] font-[700] text-[#0567B1] underline'
  if (org.href.startsWith('/')) {
    return (
      <Link href={org.href} className={className}>
        {org.name}
      </Link>
    )
  }
  return (
    <a href={org.href} target="_blank" rel="noopener noreferrer" className={className}>
      {org.name}
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  )
}

const PartnerOrganizationsPage = () => {
  return (
    <div>
      <HeroSection
        heading="Partner & Sister Organizations"
        paragraph="Organizations that share our mission of helping nonprofits succeed, and the companies that offer nonprofits free or discounted tools."
        heroImg="/Images/donation.webp"
      />

      <section className="py-[60px] bg-[#fcfcfc]">
        <div className="w-[90%] md:w-[80%] max-w-[900px] mx-auto">
          <p
            className="text-[18px] font-[500] leading-[28px] text-[#333] mb-4"
            data-font="lato-font"
          >
            No single organization can meet every need a charity has. These are the sister
            organizations we admire, the nonprofits working alongside us, and the companies whose
            nonprofit programs we point charities to. Each link goes to the organization&apos;s own
            page, where you can check eligibility and current terms.
          </p>
          <p
            className="text-[18px] font-[500] leading-[28px] text-[#333] mb-10"
            data-font="lato-font"
          >
            Looking for which tools to start with? See{' '}
            <Link
              href="/free-for-charitys-tools-for-success/"
              className="text-[#0567B1] underline font-[600]"
            >
              Free For Charity&apos;s tools for success
            </Link>
            .
          </p>

          <nav aria-label="Categories on this page" className="mb-12">
            <ul className="flex flex-wrap gap-3">
              {partnerCategories.map((cat) => (
                <li key={cat.id}>
                  <a
                    href={`#${cat.id}`}
                    className="inline-block px-4 py-2 rounded-full border border-[#1D6E90] text-[#1D6E90] text-[15px] font-[600] hover:bg-[#1D6E90] hover:text-white transition-colors"
                  >
                    {cat.heading}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="space-y-12">
            {partnerCategories.map((cat) => (
              <section key={cat.id} id={cat.id} aria-labelledby={`${cat.id}-heading`}>
                <h2
                  id={`${cat.id}-heading`}
                  className="text-[26px] md:text-[30px] font-[700] leading-[36px] text-[#b35000] mb-2"
                >
                  {cat.heading}
                </h2>
                <p className="text-[17px] text-[#555] mb-5" data-font="lato-font">
                  {cat.intro}
                </p>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {cat.organizations.map((org) => (
                    <li
                      key={org.name}
                      className="bg-white rounded-[10px] shadow-[0px_2px_12px_0px_rgba(0,0,0,0.08)] p-5"
                    >
                      <div className="flex flex-wrap items-center gap-2 mb-2">
                        <OrganizationLink org={org} />
                        {org.status && (
                          <span
                            className={`text-[13px] font-[700] uppercase tracking-wide px-2 py-[2px] rounded ${statusClass[org.status]}`}
                          >
                            {statusLabel[org.status]}
                          </span>
                        )}
                      </div>
                      <p className="text-[16px] leading-[24px] text-[#333]" data-font="lato-font">
                        {org.description}
                      </p>
                    </li>
                  ))}
                </ul>
              </section>
            ))}
          </div>

          <p className="text-[15px] leading-[24px] text-[#666] mt-12" data-font="lato-font">
            Programs and eligibility change, so check each organization&apos;s page before you
            apply.
          </p>
        </div>
      </section>

      <section className="py-[50px] bg-[#0c5575]">
        <div className="w-[90%] md:w-[80%] max-w-[900px] mx-auto text-center">
          <h2 className="text-[28px] md:text-[36px] font-[700] text-white leading-[40px] mb-4">
            Know an organization we should list?
          </h2>
          <p
            className="text-[18px] text-white font-[500] leading-[28px] mb-6"
            data-font="lato-font"
          >
            If your organization helps nonprofits and would like to partner with Free For Charity,
            we would like to hear from you.
          </p>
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

export default PartnerOrganizationsPage
