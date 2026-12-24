import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import {
  approvedTestimonial,
  featuredCharities,
  featuredCharityPath,
  getFeaturedCharity,
} from '@/data/featured-charities'
import CharityTestimonial from '@/components/featured-charities/CharityTestimonial'
import { assetPath } from '@/lib/assetPath'
import { pageMetadata } from '@/lib/page-metadata'

type RouteProps = { params: Promise<{ charity: string }> }

export const dynamicParams = false

export function generateStaticParams() {
  return featuredCharities.map(({ slug }) => ({ charity: slug }))
}

export async function generateMetadata({ params }: RouteProps): Promise<Metadata> {
  const charity = getFeaturedCharity((await params).charity)
  if (!charity) return {}
  return pageMetadata({
    title: charity.title,
    description: charity.description,
    canonical: featuredCharityPath(charity.slug),
  })
}

const h2 = 'font-[family-name:var(--font-faustina)] text-[30px] leading-[38px] text-[#1D4F68] mb-4'
const body = 'text-[17px] leading-[27px] text-[#333]'
const textLink = 'font-[700] text-[#0567B1] underline underline-offset-4'

export default async function FeaturedCharityPage({ params }: RouteProps) {
  const charity = getFeaturedCharity((await params).charity)
  if (!charity) notFound()
  const testimonial = approvedTestimonial(charity)

  const aboutHeading =
    charity.kind === 'memorial'
      ? `About ${charity.name}`
      : charity.kind === 'project'
        ? 'About the project'
        : 'What they do'

  const checked = new Date(`${charity.checked}T00:00:00Z`).toLocaleDateString('en-US', {
    dateStyle: 'long',
    timeZone: 'UTC',
  })

  return (
    <div className="font-[family-name:var(--font-lato)]">
      <div className="bg-[#1D4F68] text-white">
        <div className="ffc-container">
          <div className="mx-auto max-w-4xl pt-[96px] pb-12 md:pt-[130px] md:pb-16">
            <nav aria-label="Breadcrumb" className="mb-6 text-[15px]">
              <ol className="flex flex-wrap gap-2">
                <li>
                  <Link href="/featured-charities/" className="underline underline-offset-4">
                    Charity Websites
                  </Link>
                </li>
                <li aria-hidden="true">/</li>
                <li aria-current="page">{charity.name}</li>
              </ol>
            </nav>
            <p className="mb-2 text-[16px] font-[700] text-[#FFD2A1]">{charity.cause}</p>
            <h1 className="mb-4 font-[family-name:var(--font-faustina)] text-[34px] leading-[40px] md:text-[52px] md:leading-[60px]">
              {charity.name}
            </h1>
            <p className="mb-8 max-w-[720px] text-[19px] leading-[30px]">{charity.summary}</p>
            <a
              href={charity.website}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block rounded-md bg-white px-6 py-3 text-[17px] font-[700] text-[#1D4F68] hover:bg-[#e8f3f8]"
            >
              See the live site
              <span className="sr-only"> of {charity.name} (opens in a new tab)</span>
            </a>
          </div>
        </div>
      </div>

      <div className="ffc-container">
        <div className="mx-auto max-w-4xl space-y-12 py-12">
          <section>
            <h2 className={h2}>{aboutHeading}</h2>
            <div className="space-y-4">
              {charity.story.map((paragraph) => (
                <p key={paragraph} className={body}>
                  {paragraph}
                </p>
              ))}
              {charity.kind ? null : <p className={body}>Based in {charity.location}.</p>}
            </div>
          </section>

          {charity.numbers.length > 0 ? (
            <section>
              <h2 className={h2}>Their impact</h2>
              <dl className="grid gap-6 sm:grid-cols-3">
                {charity.numbers.map((number) => (
                  <div key={number.label} className="flex flex-col-reverse justify-end">
                    <dt className="text-[16px] leading-[24px] text-[#333]">{number.label}</dt>
                    <dd className="font-[family-name:var(--font-faustina)] text-[42px] leading-[50px] text-[#A85400]">
                      {number.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </section>
          ) : null}

          <section>
            <h2 className={h2}>The website</h2>
            <figure className="mb-6">
              <Image
                src={assetPath(charity.screenshot.src)}
                alt={`${charity.name} website, ${charity.screenshot.page}`}
                width={1280}
                height={800}
                className="h-auto w-full rounded-lg border border-gray-200"
              />
              <figcaption className="mt-2 text-[15px] leading-[23px] text-[#555]">
                The {charity.screenshot.page} at {new URL(charity.website).hostname}, {checked}
              </figcaption>
            </figure>
            <p className={`${body} mb-4`}>
              {charity.siteBuiltBy === 'ffc'
                ? 'This site was built with Free For Charity. On it you will find:'
                : 'The charity\u2019s own team built this site, and Free For Charity supports it. On it you will find:'}
            </p>
            <ul className={`${body} mb-6 list-disc space-y-2 pl-6`}>
              {charity.siteFeatures.map((feature) => (
                <li key={feature}>{feature}</li>
              ))}
            </ul>
            <p className={`${body} mb-4`}>We provide these services at no cost:</p>
            <ul className={`${body} list-disc space-y-2 pl-6`}>
              {charity.services.map((service) => (
                <li key={service}>{service}</li>
              ))}
            </ul>
          </section>

          {testimonial ? <CharityTestimonial testimonial={testimonial} /> : null}

          {charity.kind === 'memorial' ? null : (
            <section>
              <h2 className={h2}>Want a website for your nonprofit?</h2>
              <ul className={`${body} space-y-2`}>
                <li>
                  <Link href="/501c3/" className={textLink}>
                    Apply as a 501(c)(3)
                  </Link>
                </li>
                <li>
                  <Link href="/pre501c3/" className={textLink}>
                    Apply before you have 501(c)(3) status
                  </Link>
                </li>
                <li>
                  <Link href="/volunteer/" className={textLink}>
                    Volunteer with Free For Charity
                  </Link>
                </li>
              </ul>
            </section>
          )}

          <p className="border-t border-gray-200 pt-6 text-[15px] leading-[23px] text-[#555]">
            The facts and the screenshot on this page come from{' '}
            <a
              href={charity.website}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#0567B1] underline"
            >
              {charity.name}&rsquo;s website
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
            , checked {checked}. To correct or remove this page,{' '}
            <Link href="/contact-us/" className="text-[#0567B1] underline">
              contact us
            </Link>
            . See our{' '}
            <Link href="/publicity-consent-policy/" className="text-[#0567B1] underline">
              publicity policy
            </Link>
            .
          </p>
        </div>
      </div>
    </div>
  )
}
