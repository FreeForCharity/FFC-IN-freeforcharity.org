import { test, expect } from '@playwright/test'
// Zeffy volunteer form (#695): on-domain linking + redirect capture
test('volunteer page links Zeffy form', async ({ page }) => {
  await page.goto('/volunteer/')
  await expect(page.locator('a[href*="zeffy.com/en-US/ticketing/volunteer-with-free-for-charity"]')).toHaveCount(1)
})
test('volunteer thank-you is noindex and fires volunteer_apply once', async ({ page }) => {
  await page.goto('/volunteer/thank-you/')
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', /noindex/)
  const events = await page.evaluate(() => (window as any).dataLayer?.filter((e:any)=>e.event==='volunteer_apply'))
  expect(events?.length).toBe(1)
  expect(events[0].conversion_id).toBe('zeffy-volunteer-form')
})
test('donate thank-you fires purchase once', async ({ page }) => {
  await page.goto('/donate/thank-you/?value=25&currency=USD')
  const events = await page.evaluate(() => (window as any).dataLayer?.filter((e:any)=>e.event==='purchase'))
  expect(events?.length).toBe(1)
})
