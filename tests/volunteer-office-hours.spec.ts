import { test, expect } from '@playwright/test'

const title = 'Free For Charity.org AI Volunteer Office Hours'

test('volunteer office hours is discoverable and protects joining details', async ({ page }) => {
  for (const route of ['/volunteer/', '/volunteer-onboarding-guide/']) {
    await page.goto(route)
    if (route === '/volunteer-onboarding-guide/') {
      await expect(
        page.locator('main').getByText(/change a site: that needs separate approval/)
      ).toBeVisible()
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
  await expect(main.getByRole('link', { name: 'Join on Microsoft Teams' })).toHaveAttribute(
    'href',
    'https://teams.microsoft.com/meet/2605411840326313?p=GPc1Je3rbxjd6Mh460'
  )
  await expect(main.getByRole('link', { name: 'RSVP on Facebook' })).toHaveAttribute(
    'href',
    'https://www.facebook.com/events/1525150543046908/'
  )
  await expect(main.getByRole('link', { name: /Text Free For Charity:/ })).toHaveAttribute(
    'href',
    /^sms:\+\d+/
  )
  await expect(main.getByRole('link', { name: /Text Free For Charity:/ })).toHaveAttribute(
    'data-ffc-conversion-id',
    'office-hours'
  )
  await expect(main.getByRole('link', { name: /Text Free For Charity:/ })).toHaveAttribute(
    'data-ffc-conversion-label',
    'Office Hours text for access/questions'
  )
  await expect(main.locator('a[href*="dialin.teams.cloud.microsoft"]')).toHaveCount(0)
  await expect(main.getByText(/participant consent/)).toBeVisible()
  await expect(main.getByRole('heading', { name: 'Before you join (optional)' })).toBeVisible()
  const resources = [
    [
      'Find a first task on our practice site',
      'https://github.com/FreeForCharity/FFC-EX-makeacalendarinvite.org/issues?q=is%3Aissue+is%3Aopen+label%3A%22good+first+issue%22',
    ],
    ['Contribution guidance', '/contribute/'],
    ['First-two-weeks onboarding guide', '/volunteer-onboarding-guide/'],
    ['Developer environment setup', 'https://ffcadmin.org/developer-environment-setup/'],
    ['Find your volunteer role', 'https://ffcadmin.org/get-involved/'],
    ['Explore training tracks', 'https://ffcadmin.org/training/'],
    ['See the contributor ladder', 'https://ffcadmin.org/contributor-ladder/'],
    [
      'Review website templates and footer standards',
      'https://ffcadmin.org/guides/website-templates-and-footer-standard/',
    ],
  ]
  for (const [name, href] of resources) {
    await expect(main.getByRole('link', { name })).toBeVisible()
    await expect(main.getByRole('link', { name })).toHaveAttribute('href', href)
  }
  await expect(
    main.getByText('Bring your issue link if you found a task.', { exact: false })
  ).toBeVisible()
})

test('event landing page keeps RSVP and the agenda usable on phones and desktop', async ({
  page,
}) => {
  for (const width of [375, 1280]) {
    await page.setViewportSize({ width, height: 900 })
    await page.goto('/volunteer-office-hours/')
    const main = page.locator('main')
    await expect(main.getByRole('heading', { name: title })).toBeVisible()
    const schedule = main.getByRole('region', { name: 'Weekly online office hours' })
    await expect(schedule).toBeVisible()
    await expect(schedule.getByRole('link', { name: 'Join on Microsoft Teams' })).toBeVisible()
    await expect(schedule.getByRole('link', { name: 'RSVP on Facebook' })).toBeVisible()
    await expect(
      main.getByRole('heading', { name: 'An hour designed for practical work' })
    ).toBeVisible()
    await expect(main.getByRole('heading', { name: 'Before you join (optional)' })).toBeVisible()
    const pageFits = await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)
    expect(pageFits).toBe(true)
  }
})
