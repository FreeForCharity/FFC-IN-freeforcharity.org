import { pageMetadata } from '@/lib/page-metadata'
import React from 'react'
import HeroSection from '@/components/ui/HeroSection'
import FreeForCharity from '@/components/volunteer/Free-For-Charity'

export const metadata = pageMetadata({
  title: 'Volunteer',
  description:
    'Become a Free For Charity volunteer. Gain marketable skills in technology while helping nonprofits with domains, websites, and IT services.',
  canonical: '/volunteer/',
})

const index = () => {
  return (
    <div>
      <HeroSection
        heading="Become A Volunteer"
        paragraph="Help nonprofits get free websites, email, and technology support, and build real skills while you do it. Pick a first task and start today."
        heroImg="/Images/volunteer-hero.webp"
        imageContainerWidth="w-[100%]"
      />
      <FreeForCharity />
    </div>
  )
}

export default index
