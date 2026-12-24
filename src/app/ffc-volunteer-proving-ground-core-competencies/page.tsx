import { pageMetadata } from '@/lib/page-metadata'
import React from 'react'
import Header from '@/components/ffc-volunteer-proving-ground-core-competencies/Header'
import AdminGuideLink from '@/components/ui/AdminGuideLink'
import { adminLinks, ffcAdminUrl } from '@/data/admin-links'
import ContentSection from '@/components/ffc-volunteer-proving-ground-core-competencies/ContentSection'
import Modulessection from '@/components/ffc-volunteer-proving-ground-core-competencies/Modules-section'
import Footer from '@/components/ffc-volunteer-proving-ground-core-competencies/Footer'

export const metadata = pageMetadata({
  title: 'Core Competencies for Charity Founders',
  description:
    'Free training for charity founders: password security, AI assistants, Microsoft 365, and Teams. Work through it at your own pace; it is not needed to apply or to volunteer.',
  canonical: '/ffc-volunteer-proving-ground-core-competencies/',
})

const index = () => {
  return (
    <div className="w-full pt-[150px]" data-font="segoe-font">
      <div className="w-full max-w-[90%] md:max-w-[80%] md:p-[2rem] mx-auto">
        <Header />
        <ContentSection />
        <div className="max-w-[760px] mx-auto my-[32px]">
          <AdminGuideLink
            href={ffcAdminUrl(adminLinks['volunteer-core-competencies'].newModel)}
            description="Here to volunteer? See the volunteer roles and training tracks on the FFC Admin portal."
          />
        </div>
        <Modulessection />
        <Footer />
      </div>
    </div>
  )
}

export default index
