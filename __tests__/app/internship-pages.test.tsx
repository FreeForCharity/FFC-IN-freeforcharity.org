import { render, screen } from '@testing-library/react'
import InternshipPage, {
  generateMetadata,
  generateStaticParams,
} from '../../src/app/internships/[slug]/page'
import internshipPages from '../../src/data/internship-pages.json'
import { VOLUNTEER_FORM_URL, ffcSmsHref } from '../../src/data/charity-terms'
import { axe } from '../utils/axe'

describe.each(internshipPages.pages)('/internships/$slug/', (page) => {
  const params = Promise.resolve({ slug: page.slug })

  it('renders the course, the form, its text button and links to the other courses', async () => {
    const { container } = render(await InternshipPage({ params }))
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(page.heading)
    expect(screen.getByText('Reduce Costs, Increase Impact')).toBeInTheDocument()

    const form = container.querySelector(`a[href="${VOLUNTEER_FORM_URL}"]`)
    expect(form).toHaveAttribute('data-ffc-conversion-id', page.trackingId)
    expect(screen.getAllByText('Penn State Intern').length).toBeGreaterThanOrEqual(2)

    const text = container.querySelector('a[href^="sms:"]')
    expect(text).toHaveAttribute('data-ffc-conversion-id', page.trackingId)
    expect(text).toHaveAttribute('href', ffcSmsHref(page.textMessage))

    expect(container.querySelectorAll('a[href*="/internships/"]')).toHaveLength(4)
    expect(screen.getByText(/Under the proposed course-intern pathway/)).toBeInTheDocument()
    expect(screen.getByText(/Repository access is approved separately/)).toBeInTheDocument()
    expect(screen.getByRole('link', { name: /See the ladder/ })).toHaveAttribute(
      'href',
      'https://ffcadmin.org/contributor-ladder/#internship-courses'
    )
    expect(await axe(container)).toHaveNoViolations()
  })

  it('has its own metadata and is exported', async () => {
    const metadata = await generateMetadata({ params })
    expect(metadata.openGraph?.title).toBe(page.title)
    expect(metadata.alternates?.canonical).toBe(`/internships/${page.slug}/`)
    expect(generateStaticParams()).toContainEqual({ slug: page.slug })
  })
})
