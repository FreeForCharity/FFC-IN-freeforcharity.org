import { pageMetadata } from '@/lib/page-metadata'
import Link from 'next/link'
import { featureMaps, givingComparison, type Tier } from '@/data/website-service-map'

export const metadata = pageMetadata({
  title: 'Which Service Runs Each Part of Your Website',
  description:
    'The free, low-cost and paid choices for charity donations, stores, tickets, newsletters, forms and email, which one Free For Charity recommends, and when another one suits you better.',
  canonical: '/website-service-map/',
})

const h2 = 'font-[var(--font-faustina)] text-[32px] leading-[40px] mt-10 mb-4'
const h3 = 'font-[var(--font-faustina)] text-[24px] leading-[32px]'
const p = 'mb-4'
const ul = 'list-disc pl-6 mb-4 space-y-2'
const link = 'text-[#0567B1] underline'

const tierStyle: Record<Tier, string> = {
  Free: 'bg-[#E3F4E8] text-[#14532D]',
  'Low-cost': 'bg-[#EAF4FB] text-[#064A7E]',
  Paid: 'bg-[#FBF3EA] text-[#7A3E00]',
}

function TierBadge({ tier }: { tier: Tier }) {
  return (
    <span className={`rounded px-2 py-0.5 text-[14px] font-[700] ${tierStyle[tier]}`}>{tier}</span>
  )
}

export default function WebsiteServiceMap() {
  return (
    <div className="ffc-container py-16">
      <div className="max-w-4xl mx-auto font-[var(--font-lato)] text-[18px] leading-[28px]">
        <h1 className="font-[var(--font-faustina)] text-[36px] leading-[46px] md:text-[48px] md:leading-[60px] mb-8">
          Which service runs each part of your website
        </h1>

        <p className={p}>
          Your website shows the pages. Jobs such as taking donations or sending newsletters are
          done by services made for them. This page lists the main choices for each job, which one
          we recommend, and when another one would suit you better.
        </p>
        <p className={p}>
          If you already have a service that works, keep it. We can connect most of them to your
          website.
        </p>

        <h2 className={h2}>What we mean by free, low-cost and paid</h2>
        <ul className={ul}>
          <li>
            <strong>Free:</strong> your charity pays nothing, each month or for each gift.
          </li>
          <li>
            <strong>Low-cost:</strong> you pay a small fee on each gift or sale, or a bill of less
            than $20 a month.
          </li>
          <li>
            <strong>Paid:</strong> you pay $20 a month or more, often because the service does more.
          </li>
        </ul>
        <p className={p}>
          We read these prices on each company&rsquo;s own website, in the month shown next to each
          one. Prices are for the United States and they change, so check before you sign up.
        </p>

        <h2 className={h2}>Why we recommend Zeffy for donations</h2>
        <p className={p}>
          We chose Zeffy for its features, and because it costs a charity nothing each month and
          takes no card fees out of a gift. Here it is next to two other well-known choices, for a
          one-time $100 gift by card.
        </p>
        <ul className="mb-4 grid grid-cols-1 md:grid-cols-3 gap-4">
          {givingComparison.map((service) => (
            <li key={service.name} className="border border-gray-200 rounded-lg p-5">
              <h3 className={h3}>{service.name}</h3>
              <p className="mt-1">
                <TierBadge tier={service.tier} />
              </p>
              <dl className="mt-3 text-[16px] leading-[24px] space-y-3">
                {[
                  ['Monthly cost', service.monthly],
                  ['Card fees', service.cardFees],
                  ['You receive from $100', service.gift],
                  ['What it covers', service.included],
                  ['What it doesn’t', service.missing],
                  ['Suits best', service.suits],
                ].map(([label, value]) => (
                  <div key={label}>
                    <dt className="font-[700]">{label}</dt>
                    <dd>{value}</dd>
                  </div>
                ))}
              </dl>
            </li>
          ))}
        </ul>
        <p className={p}>
          Give Lively lets donors choose to cover its card fees, and then you receive the full gift.
          All of these prices were read in December 2026.
        </p>

        <h3 className={`${h3} mt-6 mb-2`}>How Zeffy pays for itself</h3>
        <p className={p}>
          Zeffy asks your donors for an optional contribution when they pay. An amount is already
          filled in, and the donor can change it to zero. Some donors don&rsquo;t expect it, so we
          suggest you tell them that their whole gift reaches you either way. Our{' '}
          <Link href="/zeffy-donations-guide/" className={link}>
            Zeffy guide
          </Link>{' '}
          has the steps to set it up.
        </p>

        <h2 className={h2}>Every feature and its choices</h2>
        <nav aria-label="Features on this page">
          <ul className="mb-8 flex flex-wrap gap-x-4 gap-y-2">
            {featureMaps.map((item) => (
              <li key={item.id}>
                <a href={`#${item.id}`} className={link}>
                  {item.feature}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="space-y-6">
          {featureMaps.map((item) => (
            <section
              key={item.id}
              id={item.id}
              aria-labelledby={`${item.id}-title`}
              className="scroll-mt-32 border border-gray-200 rounded-lg p-5 md:p-6"
            >
              <h3 id={`${item.id}-title`} className={h3}>
                {item.feature}
              </h3>
              <p className="text-[16px] text-gray-700">Type of service: {item.serviceType}</p>
              <p className="mt-3">
                <strong>We recommend: {item.pick}.</strong> {item.why}
              </p>
              <ul className="mt-4 space-y-4 text-[16px] leading-[24px]">
                {item.options.map((option) => (
                  <li key={option.name} className="border-t border-gray-200 pt-3">
                    <p>
                      <strong className="mr-2">{option.name}</strong>
                      <TierBadge tier={option.tier} />
                    </p>
                    <p className="mt-1">
                      {option.cost}
                      {option.read && (
                        <span className="text-[14px] text-gray-600"> (read {option.read})</span>
                      )}
                    </p>
                    <p>
                      <strong>Choose it when:</strong>{' '}
                      {option.when.charAt(0).toLowerCase() + option.when.slice(1)}
                    </p>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>

        <h2 className={h2}>What needs no outside service</h2>
        <p className={p}>
          Photo galleries, slideshows, PDF downloads, the cookie notice and your policy pages are
          part of the website itself, so they add no accounts and no bills.
        </p>

        <h2 className={h2}>Our own ties to these services</h2>
        <p className={p}>
          We use Zeffy for our own fundraising. GitHub gives us its paid Team plan at no charge, and
          we use Microsoft&rsquo;s offers for nonprofits. The choice of service is always yours, and
          so is the account.
        </p>

        <p className="mt-8">
          Not sure what fits?{' '}
          <Link href="/contact-us/" className={link}>
            Contact us
          </Link>
          , or read{' '}
          <Link href="/why-we-moved-off-wordpress/" className={link}>
            why we moved charity websites off WordPress
          </Link>
          .
        </p>
      </div>
    </div>
  )
}
