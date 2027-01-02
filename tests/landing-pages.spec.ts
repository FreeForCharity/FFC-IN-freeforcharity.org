import { test, expect } from '@playwright/test'
import internshipPages from '../src/data/internship-pages.json'
import rolePages from '../src/data/volunteer-role-pages.json'

/**
 * Recruiting posts send people here on phones, and the cookie banner is open on
 * a first visit. The main sign-up button must stay visible above it.
 */
test.use({ viewport: { width: 390, height: 844 } })

const paths = [
  ...rolePages.pages.map(({ slug }) => `/volunteer/${slug}/`),
  ...internshipPages.pages.map(({ slug }) => `/internships/${slug}/`),
]

for (const path of paths) {
  test(`${path} shows the volunteer form button above the cookie banner on a phone`, async ({
    page,
  }) => {
    await page.goto(path)

    const banner = page.getByRole('region', { name: 'Cookie consent notice' })
    await expect(banner).toBeVisible()
    const button = page.locator('a[href*="/ticketing/volunteer-with-free-for-charity"]').first()

    const bannerBox = await banner.boundingBox()
    const buttonBox = await button.boundingBox()
    expect(buttonBox!.y + buttonBox!.height).toBeLessThan(bannerBox!.y)
  })
}
