import React, { CSSProperties, FC } from 'react'
import LazyZeffyIframe, { ZeffyIframeProps } from '@/components/ui/LazyZeffyIframe'
import { ZEFFY_BASE } from '@/data/donation-campaigns'

const DonationSection: FC = () => {
  const commonStyle: CSSProperties = {
    position: 'absolute',
    border: '0',
    top: 0,
    left: 0,
    bottom: 0,
    right: 0,
    width: '100%',
  }

  const donationFormStyle: CSSProperties = {
    ...commonStyle,
    height: '100%',
  }

  const thermometerStyle: CSSProperties = {
    ...commonStyle,
    height: '120px',
  }

  const donationFormProps: ZeffyIframeProps = {
    title: 'Donation form powered by Zeffy',
    style: donationFormStyle,
    src: `${ZEFFY_BASE}/embed/donation-form/free-for-charity-endowment-fund`,
    allowpaymentrequest: '',
    allowtransparency: 'true', // ✅ fixed here
  }

  const thermometerProps: ZeffyIframeProps = {
    title: 'Donation thermometer powered by Zeffy',
    style: thermometerStyle,
    src: `${ZEFFY_BASE}/embed/thermometer/free-for-charity-endowment-fund`,
    allowtransparency: 'true', // ✅ fixed here
  }

  return (
    <div id="donate" className="bg-[#003566] py-[54px] scroll-mt-[80px]">
      <div className="w-[90%] md:w-[80%] mx-auto py-[27px]">
        <div className="mb-[10px]">
          <h2
            className="text-[32px] font-[500] leading-[42px] pb-[10px] text-white"
            data-font="cinzel"
          >
            Make Your Gift
          </h2>
          <p
            className="text-white/85 text-[16px] sm:text-[18px] leading-[28px] max-w-[680px]"
            data-font="fauna-font"
          >
            Any amount &mdash; one-time or monthly &mdash; goes straight into the endowment corpus.
            Zeffy passes 100% of your donation to Free For Charity; no platform fee is deducted.
          </p>
        </div>

        <div className="h-full min-h-[1374px] pt-[120px]">
          {/* Thermometer Embed */}
          <div className="relative w-full h-[120px]">
            <LazyZeffyIframe {...thermometerProps} />
          </div>
        </div>

        <div className="h-full min-h-[1200px] bg-white space-y-10">
          {/* Donation Form */}
          <div className="relative w-full h-[1200px]">
            <LazyZeffyIframe {...donationFormProps} />
          </div>
        </div>
      </div>
    </div>
  )
}

export default DonationSection
