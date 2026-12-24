'use client'

import React, { useEffect, useState, useMemo, useRef } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { FiMenu, FiChevronDown } from 'react-icons/fi'
import { LiaSearchSolid } from 'react-icons/lia'
import { RxCross2 } from 'react-icons/rx'
import Image from 'next/image'
import { assetPath } from '@/lib/assetPath'
import { useScrolledPast } from '@/hooks/useScrolledPast'
import { SITE_OWNER_URL } from '@/data/charity-terms'

interface DropdownItem {
  label: string
  path: string
}

interface MenuItem {
  label: string
  path: string
  hasDropdown: boolean
  dropdownItems?: DropdownItem[]
}

const menuItems: MenuItem[] = [
  { label: 'Home', path: '/', hasDropdown: false },
  {
    label: 'Help for Charities',
    path: '/help-for-charities',
    hasDropdown: true,
    dropdownItems: [
      { label: 'Help for Charities', path: '/help-for-charities' },
      { label: 'Charity Websites We Have Built', path: '/featured-charities' },
      { label: 'Website Templates & the FFC Footer', path: '/website-templates' },
      { label: '501(c)(3) Application', path: '/501c3' },
      { label: 'Pre-501(c)(3) Application', path: '/pre501c3' },
      { label: 'GuideStar Profile Setup Guide', path: '/guidestar-guide' },
      {
        label: 'Tech Stack: How Your Free For Charity Website Is Built',
        path: '/techstack',
      },
      {
        label:
          'Charity Validation Guide – Ensuring Mutual Benefit Through Comprehensive Validation Processes',
        path: '/charity-validation-guide-ensuring-mutual-benefit-through-comprehensive-validation-processes',
      },
      {
        label: 'Core Competencies for Charity Founders',
        path: '/ffc-volunteer-proving-ground-core-competencies',
      },
    ],
  },
  {
    label: 'Volunteer',
    path: '/volunteer',
    hasDropdown: true,
    dropdownItems: [
      { label: 'Volunteer', path: '/volunteer' },
      {
        label: 'Free For Charity (FFC) Web Developer Training Guide',
        path: '/free-for-charity-ffc-web-developer-training-guide',
      },
    ],
  },
  {
    label: 'Donate',
    path: '/donate',
    hasDropdown: true,
    dropdownItems: [
      { label: 'Donate', path: '/donate' },
      {
        label: 'Free For Charity Endowment Fund',
        path: '/free-for-charity-endowment-fund',
      },
    ],
  },
  {
    label: 'About Us',
    path: '/about-us',
    hasDropdown: true,
    dropdownItems: [{ label: 'Contact Us', path: '/contact-us' }],
  },
  {
    label: 'Edit My Site',
    path: SITE_OWNER_URL,
    hasDropdown: false,
  },
  {
    label: 'Other',
    path: '#',
    hasDropdown: true,
    dropdownItems: [
      { label: 'Free For Charity Domains', path: '/domains' },
      {
        label: 'Free For Charity’s Tools for Success',
        path: '/free-for-charitys-tools-for-success',
      },
      {
        label: 'Free Charity Web Hosting',
        path: '/free-charity-web-hosting',
      },
    ],
  },
  {
    label: 'FFCAdmin',
    path: '/ffcadmin',
    hasDropdown: false,
  },
]

// The header shrinks once the page has scrolled this far.
const SHRINK_AFTER = 50

