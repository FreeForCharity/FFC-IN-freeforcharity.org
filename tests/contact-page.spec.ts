import { test, expect } from '@playwright/test'

/**
 * Contact Page E2E Tests
 *
 * Verifies the contact page displays all required information:
 * - Contact Us heading
 * - Email address as mailto link
 * - State College office line and Clarke Moyer's direct number as tel links
 * - Main Address (Raleigh NC)
 * - PA Office Address (State College PA)
 *
 * Note: Contact info also appears in the footer, so we scope to page content
 * by excluding the footer element.
 */

test.describe('Contact Page', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/contact-us')
  })

  test('should display Contact Us heading', async ({ page }) => {
    // Use h1 specifically since footer has h3 "Contact Us"
    await expect(page.locator('h1').filter({ hasText: 'Contact Us' })).toBeVisible()
  })

  test('should display email address as mailto link', async ({ page }) => {
    // Scope to first match (page content, not footer)
    const emailLink = page.locator('a[href="mailto:clarkemoyer@freeforcharity.org"]').first()
    await expect(emailLink).toBeVisible()
    await expect(emailLink).toContainText('clarkemoyer@freeforcharity.org')
  })

  test('should display both labeled phone numbers as tel links', async ({ page }) => {
    const content = page.locator('main')
    const officeLink = content.locator('a[href="tel:+18146998028"]')
    await expect(officeLink).toBeVisible()
    await expect(officeLink).toContainText('(814) 699-8028')
    await expect(content.getByText('State College office, calls only')).toBeVisible()

    const directLink = content.locator('a[href="tel:+15202228104"]')
    await expect(directLink).toBeVisible()
    await expect(directLink).toContainText('(520) 222-8104')
    await expect(content.getByText('Clarke Moyer, direct')).toBeVisible()
  })

  test('should display Main Address in Raleigh NC', async ({ page }) => {
    // Scope to first match (page content, not footer)
    await expect(page.getByText('Main Address').first()).toBeVisible()
    await expect(page.getByText('4030 Wake Forest Road').first()).toBeVisible()
  })

  test('should display PA Office Address in State College PA', async ({ page }) => {
    await expect(page.getByText('PA Office Address').first()).toBeVisible()
    await expect(page.getByText('301 Science Park Road').first()).toBeVisible()
  })

  test('should display introductory text', async ({ page }) => {
    await expect(page.getByText('Have questions about consultation or hosting?')).toBeVisible()
  })
})
