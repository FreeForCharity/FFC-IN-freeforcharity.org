'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useEffect, useState } from 'react'
import { assetPath } from '@/lib/assetPath'

export interface LookupCharity {
  slug: string
  name: string
  path: string
  website: string
  location: string
  cause: string
  summary: string
  categories: string[]
  builtByUs: boolean
  screenshot: { src: string; page: string }
}

interface Props {
  charities: LookupCharity[]
  categories: { id: string; label: string }[]
}

const chip =
  'min-h-[44px] rounded-full border px-4 py-2 text-[16px] font-[700] leading-[24px] transition-colors'

/**
 * Filters the featured charities by category. Every charity is in the static
 * HTML, so the list works without JavaScript. The choice is kept in the
 * address (?category=faith), so one category can be shared as a link.
 */
export default function CharityLookup({ charities, categories }: Props) {
  const [category, setCategory] = useState('')

  useEffect(() => {
    const readAddress = () => {
      const asked = new URLSearchParams(window.location.search).get('category') ?? ''
      setCategory(categories.some(({ id }) => id === asked) ? asked : '')
    }
    readAddress()
    window.addEventListener('popstate', readAddress)
    return () => window.removeEventListener('popstate', readAddress)
  }, [categories])

  const choose = (id: string) => {
    setCategory(id)
    const url = new URL(window.location.href)
    if (id) url.searchParams.set('category', id)
    else url.searchParams.delete('category')
    window.history.replaceState(window.history.state, '', url)
  }

  const shown = charities.filter((charity) => !category || charity.categories.includes(category))

  return (
    <div>
      <div role="group" aria-label="Filter by category" className="mb-6 flex flex-wrap gap-2">
        {[{ id: '', label: 'All' }, ...categories].map(({ id, label }) => (
          <button
            key={id || 'all'}
            type="button"
            aria-pressed={category === id}
            onClick={() => choose(id)}
            className={`${chip} ${
              category === id
                ? 'border-[#1D4F68] bg-[#1D4F68] text-white'
                : 'border-[#1D4F68] bg-white text-[#1D4F68] hover:bg-[#e8f3f8]'
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      <p role="status" className="mb-6 text-[16px] text-[#555]">
        Showing {shown.length} of {charities.length} websites
      </p>

      <ul className="grid gap-6 md:grid-cols-2">
        {shown.map((charity) => (
          <li
            key={charity.slug}
            className="flex flex-col overflow-hidden rounded-lg border border-gray-200 bg-white"
          >
            <Image
              src={assetPath(charity.screenshot.src)}
              alt={`${charity.name} website, ${charity.screenshot.page}`}
              width={1280}
              height={800}
              className="h-auto w-full border-b border-gray-200"
            />
            <div className="flex flex-1 flex-col p-6">
              <p className="text-[15px] font-[700] text-[#A85400]">{charity.cause}</p>
              <h2 className="my-2 font-[family-name:var(--font-faustina)] text-[26px] leading-[32px]">
                {charity.name}
              </h2>
              <p className="mb-3 text-[15px] text-[#555]">
                {charity.location ? (
                  <>
                    {charity.location}
                    <br />
                  </>
                ) : null}
                {charity.builtByUs
                  ? 'Website built with Free For Charity'
                  : 'Website built by the charity, with our support'}
              </p>
              <p className="mb-5 text-[17px] leading-[27px] text-[#333]">{charity.summary}</p>
              <div className="mt-auto flex flex-wrap items-center gap-x-6 gap-y-3">
                <a
                  href={charity.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block rounded-md bg-[#1D4F68] px-5 py-3 text-[16px] font-[700] text-white hover:bg-[#163d51]"
                >
                  See the live site
                  <span className="sr-only"> of {charity.name} (opens in a new tab)</span>
                </a>
                <Link
                  href={charity.path}
                  className="py-2 text-[16px] font-[700] text-[#0567B1] underline underline-offset-4"
                >
                  Read the feature<span className="sr-only"> on {charity.name}</span>
                </Link>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </div>
  )
}
