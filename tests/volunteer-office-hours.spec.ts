import { test, expect } from '@playwright/test'

test('volunteer office hours is discoverable and protects joining details', async ({ page }) => {
  for (const route of ['/volunteer/', '/volunteer-onboarding-guide/']) {
    await page.goto(route)
    await expect(page.locator('main a[href$="/volunteer-office-hours/"]')).toBeVisible()
  }

  await page.goto('/volunteer-office-hours/')
  const main = page.locator('main')
  await expect(main.getByRole('heading', { name: 'FFC AI Volunteer Office Hours' })).toBeVisible()
  await expect(main.getByText('Wednesdays, 7:30–8:30 p.m. Eastern', { exact: false })).toBeVisible()
  await expect(main.locator('time[datetime="2026-12-30"]')).toHaveText('December 30, 2026')
  await expect(main.getByText(/Every Wednesday, starting/)).toBeVisible()
  await expect(main.getByRole('link', { name: /Text FFC for meeting details/ })).toHaveAttribute(
    'href',
    /^sms:\+\d+/
  )
  await expect(
    main.locator('a[href*="teams.microsoft.com"], a[href*="dialin.teams.cloud.microsoft"]')
  ).toHaveCount(0)
  await expect(main.getByText(/participant consent/)).toBeVisible()
})
