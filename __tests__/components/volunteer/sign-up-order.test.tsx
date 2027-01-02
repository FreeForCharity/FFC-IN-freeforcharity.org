import React from 'react'
import { render } from '@testing-library/react'
import '@testing-library/jest-dom'
import { volunteerRolePages } from '@/data/volunteer-role-pages'
import internshipPages from '@/data/internship-pages.json'
import { VOLUNTEER_FORM_URL } from '@/data/charity-terms'
import VolunteerOptions from '@/components/volunteer/Free-For-Charity/index'

// Sign-up order: FFC's volunteer form is the primary action everywhere, with an Idealist
// application as the secondary choice right after it.
describe('Volunteer sign-up actions', () => {
  it('offers Idealist after every link to the volunteer form', () => {
    const { container } = render(<VolunteerOptions />)
    const links = Array.from(container.querySelectorAll('a'))
    const form = links.filter((a) => a.getAttribute('href') === VOLUNTEER_FORM_URL)
    const idealist = links.filter((a) => new URL(a.href).hostname === 'www.idealist.org')
    expect(form.length).toBeGreaterThan(0)
    expect(idealist.length).toBe(form.length)
    for (const link of idealist) {
      const before = links.indexOf(link) - 1
      // The Idealist link always follows a link to the form.
      expect(links.slice(0, before + 1).some((a) => form.includes(a))).toBe(true)
      expect(link).toHaveAttribute('target', '_blank')
    }
  })

  it('offers a text for questions, never counted as a sign-up', () => {
    const { container } = render(<VolunteerOptions />)
    const texts = Array.from(container.querySelectorAll('a[href^="sms:"]'))
    expect(texts.length).toBeGreaterThan(0)
    for (const text of texts) expect(text).toHaveAttribute('data-ffc-conversion', 'none')
  })

  it('keeps the specific web developer and recruiter postings', () => {
    const { container } = render(<VolunteerOptions />)
    const hrefs = Array.from(container.querySelectorAll('a')).map((a) => a.getAttribute('href'))
    expect(hrefs.some((h) => h?.includes('charity-web-developer-state-college'))).toBe(true)
    expect(hrefs.some((h) => h?.includes('volunteer-recruiter-and-onboarding-manager'))).toBe(true)
  })

  it('links to the landing page of every volunteer role', () => {
    const { container } = render(<VolunteerOptions />)
    const hrefs = Array.from(container.querySelectorAll('a')).map((a) => a.getAttribute('href'))
    for (const { slug } of volunteerRolePages) {
      expect(hrefs.some((h) => h?.replace(/\/$/, '') === `/volunteer/${slug}`)).toBe(true)
    }
  })

  it('links to every Penn State internship page', () => {
    const { container } = render(<VolunteerOptions />)
    const hrefs = Array.from(container.querySelectorAll('a')).map((a) => a.getAttribute('href'))
    for (const { slug } of internshipPages.pages) {
      expect(hrefs.some((h) => h?.replace(/\/$/, '') === `/internships/${slug}`)).toBe(true)
    }
  })
})
