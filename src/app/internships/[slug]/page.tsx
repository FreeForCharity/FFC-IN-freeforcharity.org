import { notFound } from 'next/navigation'
import Link from 'next/link'
import LandingPage from '@/components/landing/LandingPage'
import internshipPages from '@/data/internship-pages.json'
import { pageMetadata } from '@/lib/page-metadata'

/**
 * Penn State internship pages (issues #616, #622 to #625). One page per course
 * so each can be shared and measured separately. Course rules live in
 * src/data/internship-pages.json next to the Penn State pages they came from.
 */

type Params = { params: Promise<{ slug: string }> }

const { pages } = internshipPages

export const dynamicParams = false

export function generateStaticParams() {
  return pages.map(({ slug }) => ({ slug }))
}

export async function generateMetadata({ params }: Params) {
  const { slug } = await params
  const page = pages.find((p) => p.slug === slug)
  if (!page) return {}
  return pageMetadata({
    title: page.title,
    description: page.description,
    canonical: `/internships/${page.slug}/`,
  })
}

export default async function InternshipPage({ params }: Params) {
  const { slug } = await params
  const page = pages.find((p) => p.slug === slug)
  if (!page) notFound()
  const { trackingId, ...content } = page
  const others = pages.filter((p) => p.slug !== slug)

  return (
    <LandingPage
      content={content}
      trackingId={trackingId}
      breadcrumb={{ label: 'Volunteer', href: '/volunteer/' }}
    >
      <nav aria-labelledby="other-courses">
        <h2
          id="other-courses"
          className="mb-4 font-[family-name:var(--font-faustina)] text-[30px] leading-[38px] text-[#1D4F68]"
        >
          Other Penn State internship courses
        </h2>
        <ul className="grid gap-3 text-[17px] sm:grid-cols-2">
          {others.map((other) => (
            <li key={other.slug}>
              <Link
                href={`/internships/${other.slug}/`}
                className="font-[700] text-[#0567B1] underline underline-offset-4"
              >
                {other.eyebrow}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </LandingPage>
  )
}
