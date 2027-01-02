'use client'
import { useEffect, useRef } from 'react'
import { trackConversion, CONVERSION_EVENTS } from '@/lib/analytics-events'
export default function VolunteerThankYouTracker() {
  const fired = useRef(false)
  useEffect(() => {
    if (fired.current) return
    fired.current = true
    trackConversion(CONVERSION_EVENTS.VOLUNTEER_APPLY, {
      conversion_id: 'zeffy-volunteer-form',
      conversion_label: 'Volunteer form signup completed',
      conversion_source: '/volunteer/thank-you/',
      conversion_destination: 'www.zeffy.com',
    })
  }, [])
  return null
}
