import { test, expect } from '@playwright/test'

/**
 * Cookie Consent Tests
 *
 * These tests verify the cookie consent functionality:
 * 1. Banner display on first visit
 * 2. Accept All, Decline All, and Customize buttons work correctly
 * 3. Preferences modal opens and closes properly
 * 4. Selections are saved to localStorage and respected on subsequent visits
 * 5. Modal accessibility (focus management, escape key)
 */

test.describe('Cookie Consent Banner', () => {
  test.beforeEach(async ({ page, context }) => {
    // Clear cookies and localStorage before each test
    await context.clearCookies()
    await page.goto('/')
    await page.evaluate(() => localStorage.clear())
    await page.reload()
  })

  test('should display cookie consent banner on first visit', async ({ page }) => {
    // Find the cookie consent banner
    const banner = page.locator('[role="region"][aria-label="Cookie consent notice"]')
    await expect(banner).toBeVisible()

    // Verify banner has the correct heading
    const heading = banner.locator('h3')
    await expect(heading).toHaveText('We Value Your Privacy')

    // Verify all three buttons are present
    await expect(banner.getByRole('button', { name: 'Decline All' })).toBeVisible()
    await expect(banner.getByRole('button', { name: 'Customize' })).toBeVisible()
    await expect(banner.getByRole('button', { name: 'Accept All' })).toBeVisible()

    // Verify policy links are present
    await expect(banner.getByRole('link', { name: 'Privacy Policy' })).toBeVisible()
    await expect(banner.getByRole('link', { name: 'Cookie Policy' })).toBeVisible()
  })

  test('should hide banner after clicking Accept All', async ({ page }) => {
    const banner = page.locator('[role="region"][aria-label="Cookie consent notice"]')
    await expect(banner).toBeVisible()

    // Click Accept All
    await page.getByRole('button', { name: 'Accept All' }).click()

    // Banner should be hidden
    await expect(banner).not.toBeVisible()
  })

  test('should hide banner after clicking Decline All', async ({ page }) => {
    const banner = page.locator('[role="region"][aria-label="Cookie consent notice"]')
    await expect(banner).toBeVisible()

    // Click Decline All
    await page.getByRole('button', { name: 'Decline All' }).click()

    // Banner should be hidden
    await expect(banner).not.toBeVisible()
  })

  test('should persist Accept All choice and not show banner on subsequent visits', async ({
    page,
  }) => {
    // Accept all cookies
    await page.getByRole('button', { name: 'Accept All' }).click()

    // Reload the page
    await page.reload()

    // Banner should not be visible
    const banner = page.locator('[role="region"][aria-label="Cookie consent notice"]')
    await expect(banner).not.toBeVisible()

    // Verify localStorage was set correctly
    const consent = await page.evaluate(() => localStorage.getItem('cookie-consent'))
    expect(consent).toBeTruthy()
    const preferences = JSON.parse(consent!)
    expect(preferences.necessary).toBe(true)
    expect(preferences.functional).toBe(true)
    expect(preferences.analytics).toBe(true)
    expect(preferences.marketing).toBe(true)
  })

  test('should persist Decline All choice and not show banner on subsequent visits', async ({
    page,
  }) => {
    // Decline all cookies
    await page.getByRole('button', { name: 'Decline All' }).click()

    // Reload the page
    await page.reload()

    // Banner should not be visible
    const banner = page.locator('[role="region"][aria-label="Cookie consent notice"]')
    await expect(banner).not.toBeVisible()

    // Verify localStorage was set correctly
    const consent = await page.evaluate(() => localStorage.getItem('cookie-consent'))
    expect(consent).toBeTruthy()
    const preferences = JSON.parse(consent!)
    expect(preferences.necessary).toBe(true)
    expect(preferences.functional).toBe(true) // Functional is always true even when declining
    expect(preferences.analytics).toBe(false)
    expect(preferences.marketing).toBe(false)
  })
})

