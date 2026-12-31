import { test, expect } from '@playwright/test'

for (const viewport of [
  { width: 1280, height: 900 },
  { width: 375, height: 812 },
]) {
  test(`volunteer journey has identifiable links at ${viewport.width}px`, async ({ page }) => {
    await page.setViewportSize(viewport)
    for (const route of ['/volunteer-onboarding-guide/', '/contribute/']) {
      await page.goto(route)
      const main = page.locator('main')
      const links = main.getByRole('link')
      expect(await links.count()).toBeGreaterThan(6)
      for (const link of await links.all()) {
        await expect(link).toBeVisible()
        const styles = await link.evaluate((el) => {
          const style = getComputedStyle(el)
          return { color: style.color, decoration: style.textDecorationLine }
        })
        expect(styles.color).toBe('rgb(5, 103, 177)')
        expect(styles.decoration).toContain('underline')
      }
      await expect(main.getByRole('link', { name: 'Browse the live work board' })).toHaveAttribute(
        'href',
        'https://ffcadmin.org/agentic-os/board/'
      )
      await expect(
        main.getByRole('link', { name: 'Join weekly volunteer office hours' })
      ).toHaveAttribute('href', '/volunteer-office-hours/')
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(
        viewport.width
      )
    }

    await page.goto('/volunteer/')
    const main = page.locator('main')
    const onboarding = main.getByRole('link', {
      name: 'Follow your first-two-weeks onboarding guide',
    })
    await expect(onboarding).toHaveAttribute('href', '/volunteer-onboarding-guide/')
    expect(await onboarding.evaluate((el) => getComputedStyle(el).textDecorationLine)).toContain(
      'underline'
    )
    await onboarding.click()
    await expect(page).toHaveURL(/\/volunteer-onboarding-guide\/$/)
  })
}
