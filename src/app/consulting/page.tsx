import { pageMetadata } from '@/lib/page-metadata'
import Link from 'next/link'
import React from 'react'
import HeroSection from '@/components/ui/HeroSection'
import AdminGuideLink from '@/components/ui/AdminGuideLink'
import { adminLinks, ffcAdminUrl } from '@/data/admin-links'
import { FFC_OFFICE_TEL_HREF } from '@/data/charity-terms'

export const metadata = pageMetadata({
  title: 'Consulting',
  description:
    'Free nonprofit consulting services from Free For Charity. Get expert help with charity operations, technology, and strategy at no cost.',
  canonical: '/consulting/',
})

const ConsultingPage = () => {
  return (
    <div>
      <HeroSection
        heading="Charity Consulting"
        paragraph="Free For Charity provides free consulting services to nonprofits. Our team helps charities with technology, operations, and strategy — all at no cost."
        heroImg="/Images/donation.webp"
      />

      <div className="w-[90%] max-w-[720px] mx-auto mt-[32px]">
        <AdminGuideLink
          href={ffcAdminUrl(adminLinks.consulting.newModel)}
          description="Browse the partner tools and step-by-step guides FFC uses with charities on the FFC Admin portal."
        />
      </div>

      {/* Main Content */}
      <section className="py-[60px] bg-[#fcfcfc]">
        <div className="w-[90%] md:w-[80%] max-w-[900px] mx-auto text-center">
          <h2 className="text-[30px] md:text-[40px] font-[700] leading-[44px] text-[#b35000] mb-6">
            Need Any Charity Consulting?
          </h2>

          <p
            className="text-[18px] md:text-[20px] font-[500] leading-[28px] md:leading-[30px] text-[#333] mb-8"
            data-font="lato-font"
          >
            Have questions about consultation services? Want to know more about nonprofits? Looking
            to chat? Give a real person a call for free:
          </p>

          <div className="bg-white rounded-[20px] shadow-[0px_2px_18px_0px_rgba(0,0,0,0.1)] p-8 inline-block">
            <p className="text-[22px] font-[600] text-[#1D6E90]">State College office</p>
            <a
              href={FFC_OFFICE_TEL_HREF}
              className="text-[24px] font-[700] text-[#b35000] underline"
            >
              (814) 699-8028
            </a>
            <p className="mt-4 text-[22px] font-[600] text-[#1D6E90]">Clarke Moyer, direct</p>
            <a href="tel:+15202228104" className="text-[24px] font-[700] text-[#b35000] underline">
              (520) 222-8104
            </a>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-[50px] bg-[#1D6E90]">
        <div className="w-[90%] md:w-[80%] max-w-[900px] mx-auto text-center">
          <h2 className="text-[28px] md:text-[36px] font-[700] text-white leading-[40px] mb-4">
            Ready to Get Started?
          </h2>
          <p
            className="text-[18px] text-white font-[500] leading-[28px] mb-6"
            data-font="lato-font"
          >
            Reach out today and let us help your nonprofit succeed.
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

export default ConsultingPage