test.describe('Cookie Preferences Modal', () => {
  test.beforeEach(async ({ page, context }) => {
    // Clear cookies and localStorage before each test
    await context.clearCookies()
    await page.goto('/')
    await page.evaluate(() => localStorage.clear())
    await page.reload()
  })

  test('should open preferences modal when clicking Customize', async ({ page }) => {
    // Click Customize button
    await page.getByRole('button', { name: 'Customize' }).click()

    // Modal should be visible
    const modal = page.locator('dialog[open]')
    await expect(modal).toBeVisible()

    // Verify modal has the correct heading
    const heading = modal.locator('h2')
    await expect(heading).toHaveText('Cookie Preferences')

    // Verify cookie category sections are present
    await expect(modal.getByText('Necessary Cookies')).toBeVisible()
    await expect(modal.getByText('Functional Cookies')).toBeVisible()
    await expect(modal.getByText('Analytics Cookies')).toBeVisible()
    await expect(modal.getByText('Marketing Cookies')).toBeVisible()

    // Verify action buttons are present
    await expect(modal.getByRole('button', { name: 'Save Preferences' })).toBeVisible()
    await expect(modal.getByRole('button', { name: 'Cancel' })).toBeVisible()
  })

  test('should close modal when clicking Cancel', async ({ page }) => {
    // Open the preferences modal
    await page.getByRole('button', { name: 'Customize' }).click()

    const modal = page.locator('dialog[open]')
    await expect(modal).toBeVisible()

    // Click Cancel
    await page.getByRole('button', { name: 'Cancel' }).click()

    // Modal should be hidden but banner should still be visible
    await expect(modal).not.toBeVisible()
    const banner = page.locator('[role="region"][aria-label="Cookie consent notice"]')
    await expect(banner).toBeVisible()
  })

  test('should close modal when pressing Escape key', async ({ page }) => {
    // Open the preferences modal
    await page.getByRole('button', { name: 'Customize' }).click()

    const modal = page.locator('dialog[open]')
    await expect(modal).toBeVisible()

    // Press Escape
    await page.keyboard.press('Escape')

    // Modal should be hidden but banner should still be visible
    await expect(modal).not.toBeVisible()
    const banner = page.locator('[role="region"][aria-label="Cookie consent notice"]')
    await expect(banner).toBeVisible()
  })

  test('should close modal when clicking outside (overlay)', async ({ page }) => {
    // Open the preferences modal
    await page.getByRole('button', { name: 'Customize' }).click()

    const modal = page.locator('dialog[open]')
    await expect(modal).toBeVisible()

    // Click the backdrop, outside the dialog box (light dismiss)
    await page.mouse.click(5, 5)

    // Modal should be hidden but banner should still be visible
    await expect(modal).not.toBeVisible()
    const banner = page.locator('[role="region"][aria-label="Cookie consent notice"]')
    await expect(banner).toBeVisible()
  })

  for (const [how, close] of [
    [
      'Cancel',
      async (page: import('@playwright/test').Page) =>
        page.getByRole('button', { name: 'Cancel' }).click(),
    ],
    ['Escape', async (page: import('@playwright/test').Page) => page.keyboard.press('Escape')],
    ['a backdrop click', async (page: import('@playwright/test').Page) => page.mouse.click(5, 5)],
  ] as const) {
    test(`closing with ${how} discards unsaved toggles`, async ({ page }) => {
      await page.getByRole('button', { name: 'Customize' }).click()
      const modal = page.locator('dialog[open]')
      const analyticsToggle = modal.getByRole('checkbox', { name: 'Enable analytics cookies' })
      await analyticsToggle.click({ force: true })
      await expect(analyticsToggle).toBeChecked()

      await close(page)
      await expect(modal).not.toBeVisible()
      expect(await page.evaluate(() => localStorage.getItem('cookie-consent'))).toBeNull()

      await page.getByRole('button', { name: 'Customize' }).click()
      await expect(
        page.locator('dialog[open]').getByRole('checkbox', { name: 'Enable analytics cookies' })
      ).not.toBeChecked()
    })
  }

  test('closes on a full backdrop click through the script fallback when closedby is missing', async ({
    page,
  }) => {
    await page.addInitScript(() => {
      delete (HTMLDialogElement.prototype as unknown as Record<string, unknown>).closedBy
      // Deleting the property is not enough: Chromium still honours the closedby
      // attribute, so strip it before the dialog opens.
      const showModal = HTMLDialogElement.prototype.showModal
      HTMLDialogElement.prototype.showModal = function (this: HTMLDialogElement) {
        this.removeAttribute('closedby')
        return showModal.call(this)
      }
    })
    await page.reload()
    expect(await page.evaluate(() => 'closedBy' in HTMLDialogElement.prototype)).toBe(false)
    await page.getByRole('button', { name: 'Customize' }).click()
    const modal = page.locator('dialog[open]')
    await expect(modal).toBeVisible()

    // A drag that starts inside the dialog and ends on the backdrop keeps it open.
    const box = await modal.boundingBox()
    if (!box) throw new Error('dialog has no box')
    await page.mouse.move(box.x + 20, box.y + 20)
    await page.mouse.down()
    await page.mouse.move(5, 5, { steps: 5 })
    await page.mouse.up()
    await expect(modal).toBeVisible()

    await page.mouse.click(5, 5)
    await expect(modal).not.toBeVisible()
  })

  test('should have necessary and functional cookies always checked and disabled', async ({
    page,
  }) => {
    // Open the preferences modal
    await page.getByRole('button', { name: 'Customize' }).click()

    const modal = page.locator('dialog[open]')
    await expect(modal).toBeVisible()

    // Find disabled checkboxes by their section heading (more specific selector)
    // The disabled checkboxes are within the section that has both h3 heading and the checkbox
    const necessaryHeading = modal.getByRole('heading', { name: 'Necessary Cookies' })
    await expect(necessaryHeading).toBeVisible()

    const functionalHeading = modal.getByRole('heading', { name: 'Functional Cookies' })
    await expect(functionalHeading).toBeVisible()

    // All disabled checkboxes in the modal should be checked (necessary and functional)
    const disabledCheckboxes = modal.locator('input[type="checkbox"][disabled]')
    await expect(disabledCheckboxes).toHaveCount(2)

    // Use first() and nth(1) to check each checkbox
    await expect(disabledCheckboxes.first()).toBeChecked()
    await expect(disabledCheckboxes.first()).toBeDisabled()
    await expect(disabledCheckboxes.nth(1)).toBeChecked()
    await expect(disabledCheckboxes.nth(1)).toBeDisabled()

    // Verify "Always Active" text is shown (twice - for necessary and functional)
    const alwaysActiveTexts = modal.getByText('Always Active')
    await expect(alwaysActiveTexts).toHaveCount(2)
  })

  test('should allow toggling analytics and marketing cookies', async ({ page }) => {
    // Open the preferences modal
    await page.getByRole('button', { name: 'Customize' }).click()

    const modal = page.locator('dialog[open]')
    await expect(modal).toBeVisible()

    // Find analytics toggle (the checkbox with aria-label)
    const analyticsToggle = modal.getByRole('checkbox', { name: 'Enable analytics cookies' })
    await expect(analyticsToggle).not.toBeChecked()

    // Find marketing toggle
    const marketingToggle = modal.getByRole('checkbox', { name: 'Enable marketing cookies' })
    await expect(marketingToggle).not.toBeChecked()

    // Toggle analytics on (use force: true because the toggle switch has an overlay div)
    await analyticsToggle.click({ force: true })
    await expect(analyticsToggle).toBeChecked()

    // Toggle marketing on
    await marketingToggle.click({ force: true })
    await expect(marketingToggle).toBeChecked()
  })

  test('should save custom preferences correctly', async ({ page }) => {
    // Open the preferences modal
    await page.getByRole('button', { name: 'Customize' }).click()

    const modal = page.locator('dialog[open]')
    await expect(modal).toBeVisible()

    // Enable only analytics (not marketing) - use force: true because the toggle switch has an overlay div
    const analyticsToggle = modal.getByRole('checkbox', { name: 'Enable analytics cookies' })
    await analyticsToggle.click({ force: true })
    await expect(analyticsToggle).toBeChecked()

    // Save preferences
    await page.getByRole('button', { name: 'Save Preferences' }).click()

    // Modal and banner should be hidden
    await expect(modal).not.toBeVisible()
    const banner = page.locator('[role="region"][aria-label="Cookie consent notice"]')
    await expect(banner).not.toBeVisible()

    // Verify localStorage has correct preferences
    const consent = await page.evaluate(() => localStorage.getItem('cookie-consent'))
    expect(consent).toBeTruthy()
    const preferences = JSON.parse(consent!)
    expect(preferences.necessary).toBe(true)
    expect(preferences.functional).toBe(true)
    expect(preferences.analytics).toBe(true)
    expect(preferences.marketing).toBe(false)

    // Reload and verify banner doesn't appear
    await page.reload()
    await expect(banner).not.toBeVisible()
  })
})

