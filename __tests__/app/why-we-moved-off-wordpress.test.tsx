import React from 'react'
import { render, screen } from '@testing-library/react'
import { axe } from '../utils/axe'
import WhyWeMovedOffWordPress from '@/app/why-we-moved-off-wordpress/page'

describe('Why We Moved Off WordPress page', () => {
  it('covers what happened, the reasons, the limits, and what the charity keeps', () => {
    render(<WhyWeMovedOffWordPress />)
    for (const name of [
      'What we did to protect the WordPress websites',
      'What went wrong before',
      'The website then and now',
      'What your website can do now',
      'Why GitHub Pages',
      'Why we manage your domain settings',
      /can.t do by itself/,
      'What stays yours',
      'What we ask of you',
      'Not everything has moved yet',
    ]) {
      expect(screen.getByRole('heading', { level: 2, name })).toBeInTheDocument()
    }
  })

  it('links to the domain, email, contact and application pages', () => {
    const { container } = render(<WhyWeMovedOffWordPress />)
    const hrefs = Array.from(container.querySelectorAll('a')).map(
      (a) => a.getAttribute('href') ?? ''
    )
    for (const path of [
      '/domains',
      '/m365-email-guide',
      '/contact-us',
      '/help-for-charities',
      '/website-service-map',
    ]) {
      expect(hrefs.some((h) => h.startsWith(path))).toBe(true)
    }
  })

  it('has no axe violations', async () => {
    const { container } = render(<WhyWeMovedOffWordPress />)
    expect(await axe(container)).toHaveNoViolations()
  }, 30000)
})
