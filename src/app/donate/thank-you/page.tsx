import type { Metadata } from 'next'
import Link from 'next/link'
import ThankYouTracker from '@/components/donate-components/ThankYouTracker'

export const metadata: Metadata = {
  title: 'Thank you for your gift | Free For Charity',
  description: 'Thank you for supporting Free For Charity.',
  robots: { index: false, follow: false },
}

export default function DonateThankYouPage() {
  return (
    <main className="mx-auto max-w-3xl px-6 py-20 text-center">
      <ThankYouTracker />
      <h1 className="text-4xl font-bold mb-6">Thank you for your gift</h1>
      <p className="text-lg mb-4">
        Your donation helps nonprofits get free domains, websites &amp; email — so more of their
        budget goes to their mission.
      </p>
      <p className="mb-8">Reduce Costs, Increase Impact</p>
      <Link href="/volunteer/" className="underline font-semibold">
        Volunteer with Free For Charity
      </Link>
    </main>
  )
}
