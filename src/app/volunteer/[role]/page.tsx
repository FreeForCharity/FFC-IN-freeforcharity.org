import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import LandingPage from '@/components/landing/LandingPage'
import HoursReportCallout from '@/components/volunteer/HoursReportCallout'
import { resultCards } from '@/data/impact'
import {
  getVolunteerRolePage,
  volunteerRolePages,
  volunteerRolePath,
} from '@/data/volunteer-role-pages'
import { pageMetadata } from '@/lib/page-metadata'

type RouteProps = { params: Promise<{ role: string }> }

export const dynamicParams = false

export function generateStaticParams() {
  return volunteerRolePages.map((page) => ({ role: page.slug }))
}

export async function generateMetadata({ params }: RouteProps): Promise<Metadata> {
  const page = getVolunteerRolePage((await params).role)
  if (!page) return {}
  return pageMetadata({
    title: page.title,
    description: page.description,
    canonical: volunteerRolePath(page.slug),
  })
}

// The same figures as the homepage, so the two can never disagree.
const STAT_KEYS = ['organizationsSupported', 'domainsManaged', 'yearsServing']
const stats = resultCards
  .filter((card) => STAT_KEYS.includes(card.key))
  .map((card) => ({ value: card.title, label: card.description }))

export default async function VolunteerRoleLandingPage({ params }: RouteProps) {
  const page = getVolunteerRolePage((await params).role)
  if (!page) notFound()

  return (
    <LandingPage
      content={page}
      trackingId={page.slug}
      breadcrumb={{ label: 'Volunteer', href: '/volunteer/' }}
      stats={stats}
    >
      {page.slug === 'military-volunteers' ? <HoursReportCallout /> : null}
      <nav aria-labelledby="other-roles">
        <h2
          id="other-roles"
          className="mb-4 font-[family-name:var(--font-faustina)] text-[30px] leading-[38px] text-[#1D4F68]"
        >
          Other volunteer roles
        </h2>
        <ul className="grid gap-3 text-[17px] sm:grid-cols-2">
          {volunteerRolePages
            .filter((other) => other.slug !== page.slug)
            .map((other) => (
              <li key={other.slug}>
                <Link
                  href={volunteerRolePath(other.slug)}
                  className="font-[700] text-[#0567B1] underline underline-offset-4"
                >
                  {other.navLabel}
                </Link>
              </li>
            ))}
        </ul>
      </nav>
    </LandingPage>
  )
}
