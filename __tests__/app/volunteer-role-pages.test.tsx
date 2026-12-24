import { render, screen } from '@testing-library/react'
import { axe } from '../utils/axe'
import sitemap from '@/app/sitemap'
import VolunteerRoleLandingPage, {
  generateMetadata,
  generateStaticParams,
} from '@/app/volunteer/[role]/page'
import { volunteerRolePages, volunteerRolePath } from '@/data/volunteer-role-pages'
import { classifyConversionHref } from '@/lib/analytics-events'
import { ffcSmsHref } from '@/data/charity-terms'

const renderRole = async (role: string) =>
  render(await VolunteerRoleLandingPage({ params: Promise.resolve({ role }) }))

describe('volunteer role landing pages', () => {
  it('has a unique slug, title and description for every role', () => {
    for (const key of ['slug', 'title', 'description', 'textMessage'] as const) {
      const values = volunteerRolePages.map((page) => page[key])
      expect(new Set(values).size).toBe(values.length)
    }
    expect(generateStaticParams()).toHaveLength(volunteerRolePages.length)
  })

  describe.each(volunteerRolePages.map((page) => [page.slug, page] as const))(
    '%s',
    (slug, page) => {
      it('offers "Text FFC" first and Idealist second, both tracked with the role', async () => {
        const { container } = await renderRole(slug)
        const actions = [...container.querySelectorAll('[data-ffc-conversion="volunteer_apply"]')]
        expect(actions).toHaveLength(4) // the pair in the hero and the pair at the end
        expect(actions[0]).toHaveAttribute('href', ffcSmsHref(page.textMessage))
        expect(actions[1].getAttribute('href')).toMatch(/^https:\/\/www\.idealist\.org\//)
        for (const action of actions) {
          expect(action).toHaveAttribute('data-ffc-conversion-id', slug)
        }
      })

      it('types a message naming the role, still counted as a text to FFC', () => {
        const href = ffcSmsHref(page.textMessage)
        expect(href).toMatch(/^sms:\+15202228104\?&body=Hi%2C%20I/)
        expect(decodeURIComponent(href.split('&body=')[1])).toBe(page.textMessage)
        expect(classifyConversionHref(href)?.params.conversion_destination).toBe('sms')
      })

      it('shows the heading and the exact tagline', async () => {
        await renderRole(slug)
        expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(page.heading)
        expect(
          screen.getByRole('heading', { name: 'Reduce Costs, Increase Impact' })
        ).toBeInTheDocument()
      })

      it('has its own metadata and sitemap entry', async () => {
        const metadata = await generateMetadata({ params: Promise.resolve({ role: slug }) })
        expect(metadata.title).toBe(page.title)
        expect(metadata.alternates?.canonical).toBe(volunteerRolePath(slug))
        expect(page.description.length).toBeLessThanOrEqual(165)
        expect(sitemap().some((e) => e.url.endsWith(volunteerRolePath(slug)))).toBe(true)
      })

      it('has no axe violations', async () => {
        const { container } = await renderRole(slug)
        expect(await axe(container)).toHaveNoViolations()
      }, 30000)
    }
  )
})
