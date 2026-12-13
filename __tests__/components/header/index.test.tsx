import React from 'react'
import { render, screen, fireEvent, act } from '@testing-library/react'
import '@testing-library/jest-dom'
import Header from '@/components/header'

// Mock usePathname from next/navigation
jest.mock('next/navigation', () => ({
  usePathname: jest.fn(() => '/'),
}))

describe('Header Component', () => {
  beforeEach(() => {
    // Reset window.scrollY before each test
    Object.defineProperty(window, 'scrollY', {
      value: 0,
      configurable: true,
    })
  })

  it('renders the header with the logo', () => {
    render(<Header />)
    const logoImg = screen.getByAltText('Free For Charity')
    expect(logoImg).toBeInTheDocument()

    // Desktop navigation links are present
    expect(screen.getByRole('link', { name: 'Home' })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Help for Charities' })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'About Us' })).toBeInTheDocument()
  })

  it('links Edit My Site to the FFC Admin site-owner hub', () => {
    render(<Header />)
    expect(screen.getByRole('link', { name: 'Edit My Site' })).toHaveAttribute(
      'href',
      'https://ffcadmin.org/site-owner/'
    )
  })

  it('keeps closed submenu links in the HTML but hidden', () => {
    const { container } = render(<Header />)
    const submenu = container.querySelector('#submenu-1')
    expect(submenu).toHaveAttribute('hidden')
    expect(submenu?.querySelector('a[href="/501c3"]')).toBeTruthy()
  })

  it('toggles mobile menu on button click', () => {
    render(<Header />)

    // Initially, mobile menu should not be visible (only hamburger menu is present)
    const openMenuButton = screen.getByLabelText('Open menu')
    expect(openMenuButton).toBeInTheDocument()

    // Click the open menu button
    fireEvent.click(openMenuButton)

    // The close menu button should now be present
    const closeMenuButton = screen.getByLabelText('Close menu')
    expect(closeMenuButton).toBeInTheDocument()

    // Click close menu button
    fireEvent.click(closeMenuButton)

    // The open menu button should be present again
    expect(screen.getByLabelText('Open menu')).toBeInTheDocument()
  })

  it('toggles search input on search icon click', () => {
    render(<Header />)

    // Search input should not be in the document initially
    expect(screen.queryByPlaceholderText('Search...')).not.toBeInTheDocument()

    // Find search toggle button
    const searchButton = screen.getByLabelText('Search')
    expect(searchButton).toBeInTheDocument()

    // Click search button
    fireEvent.click(searchButton)

    // Search input should now be visible
    expect(screen.getByPlaceholderText('Search...')).toBeInTheDocument()

    // Close search button
    const closeSearchButton = screen.getByLabelText('Close search')
    fireEvent.click(closeSearchButton)

    // Search input should disappear
    expect(screen.queryByPlaceholderText('Search...')).not.toBeInTheDocument()
  })

  it('shrinks the header once the top-of-page sentinel leaves the viewport', () => {
    // The header uses an IntersectionObserver on a sentinel, not a scroll
    // listener. Capture the callback of the observer that watches the sentinel
    // (next/link creates observers of its own for prefetching).
    let sentinelCallback: IntersectionObserverCallback | undefined
    const original = global.IntersectionObserver
    global.IntersectionObserver = class {
      constructor(private callback: IntersectionObserverCallback) {}
      observe(target: Element) {
        if (target.nextElementSibling?.id === 'header') sentinelCallback = this.callback
      }
      unobserve() {}
      disconnect() {}
      takeRecords() {
        return []
      }
    } as unknown as typeof IntersectionObserver

    try {
      render(<Header />)
      const headerElement = screen.getByRole('banner')
      expect(headerElement).toHaveClass('h-[80px]')
      expect(sentinelCallback).toBeDefined()
      const report = (isIntersecting: boolean) =>
        act(() =>
          sentinelCallback!(
            [{ isIntersecting } as IntersectionObserverEntry],
            {} as IntersectionObserver
          )
        )

      report(false)
      expect(headerElement).toHaveClass('h-[55px]')
      expect(headerElement).not.toHaveClass('h-[80px]')

      report(true)
      expect(headerElement).toHaveClass('h-[80px]')
    } finally {
      global.IntersectionObserver = original
    }
  })
})
