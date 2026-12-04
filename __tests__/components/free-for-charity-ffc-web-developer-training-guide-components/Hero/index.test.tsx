import React from 'react'
import { render, screen, within } from '@testing-library/react'
import Hero from '@/components/free-for-charity-ffc-web-developer-training-guide-components/Hero'

describe('Hero Component - FFC Web Developer Training Guide', () => {
  it('renders the main heading', () => {
    render(<Hero />)
    expect(
      screen.getByRole('heading', {
        name: /Free For Charity \(FFC\) Web Developer Training Guide/i,
      })
    ).toBeInTheDocument()
  })

  it('renders the Table of Contents', () => {
    render(<Hero />)
    expect(screen.getByRole('heading', { name: /Table of Contents/i })).toBeInTheDocument()
  })

  it('links every Table of Contents entry to a section that exists on the page', () => {
    const { container } = render(<Hero />)
    const toc = screen.getByRole('heading', { name: /Table of Contents/i }).parentElement!
    const links = within(toc).getAllByRole('link')
    expect(links.length).toBeGreaterThanOrEqual(10)
    for (const link of links) {
      const href = link.getAttribute('href')!
      expect(href.startsWith('#')).toBe(true)
      expect(container.querySelector(href)).not.toBeNull()
    }
    expect(within(toc).getByRole('link', { name: /FFC Hub by WHMCS/i })).toBeInTheDocument()
    expect(within(toc).getByRole('link', { name: /DIVI WordPress Theme/i })).toBeInTheDocument()
    expect(within(toc).getByRole('link', { name: /Final Notes/i })).toBeInTheDocument()
  })

  it('renders the main content sections', () => {
    render(<Hero />)

    expect(
      screen.getByText(/WHMCS powers the FFC Hub, which handles domain name orders/i)
    ).toBeInTheDocument()
    expect(
      screen.getByText(/Cloudflare manages the DNS settings for charity domains/i)
    ).toBeInTheDocument()
    expect(
      screen.getByText(/Microsoft 365 provides the email hosting solution for charity accounts/i)
    ).toBeInTheDocument()
    expect(
      screen.getByText(/InterServer provides the hosting platform for charity websites/i)
    ).toBeInTheDocument()
    expect(
      screen.getByText(/DIVI is used to create visually appealing, responsive/i)
    ).toBeInTheDocument()
  })
})