const Header: React.FC = () => {
  const { sentinelRef, scrolledPast: isScrolled } = useScrolledPast(SHRINK_AFTER)
  const [isSearchOpen, setIsSearchOpen] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  // A dropdown shows while a mouse pointer is over its item (hoveredDropdown)
  // or after its submenu button was pressed (activeDropdown). Hover only
  // counts for a real mouse: a touch tap also fires mouse-compatibility
  // events, which would otherwise open the menu on touch and let the same
  // tap's click close it again.
  const [activeDropdown, setActiveDropdown] = useState<number | null>(null)
  const [hoveredDropdown, setHoveredDropdown] = useState<number | null>(null)
  const pathname = usePathname()
  const submenuButtons = useRef<(HTMLButtonElement | null)[]>([])
  const menuItemRefs = useRef<(HTMLLIElement | null)[]>([])

  // A dropdown opened from its button closes when the visitor presses or taps
  // anywhere outside it. Focus-out alone is not enough: Safari on iPhone and
  // iPad does not focus a tapped button, so no blur ever fires there.
  useEffect(() => {
    if (activeDropdown === null) return
    const closeOnOutsidePress = (event: PointerEvent) => {
      const item = menuItemRefs.current[activeDropdown]
      if (item && event.target instanceof Node && item.contains(event.target)) return
      setActiveDropdown(null)
    }
    document.addEventListener('pointerdown', closeOnOutsidePress)
    return () => document.removeEventListener('pointerdown', closeOnOutsidePress)
  }, [activeDropdown])

  const memoizedMenuItems = useMemo(() => {
    return menuItems.map((item) => ({
      ...item,
      isActive: pathname === item.path || item.dropdownItems?.some((d) => d.path === pathname),
    }))
  }, [pathname])

  const handleSearchToggle = () => {
    setIsSearchOpen(!isSearchOpen)
    // The menu unmounts while search is open, so no pointerleave will clear it.
    setHoveredDropdown(null)
  }
  const handleLinkClick = () => {
    setIsMobileMenuOpen(false)
    setActiveDropdown(null) // also close dropdowns on any click
    setHoveredDropdown(null)
  }

  // Close a dropdown when keyboard focus leaves it (Tab past the last link, or
  // a click anywhere else on the page moves focus away).
  const closeOnFocusOut = (index: number) => (event: React.FocusEvent<HTMLLIElement>) => {
    if (event.currentTarget.contains(event.relatedTarget as Node | null)) return
    setActiveDropdown((open) => (open === index ? null : open))
  }

  // Escape closes the open dropdown and returns focus to its toggle button.
  const closeOnEscape = (index: number) => (event: React.KeyboardEvent<HTMLLIElement>) => {
    if (event.key !== 'Escape') return
    if (activeDropdown !== index && hoveredDropdown !== index) return
    setActiveDropdown(null)
    setHoveredDropdown(null)
    submenuButtons.current[index]?.focus()
  }

  return (
    <>
      {/* Scroll sentinel for the header shrink: it sits at the top of the
          page, outside the fixed header, and leaves the viewport once the page
          has scrolled SHRINK_AFTER pixels. */}
      <div
        ref={sentinelRef}
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-0 w-px"
        style={{ height: SHRINK_AFTER }}
      />
      <header
        id="header"
        className={`w-full bg-white shadow-sm fixed top-0 left-0 right-0 z-50 flex items-center transition-all duration-300 ${
          isScrolled ? 'h-[55px]' : 'h-[80px]'
        }`}
      >
        <div className="w-full">
          <div className="mx-auto max-w-[1080px]">
            <div className="flex items-center px-2 transition-all duration-300">
              {/* Logo */}
              <div
                className={`transition-all duration-300 ${isScrolled ? 'w-[110px]' : 'w-[150px]'}`}
              >
                <Link href="/" onClick={handleLinkClick} className="block">
                  <Image
                    src={assetPath('/Images/ffc-logo-banner.webp')}
                    alt="Free For Charity"
                    width={686}
                    height={234}
                    className={`w-auto object-contain transition-all duration-300 ${isScrolled ? 'h-7' : 'h-11'}`}
                  />
                </Link>
              </div>

              {/* Menu or Search */}
              {!isSearchOpen ? (
                <div className="flex items-center justify-end sm:pl-[50px] md:pl-[70px] w-full">
                  {/* Desktop Menu */}
                  <nav
                    aria-label="Primary navigation"
                    className="hidden lg:block transition-all duration-300"
                  >
                    <ul className="flex items-center space-x-[1px] font-navbar font-[600]">
                      {memoizedMenuItems.map((item, index) => {
                        const isOpen = activeDropdown === index || hoveredDropdown === index
                        const submenuId = `submenu-${index}`

                        return (
                          <li
                            key={index}
                            ref={(el) => {
                              menuItemRefs.current[index] = el
                            }}
                            className="relative py-6"
                            onPointerEnter={(event) => {
                              if (event.pointerType !== 'mouse') return
                              setHoveredDropdown(index)
                              // Only one dropdown at a time: hovering another item
                              // closes one opened from its button.
                              setActiveDropdown((open) => (open === index ? open : null))
                            }}
                            onPointerLeave={(event) => {
                              // Leaving only ends the hover. A dropdown opened from
                              // its button (or the keyboard) stays open until a
                              // second press, Escape, focus-out or a press outside.
                              if (event.pointerType !== 'mouse') return
                              setHoveredDropdown(null)
                            }}
                            onBlur={item.hasDropdown ? closeOnFocusOut(index) : undefined}
                            onKeyDown={item.hasDropdown ? closeOnEscape(index) : undefined}
                          >
                            <div className="flex items-center">
                              {item.path !== '#' && (
                                <Link
                                  href={item.path}
                                  onClick={handleLinkClick}
                                  {...(item.path.startsWith('http')
                                    ? { target: '_blank', rel: 'noopener noreferrer' }
                                    : {})}
                                  className={`flex items-center py-2 text-[14px] transition-colors duration-200 ${
                                    item.hasDropdown ? 'pl-3' : 'px-3'
                                  } ${
                                    item.isActive
                                      ? 'text-blue-600'
                                      : 'text-gray-600 hover:text-gray-500'
                                  }`}
                                >
                                  {item.label}
                                </Link>
                              )}
                              {item.hasDropdown && (
                                // Disclosure button so keyboard and touch users can
                                // open the submenu (Modern Web Guidance:
                                // ui-components/navbar). Hover still opens it too.
                                <button
                                  type="button"
                                  ref={(el) => {
                                    submenuButtons.current[index] = el
                                  }}
                                  aria-expanded={isOpen}
                                  aria-controls={submenuId}
                                  // "Other" has no page of its own, so its button
                                  // carries the visible label instead of a link.
                                  aria-label={
                                    item.path === '#' ? undefined : `${item.label} submenu`
                                  }
                                  // The first press keeps the dropdown open, the second
                                  // closes it, even while the mouse is still over it.
                                  onClick={() => {
                                    if (activeDropdown === index) {
                                      setActiveDropdown(null)
                                      setHoveredDropdown(null)
                                    } else {
                                      setActiveDropdown(index)
                                      // A resting mouse may hold another item's hover
                                      // dropdown open; only one shows at a time.
                                      setHoveredDropdown((h) => (h === index ? h : null))
                                    }
                                  }}
                                  className={`flex items-center rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0567B1] ${
                                    item.path === '#' ? 'pl-3' : 'pl-1'
                                  } pr-3 py-2 text-[14px] transition-colors duration-200 ${
                                    item.isActive
                                      ? 'text-blue-600'
                                      : 'text-gray-600 hover:text-gray-500'
                                  }`}
                                >
                                  {item.path === '#' && item.label}
                                  <FiChevronDown
                                    aria-hidden="true"
                                    className={`${item.path === '#' ? 'ml-1 ' : ''}mt-[3px] h-4 w-4 transition-transform duration-200 ${
                                      isOpen ? 'rotate-180' : ''
                                    }`}
                                  />
                                </button>
                              )}
                            </div>

                            {/* The submenu is always in the page HTML (so crawlers and
                                no-JS visitors can follow its links) and only shown
                                while open. */}
                            {item.hasDropdown && (
                              <div
                                id={submenuId}
                                hidden={!isOpen}
                                className={`absolute left-0 ${
                                  isScrolled ? 'top-[82%]' : 'top-[97%]'
                                } border-t-3 border-[#0567B1] px-3 shadow-[0_2px_5px_rgba(0,0,0,0.1)] bg-white min-w-[240px] z-50`}
                              >
                                <div className="px-1 py-[20px]">
                                  {item.dropdownItems?.map((dropItem, dropIndex) => {
                                    const isDropActive = pathname === dropItem.path
                                    return (
                                      <Link
                                        key={dropIndex}
                                        href={dropItem.path}
                                        onClick={handleLinkClick}
                                        className={`block px-6 py-2 text-[14px] transition-colors duration-200 leading-[28px] ${
                                          isDropActive
                                            ? 'text-blue-600 bg-[#F0F7FF]'
                                            : 'text-gray-700 hover:bg-[#F9F9F9] hover:text-gray-500'
                                        }`}
                                      >
                                        {dropItem.label}
                                      </Link>
                                    )
                                  })}
                                </div>
                              </div>
                            )}
                          </li>
                        )
                      })}
                    </ul>
                  </nav>

                  {/* Search Icon */}
                  <div className="hidden lg:flex items-center">
                    <button
                      onClick={handleSearchToggle}
                      className="p-2 text-gray-600 hover:text-blue-600 transition-colors"
                      aria-label="Search"
                    >
                      <LiaSearchSolid className="h-5 w-5 cursor-pointer" />
                    </button>
                  </div>

                  {/* Mobile Menu Button */}
                  <button
                    onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                    className="lg:hidden p-2 text-gray-600 hover:text-blue-600"
                    aria-label={isMobileMenuOpen ? 'Close menu' : 'Open menu'}
                    aria-expanded={isMobileMenuOpen}
                    aria-controls="mobile-menu"
                  >
                    {isMobileMenuOpen ? (
                      <RxCross2 className="h-6 w-6" />
                    ) : (
                      <FiMenu className="h-6 w-6" />
                    )}
                  </button>
                </div>
              ) : (
                // Search Input
                <div className="w-full max-w-[750px] ml-auto flex items-center justify-between transition-all duration-300">
                  <input
                    type="text"
                    placeholder="Search..."
                    className="w-full px-4 py-2 focus:outline-none"
                    autoFocus
                    aria-label="Search input"
                  />
                  <button
                    onClick={handleSearchToggle}
                    className="ml-2 p-2 text-gray-600"
                    aria-label="Close search"
                  >
                    <RxCross2 className="cursor-pointer h-5 w-5" />
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Mobile Menu: mounted only while open (so its links are not
          focusable when collapsed) and animated in with CSS, not framer-motion. */}
        {isMobileMenuOpen && (
          <div
            id="mobile-menu"
            className={`lg:hidden absolute left-0 w-full overflow-hidden z-40 animate-menuExpand ${
              isScrolled ? 'top-[53px]' : 'top-[77px]'
            }`}
          >
            <div
              className={`max-w-[700px] mx-auto px-6 p-[5%] bg-white border-t-[3px] border-[#0567B1] shadow-[0_2px_5px_rgba(0,0,0,0.1)] h-[80vh] overflow-auto`}
            >
              <ul className="space-y-2">
                {memoizedMenuItems.map((item, index) => {
                  return (
                    <li key={index}>
                      {item.path === '#' ? (
                        // "Other" has no page of its own: a plain heading for
                        // its links, not a link that goes nowhere.
                        <span className="block px-4 py-2 text-sm font-[600] text-gray-700">
                          {item.label}
                        </span>
                      ) : (
                        <Link
                          href={item.path}
                          onClick={handleLinkClick}
                          {...(item.path.startsWith('http')
                            ? { target: '_blank', rel: 'noopener noreferrer' }
                            : {})}
                          className={`block px-4 py-2 rounded-lg text-sm font-[600] ${
                            item.isActive
                              ? 'bg-blue-50 text-blue-600'
                              : 'text-gray-700 hover:bg-gray-100'
                          }`}
                        >
                          {item.label}
                        </Link>
                      )}
                      {item.hasDropdown && (
                        <ul className="ml-4 mt-1">
                          {item.dropdownItems?.map((dropItem, dropIndex) => {
                            const isDropActive = pathname === dropItem.path
                            return (
                              <li key={dropIndex}>
                                <Link
                                  href={dropItem.path}
                                  onClick={handleLinkClick}
                                  className={`block px-4 py-2 text-sm rounded-lg ${
                                    isDropActive
                                      ? 'bg-blue-50 text-blue-600'
                                      : 'text-gray-600 hover:text-blue-600 hover:bg-gray-50'
                                  }`}
                                >
                                  {dropItem.label}
                                </Link>
                              </li>
                            )
                          })}
                        </ul>
                      )}
                    </li>
                  )
                })}
              </ul>
            </div>
          </div>
        )}
      </header>
    </>
  )
}

export default Header
