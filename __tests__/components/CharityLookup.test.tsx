import { fireEvent, render, screen } from '@testing-library/react'
import CharityLookup from '@/components/featured-charities/CharityLookup'
import CharityTestimonial from '@/components/featured-charities/CharityTestimonial'

const charity = (name: string, categories: string[]) => ({
  slug: name.toLowerCase(),
  name,
  path: `/featured-charities/${name.toLowerCase()}/`,
  website: `https://${name.toLowerCase()}.example/`,
  location: 'Somewhere',
  cause: 'Cause',
  summary: 'Summary',
  categories,
  builtByUs: true,
  screenshot: { src: '/Images/x.webp', page: 'home page' },
})
const charities = [charity('Cats', ['animals']), charity('Church', ['faith'])]
const categories = [
  { id: 'animals', label: 'Animals' },
  { id: 'faith', label: 'Faith' },
]
const names = () => screen.getAllByRole('heading', { level: 2 }).map((h) => h.textContent)

describe('CharityLookup', () => {
  beforeEach(() => window.history.replaceState(null, '', '/featured-charities/'))

  it('filters by category and keeps the choice in the address', () => {
    render(<CharityLookup charities={charities} categories={categories} />)
    expect(names()).toEqual(['Cats', 'Church'])

    fireEvent.click(screen.getByRole('button', { name: 'Faith' }))
    expect(names()).toEqual(['Church'])
    expect(screen.getByRole('status')).toHaveTextContent('Showing 1 of 2 charities')
    expect(screen.getByRole('button', { name: 'Faith' })).toHaveAttribute('aria-pressed', 'true')
    expect(window.location.search).toBe('?category=faith')

    fireEvent.click(screen.getByRole('button', { name: 'All' }))
    expect(names()).toEqual(['Cats', 'Church'])
    expect(window.location.search).toBe('')
  })

  it('opens on the category in a shared link, and ignores an unknown one', () => {
    window.history.replaceState(null, '', '/featured-charities/?category=animals')
    const { unmount } = render(<CharityLookup charities={charities} categories={categories} />)
    expect(names()).toEqual(['Cats'])
    unmount()

    window.history.replaceState(null, '', '/featured-charities/?category=nope')
    render(<CharityLookup charities={charities} categories={categories} />)
    expect(names()).toEqual(['Cats', 'Church'])
  })
})

describe('CharityTestimonial', () => {
  it('shows the words, who said them and how to reach the charity', () => {
    render(
      <CharityTestimonial
        testimonial={{
          quote: 'Test quote',
          name: 'Test Name',
          role: 'Test role',
          contactLabel: 'Contact page',
          contactUrl: 'https://example.org/contact/',
          approvedOn: '2027-01-01',
        }}
      />
    )
    expect(screen.getByText(/Test quote/)).toBeInTheDocument()
    expect(screen.getByText('Test Name')).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Contact page' })).toHaveAttribute(
      'href',
      'https://example.org/contact/'
    )
  })
})
