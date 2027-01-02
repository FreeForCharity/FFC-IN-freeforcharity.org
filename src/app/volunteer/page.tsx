import { pageMetadata } from '@/lib/page-metadata'
import React from 'react'
import Link from 'next/link'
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
        paragraph="Help nonprofits get free websites, email, and technology support, and build real skills while you do it. Sign up on our volunteer form, join our GitHub organization, then pick a first task."
        heroImg="/Images/volunteer-hero.webp"
        imageContainerWidth="w-[100%]"
      />
      <div className="ffc-container py-6 text-center font-[var(--font-lato)]">
        <p className="text-[18px] leading-[28px]">
          Want live help getting started? Join our{' '}
          <Link href="/volunteer-office-hours/" className="font-bold text-[#1D6E90] underline">
            Free For Charity.org AI Volunteer Office Hours
          </Link>{' '}
          every Wednesday, 7:30–8:30 p.m. Eastern.
        </p>
      </div>
      <FreeForCharity />
    </div>
  )
}

export default index
