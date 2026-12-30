import { test, expect } from '@playwright/test'

const title = 'Free For Charity.org AI Volunteer Office Hours'

test('volunteer office hours is discoverable and protects joining details', async ({ page }) => {
  for (const route of ['/volunteer/', '/volunteer-onboarding-guide/']) {
    await page.goto(route)
    if (route === '/volunteer-onboarding-guide/') {
      await expect(page.locator('main').getByText(/access require separate approval/)).toBeVisible()
    }
    await expect(page.locator('main').getByRole('link', { name: title })).toHaveAttribute(
      'href',
      /\/volunteer-office-hours\/$/
    )
  }

  await page.goto('/volunteer-office-hours/')
  const main = page.locator('main')
  await expect(main.getByRole('heading', { name: title })).toBeVisible()
  await expect(main.getByText('Wednesdays, 7:30–8:30 p.m. Eastern', { exact: false })).toBeVisible()
  await expect(main.locator('time[datetime="2026-12-30"]')).toHaveText('December 30, 2026')
  await expect(main.getByText(/Every Wednesday, starting/)).toBeVisible()
  await expect(
    main.getByRole('link', { name: /Text Free For Charity for meeting details/ })
  ).toHaveAttribute('href', /^sms:\+\d+/)
  await expect(
    main.locator('a[href*="teams.microsoft.com"], a[href*="dialin.teams.cloud.microsoft"]')
  ).toHaveCount(0)
  await expect(main.getByText(/participant consent/)).toBeVisible()
  await expect(
    main.getByRole('link', { name: 'Find a task on the live work board' })
  ).toHaveAttribute('href', 'https://ffcadmin.org/agentic-os/board/')
  await expect(main.getByRole('heading', { name: 'Before you join (optional)' })).toBeVisible()
  await expect(main.getByRole('link', { name: 'Developer environment setup' })).toHaveAttribute(
    'href',
    'https://ffcadmin.org/developer-environment-setup/'
  )
  await expect(main.getByRole('link', { name: 'Find your volunteer role' })).toHaveAttribute(
    'href',
    'https://ffcadmin.org/get-involved/'
  )
})
