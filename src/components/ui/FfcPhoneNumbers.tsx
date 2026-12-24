import React from 'react'
import {
  FFC_OFFICE_NUMBER,
  FFC_OFFICE_TEL_HREF,
  FFC_TEL_HREF,
  FFC_TEXT_NUMBER,
} from '@/data/charity-terms'

/**
 * Both FFC phone numbers, each labeled with who answers it. Renders inline
 * text only; the caller supplies the wrapping element and styles.
 */
const FfcPhoneNumbers: React.FC<{ linkClassName?: string }> = ({ linkClassName }) => (
  <>
    <a href={FFC_OFFICE_TEL_HREF} className={linkClassName}>
      {FFC_OFFICE_NUMBER}
    </a>{' '}
    (State College office, calls only) or{' '}
    <a href={FFC_TEL_HREF} className={linkClassName}>
      {FFC_TEXT_NUMBER}
    </a>{' '}
    (Clarke Moyer, direct)
  </>
)

export default FfcPhoneNumbers
