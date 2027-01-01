import { test, expect } from '@playwright/test'

/**
 * People open /techstack/ from a phone, often while someone at FFC is talking
 * them through it, and short addresses such as /techstack/forms land on one
 * section. So it has to fit a phone and the jump must clear the fixed header.
 */
for (const width of [320, 390]) {
  test(`the tech stack page fits a ${width}px phone`, async ({ page }) => {
    await page.setViewportSize({ width, height: 800 })
    await page.goto('/techstack/', { waitUntil: 'domcontentloaded' })
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible()

    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - document.documentElement.clientWidth
    )
    expect(overflow).toBeLessThanOrEqual(0)
  })
}

test('a section address opens that section below the header', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.setViewportSize({ width: 390, height: 800 })
  await page.goto('/techstack/#security', { waitUntil: 'load' })

  const heading = page.getByRole('heading', { level: 2, name: 'Passwords and account safety' })
  await expect(heading).toBeInViewport()
  await expect
    .poll(async () => {
      const header = await page.locator('#header').boundingBox()
      const title = await heading.boundingBox()
      return (title?.y ?? 0) - ((header?.y ?? 0) + (header?.height ?? 0))
    })
    .toBeGreaterThanOrEqual(0)
})
