'use client'

import React from 'react'
import Link from 'next/link'
import { Mail, Phone, MapPin, ArrowRight } from 'lucide-react'
import { hubUrl } from '@/lib/config'
import ZeffyPopupButton from '@/components/ui/ZeffyPopupButton'
import { freeDomainCampaign } from '@/data/donation-campaigns'
import { SITE_OWNER_URL } from '@/data/charity-terms'

import { FaFacebookF, FaLinkedinIn, FaGithub } from 'react-icons/fa'
import { FaXTwitter } from 'react-icons/fa6'

const Footer: React.FC = () => {
  const currentYear = React.useMemo(() => new Date().getFullYear(), [])
  const socialLinks = [
    { icon: FaFacebookF, href: 'https://www.facebook.com/freeforcharity', label: 'Facebook' },
    { icon: FaXTwitter, href: 'https://x.com/freeforcharity1', label: 'X (Twitter)' },
    {
      icon: FaLinkedinIn,
      href: 'https://www.linkedin.com/company/freeforcharity/',
      label: 'LinkedIn',
    },
    {
      icon: FaGithub,
      href: 'https://github.com/FreeForCharity/FFC-IN-freeforcharity.org',
      label: 'GitHub',
    },
  ]
  return (
    <footer className="bg-black text-white">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 py-12 px-4 md:px-6 lg:px-8">
        {/* Column 1: Endorsements */}
        <div className="space-y-6 px-4 sm:px-0">
          <h2 className="text-[28px] text-white">Endorsements</h2>

          <div className="space-y-4">
            {/* Candid's official seal embed: served from their widget host keyed to the
                profile, so the seal year/level updates automatically on each publish. */}
            <a
              aria-label="Free For Charity Candid Seal of Transparency"
              href="https://app.candid.org/profile/9326392/free-for-charity-46-2471893/?pkId=7232730a-03b5-467f-a82c-443dcd2122ed"
              target="_blank"
              rel="noopener noreferrer"
            >
              {/* eslint-disable-next-line @next/next/no-img-element -- external dynamic Candid badge; not a local optimizable asset */}
              <img
                src="https://widgets.guidestar.org/prod/v1/pdp/transparency-seal/9326392/svg"
                alt="Candid Seal of Transparency"
                width={108}
                height={108}
              />
            </a>
            <Link
              href="https://app.candid.org/profile/9326392/free-for-charity/?pkId=7232730a-03b5-467f-a82c-443dcd2122ed&isActive=true"
              target="_blank"
              rel="noopener noreferrer"
              className="group relative my-4 flex w-full max-w-[230px] items-center justify-between
                border-2 border-[#5BA3D9] bg-black px-5 py-2.5 text-[#5BA3D9]
                transition-all duration-300 hover:border-transparent"
              data-font="aria-font"
            >
              <span className="text-[17px] font-medium leading-tight sm:text-[18px] md:text-[20px] transition-transform duration-300 group-hover:-translate-x-1">
                Direct Candid Profile Link
              </span>

              <ArrowRight
                className="h-8 w-8 translate-x-2 opacity-0 text-[#5BA3D9] transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100"
                strokeWidth={2}
              />
            </Link>

            <p>
              <span className="font-[500] text-[22px]">Free For Charity EIN: 46-2471893</span>
            </p>

            <p>
              <Link
                href="/charity-profiles/"
                className="text-[#5BA3D9] underline text-[18px]"
                data-font="lato-font"
              >
                Our charity profiles on other sites
              </Link>
            </p>
          </div>
        </div>

        {/* Column 2: Quick Links */}
        <div className="space-y-6 px-4 sm:px-0">
          <h2 className="text-[28px] text-white">Quick Links</h2>

          <ul className="space-y-2 text-sm" data-font="lato-font">
            {[
              { name: 'Home', href: '/' },
              { name: 'About Us', href: '/about-us' },
              { name: 'Donate', href: '/donate' },
              { name: 'Volunteer', href: '/volunteer' },
              { name: 'Help For Charities', href: '/help-for-charities' },
              {
                name: 'Pre-501c3 Onboarding',
                href: '/pre501c3',
              },
              {
                name: '501c3 Onboarding',
                href: '/501c3',
              },
              {
                name: 'Supported Charity Login',
                href: hubUrl(),
              },
              { name: 'Edit My Site', href: SITE_OWNER_URL },
              { name: 'Service Status', href: '/status' },
              { name: 'Workforce Development', href: '/workforce-development' },
              {
                name: 'Charity Technology Directory',
                href: '/charity-and-nonprofit-technology-directory',
              },
              {
                name: 'Service & Consultant Directory',
                href: '/charity-and-nonprofit-service-and-consultant-directory',
              },
            ].map((link) => {
              const isExternal = link.href.startsWith('http')
              return (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    {...(isExternal ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                    className="hover:text-[#b35000] hover:tracking-widest transition-all text-[16px] font-[500]"
                  >
                    {link.name}
                  </Link>
                </li>
              )
            })}
          </ul>

          {/* Fail-safe (mirrors /donate): only render when the campaign's Zeffy
              link is verified, so the footer never ships a broken donate entry
              point. Opens a Zeffy modal (embed script is global, in layout.tsx);
              degrades to the hosted form in a new tab without JS. */}
          {freeDomainCampaign?.confirmed ? (
            <div className="space-y-2 pt-2">
              <h3 className="text-[22px] text-white" data-font="lato-font">
                Fund Free Domains for Charities
              </h3>
              <p className="text-[15px] font-[500] text-gray-300" data-font="lato-font">
                Give a nonprofit a free .org domain &amp; DNS. 100% of your gift reaches the mission
                (Zeffy charges 0% fees).
              </p>
              <ZeffyPopupButton
                formLink={freeDomainCampaign.zeffyFormLink}
                label="Donate Free Domains"
                variant="primary"
                className="w-full max-w-[260px]"
              />
            </div>
          ) : null}

          <div className="space-y-3">
            <h3 className="text-[28px] text-white">Free For Charity Policy</h3>
            <ul className="space-y-1 text-sm" data-font="lato-font">
              {[
                {
                  name: 'Donation Policy',
                  href: '/donation-policy',
                },
                {
                  name: 'Free For Charity Donation Policy',
                  href: '/free-for-charity-donation-policy',
                },
                {
                  name: 'Free For Charity Privacy Policy',
                  href: '/privacy-policy',
                },
                {
                  name: 'Free For Charity Cookie Policy',
                  href: '/cookie-policy',
                },
                {
                  name: 'Free For Charity Terms of Service',
                  href: '/terms-of-service',
                },
                {
                  name: 'Text Messaging Terms and Privacy',
                  href: '/text-messaging-terms',
                },
                {
                  name: 'Free For Charity Vulnerability Disclosure Policy',
                  href: '/vulnerability-disclosure-policy',
                },
                {
                  name: 'Free For Charity Security Acknowledgement',
                  href: '/security-acknowledgements',
                },
                {
                  name: 'Free For Charity Accessibility Statement',
                  href: '/accessibility-statement',
                },
                {
                  name: 'Publicity & Story Consent Policy',
                  href: '/publicity-consent-policy',
                },
              ].map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="hover:text-[#b35000] hover:tracking-widest transition-all text-[16px] font-[500]"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
              <li>
                {/* Persistent consent re-entry point (withdrawing consent must
                    stay as easy as giving it): reopens the preferences modal
                    the cookie-consent banner registers on window. This is the
                    "cookie settings link in our footer" the privacy policy
                    describes. */}
                <button
                  type="button"
                  onClick={() => window.openCookiePreferences?.()}
                  className="hover:text-[#b35000] hover:tracking-widest transition-all text-[16px] font-[500]"
                >
                  Cookie Preferences
                </button>
              </li>
            </ul>
          </div>
        </div>

        {/* Column 3: Contact Us */}
        <div className="space-y-6 px-4 sm:px-0">
          <h2 className="text-[28px] text-white">Contact Us</h2>

          <div className="space-y-4 text-sm">
            <div className="flex items-start gap-3">
              <Mail className="w-10 h-10 text-orange-500 flex-shrink-0 mt-0.5" />
              <div>
                <p className="font-[500] text-[22px]">E-mail</p>
                <a
                  href="mailto:clarkemoyer@freeforcharity.org"
                  className="font-[500] text-[15px] hover:text-cyan-400 transition-colors break-all"
                  data-font="aria-font"
                >
                  clarkemoyer@freeforcharity.org
                </a>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Phone className="w-10 h-10 text-orange-500 flex-shrink-0 mt-0.5" />
              <div>
                <p className="font-[500] text-[22px]">Call Us Today</p>
                <a
                  href="tel:+18146998028"
                  className="font-[500] text-[16px] hover:text-cyan-400 transition-colors"
                  data-font="aria-font"
                >
                  (814) 699-8028
                </a>
                <p className="text-[14px]" data-font="aria-font">
                  State College office, calls only
                </p>
                <a
                  href="tel:+15202228104"
                  className="mt-2 inline-block font-[500] text-[16px] hover:text-cyan-400 transition-colors"
                  data-font="aria-font"
                >
                  (520) 222-8104
                </a>
                <p className="text-[14px]" data-font="aria-font">
                  Clarke Moyer, direct
                </p>
              </div>
            </div>

            <a
              href="https://www.google.com/maps/search/?api=1&query=4030+Wake+Forest+Road+Suite+349+Raleigh+NC+27609"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-start gap-3 hover:opacity-80 transition-opacity"
            >
              <MapPin className="w-10 h-10 text-orange-500 flex-shrink-0 mt-0.5" />
              <div>
                <p className="font-[500] text-[22px]">Main Address</p>
                <p className="font-[500] text-[16px]" data-font="aria-font">
                  4030 Wake Forest Road
                  <br />
                  Suite 349 Raleigh North
                  <br />
                  Carolina 27609
                </p>
                <span className="sr-only">(opens in Google Maps)</span>
              </div>
            </a>

            <a
              href="https://www.google.com/maps/place/Free+For+Charity/@40.7768455,-77.8963305,17z/data=!3m1!4b1!4m6!3m5!1s0x89cea944b44a2e01:0x6fc2d6bf09e00a0f!8m2!3d40.7768415!4d-77.8937556!16s%2Fg%2F11vzvbl2d7?entry=ttu&g_ep=EgoyMDI1MTEyMy4xIKXMDSoASAFQAw%3D%3D"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-start gap-3 hover:opacity-80 transition-opacity"
            >
              <MapPin className="w-10 h-10 text-orange-500 flex-shrink-0 mt-0.5" />
              <div>
                <p className="font-[500] text-[22px]">PA Office Address</p>
                <p className="font-[500] text-[16px]" data-font="aria-font">
                  301 Science Park Road Suite
                  <br />
                  119 State College PA 16803
                </p>
                <span className="sr-only">(opens in Google Maps)</span>
              </div>
            </a>

            <div className="flex gap-3 pt-4">
              {socialLinks.map(({ icon: Icon, href, label }, index) => (
                <a
                  key={index}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="bg-orange-500 p-2 rounded-full hover:bg-orange-600 transition-colors"
                >
                  <Icon className="w-6 h-6 text-white" />
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div
        className="mt-12 py-6 px-4 border-t border-gray-800 text-center text-[18px] font-[500] w-full"
        data-font="aria-font"
      >
        <p>
          © {currentYear} All Rights Are Reserved by Free For Charity a US 501c3 Non Profit | A
          project of{' '}
          <Link
            href="/"
            className="underline text-[#5BA3D9] hover:text-[#5BA3D9] transition-colors"
          >
            https://freeforcharity.org
          </Link>
        </p>
        <p className="mt-3">
          <a
            href="https://www.interserver.net/"
            target="_blank"
            rel="noopener noreferrer"
            className="underline text-[#5BA3D9] hover:text-[#5BA3D9] transition-colors"
          >
            Powered by InterServer
          </a>
        </p>
      </div>
    </footer>
  )
}

export default Footer
