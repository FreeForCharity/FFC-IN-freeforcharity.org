'use client'
import { useEffect, useRef } from 'react'
import { trackPurchase } from '@/lib/analytics-events'
export default function ThankYouTracker() {
  const fired = useRef(false)
  useEffect(() => {
    if (fired.current) return
    fired.current = true
    trackPurchase()
  }, [])
  return null
}
