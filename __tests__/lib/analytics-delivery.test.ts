/**
 * GA4 delivery mode: exactly one path may reach the property.
 *
 * Under GA_DELIVERY='gtm', GTM's GA4 Event tags fire from the dataLayer
 * push, so trackConversion() must NOT also call gtag('event', …). Doing
 * both sends every conversion twice — and because both hits are
 * individually valid, GA4 reports no error and the inflated numbers look
 * entirely plausible. Nothing surfaces the mistake except reading the
 * code or noticing conversions have suspiciously doubled, so it is worth
 * a test that fails loudly instead.
 *
 * GA_DELIVERY is resolved from the environment at module load, so each
 * case re-imports the module inside jest.isolateModules with the env set.
 */

type GtagMock = jest.Mock

function loadWith(delivery: string | undefined): {
  track: typeof import('@/lib/analytics-events').trackConversion
  events: typeof import('@/lib/analytics-events').CONVERSION_EVENTS
  gtag: GtagMock
} {
  const previous = process.env.NEXT_PUBLIC_GA_DELIVERY
  if (delivery === undefined) delete process.env.NEXT_PUBLIC_GA_DELIVERY
  else process.env.NEXT_PUBLIC_GA_DELIVERY = delivery

  const gtag: GtagMock = jest.fn()
  ;(window as unknown as { gtag: GtagMock }).gtag = gtag
  ;(window as unknown as { dataLayer: unknown[] }).dataLayer = []

  let mod!: typeof import('@/lib/analytics-events')
  jest.isolateModules(() => {
    // jest.isolateModules runs synchronously, so this has to be require()
    // rather than a dynamic import — the point is to re-evaluate the
    // module with a different env value, which an ESM import cannot do.
    // eslint-disable-next-line @typescript-eslint/no-require-imports
    mod = require('@/lib/analytics-events')
  })

  if (previous === undefined) delete process.env.NEXT_PUBLIC_GA_DELIVERY
  else process.env.NEXT_PUBLIC_GA_DELIVERY = previous

  return { track: mod.trackConversion, events: mod.CONVERSION_EVENTS, gtag }
}

function dataLayerEvents(): { event?: string }[] {
  return (window as unknown as { dataLayer: { event?: string }[] }).dataLayer.filter(
    (e) => typeof e?.event === 'string'
  )
}

describe('GA4 delivery mode', () => {
  it("does NOT call gtag under 'gtm' delivery — GTM forwards the dataLayer push", () => {
    const { track, events, gtag } = loadWith('gtm')
    track(events.DONATE_OPEN, { conversion_id: 'abc' })

    expect(gtag).not.toHaveBeenCalled()
    expect(dataLayerEvents()).toHaveLength(1)
    expect(dataLayerEvents()[0]).toMatchObject({ event: 'donate_open', conversion_id: 'abc' })
  })

  it("calls gtag exactly once under 'direct' delivery, and still pushes to the dataLayer", () => {
    const { track, events, gtag } = loadWith('direct')
    track(events.DONATE_OPEN, { conversion_id: 'abc' })

    expect(gtag).toHaveBeenCalledTimes(1)
    expect(gtag).toHaveBeenCalledWith('event', 'donate_open', { conversion_id: 'abc' })
    expect(dataLayerEvents()).toHaveLength(1)
  })

  // Post-cutover the default is 'gtm', matching production. Pinning it
  // here means the suite exercises the mode production actually runs —
  // if someone flips the default back without meaning to, these fail.
  it("defaults to 'gtm' when the env var is unset", () => {
    const { track, events, gtag } = loadWith(undefined)
    track(events.VOLUNTEER_APPLY)
    expect(gtag).not.toHaveBeenCalled()
  })

  it("treats any unrecognised value as 'gtm' rather than guessing", () => {
    const { track, events, gtag } = loadWith('GTM')
    track(events.VOLUNTEER_APPLY)
    expect(gtag).not.toHaveBeenCalled()
  })
})

