import React from 'react'
import Link from 'next/link'

const WAYS = [
  {
    title: 'Stock, IRA, donor-advised fund or bequest',
    body: 'Give appreciated stock, a qualified charitable distribution from an IRA, a donor-advised fund grant, or a gift in your will.',
    href: '/other-ways-to-give/',
    cta: 'See other ways to give',
  },
  {
    title: 'Matching gifts and volunteer grants',
    body: 'Many employers match donations or pay grants for the hours you volunteer. Check whether yours does.',
    href: '/matching-gifts/',
    cta: 'Check matching gifts',
  },
]

/** Links /donate to the giving pages that are not Zeffy campaigns. */
const OtherWaysToGive = () => (
  <div id="other-ways-to-give" className="w-full pb-[80px] bg-[#FCFCFC]">
    <div className="w-[90%] md:w-[80%] mx-auto">
      <h2
        className="text-[30px] md:text-[40px] font-[700] leading-[44px] text-[#b35000] text-center mb-[24px]"
        data-font="lato-font"
      >
        Other Ways to Give
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-[32px]">
        {WAYS.map((w) => (
          <div
            key={w.href}
            className="flex flex-col justify-between bg-white p-6 rounded-[10px] shadow-[0px_2px_18px_0px_rgba(0,0,0,0.3)]"
            data-font="lato-font"
          >
            <div>
              <h3 className="text-[22px] font-[700] leading-[28px] text-center pb-[10px]">
                {w.title}
              </h3>
              <p className="text-[16px] font-[500] leading-[24px] text-center text-[#666] pb-[20px]">
                {w.body}
              </p>
            </div>
            <div className="flex justify-center">
              <Link
                href={w.href}
                className="inline-flex items-center justify-center rounded-[10px] border-2 border-[#0567B1] px-[22px] py-[10px] text-[16px] font-[700] text-[#0567B1] hover:bg-[#0567B1] hover:text-white transition-colors"
              >
                {w.cta}
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  </div>
)

export default OtherWaysToGive
