import { test, expect } from '@playwright/test'

/**
 * Long-form pages put their text in a `prose` block. Tailwind's reset takes
 * away paragraph spacing, list bullets and link styling, and for a while
 * nothing put them back: paragraphs ran together, lists looked like loose
 * lines, and links looked like plain text. The rules in globals.css restore
 * them.
 */
const PAGES = ['/how-we-count/', '/irs-990n-filing-guide/', '/zeffy-donations-guide/']

for (const path of PAGES) {
  test(`text on ${path} has spacing, bullets and visible links`, async ({ page }) => {
    await page.goto(path, { waitUntil: 'domcontentloaded' })

    const paragraph = page.locator('.prose p:not([class])').first()
    const spacing = await paragraph.evaluate((el) => parseFloat(getComputedStyle(el).marginBottom))
    expect(spacing).toBeGreaterThanOrEqual(12)

    await expect(page.locator('.prose ul:not([class])').first()).toHaveCSS(
      'list-style-type',
      'disc'
    )
    await expect(page.locator('.prose a:not([class])').first()).toHaveCSS(
      'text-decoration-line',
      'underline'
    )
  })
}

test('numbered steps keep their numbers', async ({ page }) => {
  await page.goto('/zeffy-donations-guide/', { waitUntil: 'domcontentloaded' })
  await expect(page.locator('.prose ol:not([class])').first()).toHaveCSS(
    'list-style-type',
    'decimal'
  )
})
