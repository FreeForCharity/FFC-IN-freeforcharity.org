import { pageMetadata } from '@/lib/page-metadata'
import React from 'react'
import Hero from '@/components/charity-validation-guide-ensuring-mutual-benefit-through-comprehensive-validation-processes-components/Hero'

export const metadata = pageMetadata({
  title: 'Charity Validation Guide',
  description:
    'The checks Free For Charity makes on every charity that applies, from Candid and TechSoup to your officers and website maintainer, and how each one helps both of us.',
  canonical:
    '/charity-validation-guide-ensuring-mutual-benefit-through-comprehensive-validation-processes/',
})

const index = () => {
  return (
    <div>
      <Hero />
    </div>
  )
}

export default index
