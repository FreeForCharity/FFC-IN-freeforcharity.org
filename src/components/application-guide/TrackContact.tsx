import React from 'react'
import Link from 'next/link'
import {
  FFC_OFFICE_NUMBER,
  FFC_OFFICE_TEL_HREF,
  FFC_TEL_HREF,
  FFC_TEXT_NUMBER,
} from '@/data/charity-terms'
import SupportStatement from '@/components/ui/SupportStatement'
import { linkClass, sectionH2 } from './styles'

/** Section 9 of an application page. No response-time promise: we're all volunteers. */
const TrackContact: React.FC = () => (
  <section id="contact" aria-labelledby="contact-heading" className="scroll-mt-[120px]">
    <h2 id="contact-heading" className={sectionH2} data-font="lato-font">
      Questions?
    </h2>
    <p className="text-[17px] leading-[27px] text-[#333]">
      Call our State College office at{' '}
      <a href={FFC_OFFICE_TEL_HREF} className={linkClass}>
        {FFC_OFFICE_NUMBER}
      </a>
      , text or call Clarke Moyer directly at{' '}
      <a href={FFC_TEL_HREF} className={linkClass}>
        {FFC_TEXT_NUMBER}
      </a>
      , or use our{' '}
      <Link href="/contact-us/" className={linkClass}>
        contact page
      </Link>
      . We’re all volunteers, so we answer as soon as we can.
    </p>
    <p className="mt-[12px] text-[17px] leading-[27px] text-[#333]">
      <SupportStatement linkClassName={linkClass} />
    </p>
  </section>
)

export default TrackContact