test.describe('Cookie Consent Accessibility', () => {
  test.beforeEach(async ({ page, context }) => {
    await context.clearCookies()
    await page.goto('/')
    await page.evaluate(() => localStorage.clear())
    await page.reload()
  })

  test('modal should have proper ARIA attributes', async ({ page }) => {
    // Open the preferences modal
    await page.getByRole('button', { name: 'Customize' }).click()

    // Native modal <dialog>: modality comes from showModal(), not attributes
    const modal = page.locator('dialog[open]')
    expect(await modal.evaluate((el) => el.matches(':modal'))).toBe(true)
    await expect(modal).not.toHaveAttribute('aria-modal')
    await expect(modal).toHaveAttribute('aria-labelledby', 'cookie-preferences-title')
    await expect(page.getByRole('dialog', { name: 'Cookie Preferences' })).toBeVisible()
  })

  test('banner should have proper ARIA attributes', async ({ page }) => {
    const banner = page.locator('[role="region"][aria-label="Cookie consent notice"]')
    await expect(banner).toHaveAttribute('aria-label', 'Cookie consent notice')
  })
})

test.describe('Cookie Consent Banner on a phone', () => {
  test.use({ viewport: { width: 390, height: 664 } })

  test('stays compact with every choice visible, and opens the full notice', async ({ page }) => {
    await page.goto('/')
    const banner = page.locator('[role="region"][aria-label="Cookie consent notice"]')
    await expect(banner).toBeVisible()
    for (const name of ['Decline All', 'Customize', 'Accept All']) {
      await expect(banner.getByRole('button', { name })).toBeVisible()
    }
    // The old notice was 442px tall and hid the page's main button.
    expect((await banner.boundingBox())!.height).toBeLessThan(150)

    const privacyLink = banner.getByRole('link', { name: 'Privacy Policy' })
    await expect(privacyLink).toBeHidden()
    await banner.getByRole('button', { name: 'Cookie details' }).click()
    await expect(privacyLink).toBeVisible()
    await expect(banner.getByText('If you make no choice')).toBeVisible()
  })

  test('keeps the chat bubble off the buttons until a choice is made', async ({ page }) => {
    // Stands in for Tawk.to, which finishes loading after the notice opens.
    await page.addInitScript(() => {
      window.Tawk_API = {
        hideWidget: () => document.documentElement.setAttribute('data-chat', 'hidden'),
        showWidget: () => document.documentElement.setAttribute('data-chat', 'shown'),
      }
    })
    await page.goto('/')
    const html = page.locator('html')
    await expect(page.getByRole('button', { name: 'Accept All' })).toBeVisible()
    await expect(html).toHaveAttribute('data-chat', 'hidden')

    await html.evaluate((el) => el.removeAttribute('data-chat'))
    await page.evaluate(() => window.Tawk_API?.onLoad?.())
    await expect(html).toHaveAttribute('data-chat', 'hidden')

    await page.getByRole('button', { name: 'Decline All' }).click()
    await expect(html).toHaveAttribute('data-chat', 'shown')
    expect(await page.evaluate(() => window.Tawk_API?.onLoad)).toBeUndefined()
  })
})
