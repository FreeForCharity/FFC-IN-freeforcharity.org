import type { Metadata } from 'next'
import Link from 'next/link'
import VolunteerThankYouTracker from '@/components/volunteer-components/VolunteerThankYouTracker'
export const metadata: Metadata = {
  title: 'Thank you for volunteering | Free For Charity',
  description: 'Thank you for volunteering with Free For Charity.',
  robots: { index: false, follow: false },
}
export default function VolunteerThankYouPage() {
  return (
    <main className="mx-auto max-w-3xl px-6 py-20 text-center">
      <VolunteerThankYouTracker />
      <h1 className="text-4xl font-bold mb-6">Thank you for volunteering</h1>
      <p className="text-lg mb-4">We received your volunteer signup. Watch your email for your first step.</p>
      <p className="mb-8">Reduce Costs, Increase Impact</p>
      <Link href="/volunteer-office-hours/" className="underline font-semibold">Join Office Hours for AI-Enabled Volunteers</Link>
    </main>
  )
}
