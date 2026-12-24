import React from 'react'
import { render, screen } from '@testing-library/react'
import '@testing-library/jest-dom'
import Footer from '@/components/footer/index'
import { freeDomainCampaign, zeffyHostedUrl } from '@/data/donation-campaigns'

describe('Footer', () => {
  it('renders the Free Domains Zeffy donate button', () => {
    // Explicit check (no `!`): fail with a clear message and narrow the type.
    if (!freeDomainCampaign) throw new Error('free-domain campaign missing from the registry')
    render(<Footer />)
    const btn = screen.getByRole('link', { name: /Donate Free Domains/i })
    // Opens the free-domain campaign as a Zeffy pop-up; degrades to the hosted form.
    expect(btn).toHaveAttribute('zeffy-form-link', freeDomainCampaign.zeffyFormLink)
    expect(btn).toHaveAttribute('href', zeffyHostedUrl(freeDomainCampaign.zeffyFormLink))
    expect(btn.getAttribute('zeffy-form-link')).toContain('zeffy.com')
  })

  it('keeps the Donate quick link to /donate', () => {
    render(<Footer />)
    expect(screen.getByRole('link', { name: /^Donate$/i })).toHaveAttribute('href', '/donate')
  })

  it('credits the web host with a plain, followable link', () => {
    render(<Footer />)
    const credit = screen.getByRole('link', { name: 'Powered by InterServer' })
    expect(credit).toHaveAttribute('href', 'https://www.interserver.net/')
    expect(credit.getAttribute('rel') ?? '').not.toContain('nofollow')
  })

  it('contains no PayPal links', () => {
    const { container } = render(<Footer />)
    expect(container.querySelector('a[href*="paypal.com"]')).toBeNull()
  })

  it('names each map link by its visible address text (WCAG 2.5.3 label in name)', () => {
    const { container } = render(<Footer />)
    const mapLinks = Array.from(container.querySelectorAll('a[href*="google.com/maps"]'))
    expect(mapLinks).toHaveLength(2)
    for (const link of mapLinks) {
      // An aria-label would replace the visible text as the accessible name.
      expect(link).not.toHaveAttribute('aria-label')
    }
    expect(
      screen.getByRole('link', { name: /Main Address.*4030 Wake Forrest Road/i })
    ).toBeInTheDocument()
    expect(
      screen.getByRole('link', { name: /PA Office Address.*301 Science Park Road/i })
    ).toBeInTheDocument()
  })
})
