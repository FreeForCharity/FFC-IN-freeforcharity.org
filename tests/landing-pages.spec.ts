import { test, expect } from '@playwright/test'
import rolePages from '../src/data/volunteer-role-pages.json'

/**
 * Recruiting posts send people here on phones, and the cookie banner is open on
 * a first visit. The main sign-up button must stay visible above it.
 */
test.use({ viewport: { width: 390, height: 844 } })

for (const { slug } of rolePages.pages) {
  test(`/volunteer/${slug}/ shows Text FFC above the cookie banner on a phone`, async ({
    page,
  }) => {
    await page.goto(`/volunteer/${slug}/`)

    const banner = page.getByRole('region', { name: 'Cookie consent notice' })
    await expect(banner).toBeVisible()
    const button = page.locator('a[href^="sms:"]').first()

    const bannerBox = await banner.boundingBox()
    const buttonBox = await button.boundingBox()
    expect(buttonBox!.y + buttonBox!.height).toBeLessThan(bannerBox!.y)
  })
}
