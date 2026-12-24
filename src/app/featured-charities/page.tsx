import Link from 'next/link'
import CharityLookup from '@/components/featured-charities/CharityLookup'
import {
  charityCategories,
  featuredCharities,
  featuredCharityPath,
} from '@/data/featured-charities'
import { pageMetadata } from '@/lib/page-metadata'

export const metadata = pageMetadata({
  title: 'Charity Websites We Have Built',
  description:
    'See live charity websites built with Free For Charity. Find one by cause, visit the site, and read about the nonprofit behind it.',
  canonical: '/featured-charities/',
})

const textLink = 'text-[#0567B1] underline underline-offset-4'

export default function FeaturedCharities() {
  return (
    <div className="ffc-container pt-[110px] pb-16 md:pt-[130px]">
      <div className="mx-auto max-w-4xl font-[family-name:var(--font-lato)]">
        <h1 className="mb-4 font-[family-name:var(--font-faustina)] text-[40px] leading-[48px] md:text-[48px] md:leading-[60px]">
          See charity websites we have built
        </h1>
        <p className="mb-8 text-[18px] leading-[28px] text-[#555]">
          Pick a cause to find a charity like yours. Visit its live site, or read about its work and
          how we help.
        </p>

        <CharityLookup
          categories={charityCategories}
          charities={featuredCharities.map((charity) => ({
            slug: charity.slug,
            name: charity.name,
            path: featuredCharityPath(charity.slug),
            website: charity.website,
            location: charity.location,
            cause: charity.cause,
            summary: charity.summary,
            categories: charity.categories,
            builtByUs: charity.siteBuiltBy === 'ffc',
            screenshot: charity.screenshot,
          }))}
        />

        <h2 className="mt-14 mb-4 font-[family-name:var(--font-faustina)] text-[30px] leading-[38px] text-[#1D4F68]">
          Want a site for your nonprofit?
        </h2>
        <p className="text-[18px] leading-[28px] text-[#333]">
          We provide them at no cost.{' '}
          <Link href="/help-for-charities/" className={textLink}>
            See how to apply
          </Link>
          , or{' '}
          <Link href="/website-templates/" className={textLink}>
            look at our website templates
          </Link>
          .
        </p>
        <p className="mt-6 text-[16px] leading-[26px] text-[#555]">
          These are examples. See{' '}
          <Link href="/charities-we-support/" className={textLink}>
            more charities we support
          </Link>
          . Featured here and want something changed or removed?{' '}
          <Link href="/contact-us/" className={textLink}>
            Contact us
          </Link>
          .
        </p>
      </div>
    </div>
  )
}