describe('Meta Pixel via GTM contract (no code fbq)', () => {
  const w = window as unknown as { fbq?: jest.Mock }
  afterEach(() => delete w.fbq)

  it('pushes conversion events to dataLayer for GTM Meta tags, never calls fbq', () => {
    const { track, events } = loadWith('gtm')
    w.fbq = jest.fn()
    track(events.VOLUNTEER_APPLY, { conversion_destination: 'sms' })
    track(events.SERVICE_APPLICATION_START, { conversion_id: '33' })
    track(events.DONATE_OPEN, { conversion_id: 'general' })
    track(events.DONATE_FORM_VIEW, { conversion_id: 'general' })
    // GTM maps these to Lead / CompleteRegistration / InitiateCheckout / ViewContent.
    expect(dataLayerEvents()).toEqual([
      { event: 'volunteer_apply', conversion_destination: 'sms' },
      { event: 'service_application_start', conversion_id: '33' },
      { event: 'donate_open', conversion_id: 'general' },
      { event: 'donate_form_view', conversion_id: 'general' },
    ])
    expect(w.fbq).not.toHaveBeenCalled()
  })

  it('captures only allowlisted UTMs, sanitised, onto the dataLayer push', () => {
    const { track, events } = loadWith('gtm')
    w.fbq = jest.fn()
    window.history.replaceState(
      {},
      '',
      '/volunteer/?utm_source=Facebook&utm_medium=social&utm_campaign=ffc-restart-2027&utm_content=post-01&email=a@b.example'
    )
    track(events.VOLUNTEER_APPLY)
    expect(dataLayerEvents()).toEqual([
      {
        event: 'volunteer_apply',
        utm_source: 'facebook',
        utm_medium: 'social',
        utm_campaign: 'ffc-restart-2027',
        utm_content: 'post-01',
      },
    ])
    expect(w.fbq).not.toHaveBeenCalled()
    window.history.replaceState({}, '', '/')
  })

  it('counts office-hours text opens as Lead intent with distinct id', () => {
    const { track, events } = loadWith('gtm')
    window.history.replaceState(
      {},
      '',
      '/volunteer-office-hours/?utm_source=facebook&utm_medium=organic&utm_campaign=office-hours'
    )
    track(events.VOLUNTEER_APPLY, {
      conversion_id: 'office-hours',
      conversion_label: 'Office Hours text-to-join',
      conversion_destination: 'sms',
      conversion_source: '/volunteer-office-hours/',
    })
    expect(dataLayerEvents()).toEqual([
      expect.objectContaining({
        event: 'volunteer_apply',
        conversion_id: 'office-hours',
        conversion_destination: 'sms',
        utm_source: 'facebook',
        utm_medium: 'organic',
        utm_campaign: 'office-hours',
      }),
    ])
    window.history.replaceState({}, '', '/')
  })

  it('does not throw when GTM/pixel has not loaded', () => {
    const { track, events } = loadWith('gtm')
    expect(() => track(events.VOLUNTEER_APPLY)).not.toThrow()
    expect(w.fbq).toBeUndefined()
  })

  it('pushes virtual_page_view for SPA route changes, never fbq PageView', () => {
    loadWith('gtm')
    // eslint-disable-next-line @typescript-eslint/no-require-imports
    const { trackVirtualPageView } = require('@/lib/analytics-events')
    w.fbq = jest.fn()
    trackVirtualPageView('/volunteer/web-developer/')
    expect(dataLayerEvents()).toEqual([
      { event: 'virtual_page_view', page_path: '/volunteer/web-developer/' },
    ])
    expect(w.fbq).not.toHaveBeenCalled()
  })

  it('exports no code-side Meta ViewContent/fbq mirroring', () => {
    loadWith('gtm')
    // eslint-disable-next-line @typescript-eslint/no-require-imports
    const mod = require('@/lib/analytics-events')
    expect(mod.trackMetaViewContent).toBeUndefined()
  })
})
