import { Fragment } from 'react'
import SmartLink from '@/components/ui/SmartLink'
import {
  onceFees,
  rareCosts,
  specialists,
  suites,
  techTypes,
  savedBeforeApproval,
  tools,
  yearlyTotal,
  yearlyTotalMicrosoft,
  type TechType,
  type ToolId,
  type YearlyCost,
} from '@/data/tech-stack'

const link = 'text-[#0567B1] underline'
const h3 = 'font-[700] text-[20px] leading-[28px]'
const panel = 'rounded-lg border border-[#2A6682] bg-white p-4'
const dollars = (amount: YearlyCost) =>
  typeof amount === 'number'
    ? `$${amount.toLocaleString('en-US', { minimumFractionDigits: Number.isInteger(amount) ? 0 : 2 })}`
    : amount

/** A short list of costs that stay out of the yearly total. */
function CostList({
  id,
  title,
  intro,
  costs,
}: {
  id: string
  title: string
  intro: string
  costs: typeof onceFees
}) {
  const cell = 'border-t border-[#C9DCE5] pt-2 align-top'
  return (
    <div className={panel}>
      <h3 id={id} className={h3}>
        {title}
      </h3>
      <p className="mt-1 text-[15px] leading-[22px]">{intro}</p>
      <table aria-labelledby={id} className="mt-3 w-full text-[16px] leading-[24px]">
        <thead>
          <tr className="text-[13px] leading-[17px]">
            <th scope="col" className="pb-2 text-left align-bottom">
              What it is for
            </th>
            <th scope="col" className="pb-2 pl-2 text-right align-bottom">
              Price
            </th>
          </tr>
        </thead>
        {costs.map(({ what, tool, price, note }) => (
          <tbody key={what}>
            <tr>
              <th scope="row" className={`${cell} text-left font-[700]`}>
                {what}
              </th>
              <td className={`${cell} pl-2 text-right`}>{price}</td>
            </tr>
            <tr>
              <td colSpan={2} className="pb-2 text-[14px] leading-[20px] text-gray-700">
                {tools[tool].name}. {note}
              </td>
            </tr>
          </tbody>
        ))}
      </table>
    </div>
  )
}

/** Opens the pick's own guide, or its section here when it has none. */
function PickLink({ id, type }: { id: ToolId; type: TechType }) {
  const { name, guides } = tools[id]
  const guide = guides[0]
  const href = guide ? guide.href : `#${type.id}`
  const external = href.startsWith('http')
  return (
    <SmartLink
      href={href}
      className={link}
      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
    >
      {name}
      <span className="sr-only">
        {guide ? `: ${guide.label}` : ''}
        {external ? ' (opens in a new tab)' : ''}
      </span>
    </SmartLink>
  )
}

/** Each type, our pick with a link to set it up, and what it costs in a year. */
function PicksAndCosts() {
  const cell = 'border-t border-[#C9DCE5] pt-2 align-top'
  const money = `${cell} pl-2 text-right tabular-nums`
  const note = 'block text-[14px] leading-[20px] text-gray-700'
  const amount = (cost: YearlyCost) => (
    <span className={typeof cost === 'number' ? '' : 'text-[14px]'}>{dollars(cost)}</span>
  )
  return (
    <div className={panel}>
      <h3 id="picks-title" className={h3}>
        Our pick for each job, and its yearly cost
      </h3>
      <p className="mt-1 text-[15px] leading-[22px]">
        Press a tool to set it up. Both columns are for the same license, in an ordinary year with
        two people. You pay the public price until the IRS approves you. <strong>N/A</strong> means
        you can&rsquo;t have it before then. <strong>Included</strong> means it comes with your
        Google or Microsoft seats.
      </p>
      <table aria-labelledby="picks-title" className="mt-3 w-full text-[16px] leading-[24px]">
        <thead>
          <tr className="text-[13px] leading-[17px]">
            <th scope="col" className="pb-2 text-left align-bottom">
              Job and pick
            </th>
            <th scope="col" className="w-[64px] pb-2 pl-2 text-right align-bottom">
              Public price
            </th>
            <th scope="col" className="w-[64px] pb-2 pl-2 text-right align-bottom">
              501(c)(3) price
            </th>
          </tr>
        </thead>
        {techTypes.map((type) => (
          <tbody key={type.id}>
            <tr>
              <th scope="rowgroup" className={`${cell} text-left font-[700]`}>
                <a href={`#${type.id}`} className="text-[#1F4E64] underline">
                  {type.short}
                </a>
              </th>
              <td className={money}>{amount(type.yearly.before)}</td>
              <td className={money}>{amount(type.yearly.after)}</td>
            </tr>
            <tr>
              <td
                colSpan={3}
                className={type.yearly.parts ? 'leading-[28px]' : 'pb-2 leading-[28px]'}
              >
                {type.top.map((group, i) => (
                  <Fragment key={group[0]}>
                    {i > 0 ? <span>, </span> : null}
                    {group.map((id, n) => (
                      <Fragment key={id}>
                        {n > 0 ? ' or ' : ''}
                        <PickLink id={id} type={type} />
                      </Fragment>
                    ))}
                  </Fragment>
                ))}
                {type.yearly.license ? (
                  <span className="block text-[14px] leading-[20px] font-[700]">
                    {type.yearly.license}.
                  </span>
                ) : null}
                {type.yearly.note && !type.yearly.parts ? (
                  <span className={note}>{type.yearly.note}</span>
                ) : null}
              </td>
            </tr>
            {type.yearly.parts?.map(({ license, month, year }) => (
              <Fragment key={license}>
                <tr className="text-[14px] leading-[20px]">
                  <td colSpan={3} className="pt-1 font-[700]">
                    {license}
                  </td>
                </tr>
                {[month, year].map((line) =>
                  line ? (
                    <tr key={line.unit} className="text-[14px] leading-[20px]">
                      <th scope="row" className="pl-3 text-left align-top font-[400]">
                        {line.unit}
                      </th>
                      <td className="pl-2 text-right align-top tabular-nums">
                        {dollars(line.before)}
                      </td>
                      <td className="pl-2 text-right align-top tabular-nums">
                        {dollars(line.after)}
                      </td>
                    </tr>
                  ) : null
                )}
              </Fragment>
            ))}
            {type.yearly.note && type.yearly.parts ? (
              <tr>
                <td colSpan={3} className="pt-1 pb-2">
                  <span className={note}>{type.yearly.note}</span>
                </td>
              </tr>
            ) : null}
          </tbody>
        ))}
        <tfoot>
          <tr className="font-[700]">
            <th scope="row" className="border-t-2 border-[#2A6682] pt-2 text-left">
              Total for a year
            </th>
            <td className="border-t-2 border-[#2A6682] pt-2 pl-3 text-right tabular-nums">
              {dollars(yearlyTotal.before)}
            </td>
            <td className="border-t-2 border-[#2A6682] pt-2 pl-3 text-right tabular-nums">
              {dollars(yearlyTotal.after)}
            </td>
          </tr>
        </tfoot>
      </table>
      <p className="mt-3 text-[15px] leading-[22px]">
        <strong>
          Before IRS approval, plan on {dollars(yearlyTotal.before - savedBeforeApproval)}
        </strong>{' '}
        a year. That is with our free spreadsheet for your books, Canva&rsquo;s free plan, the forms
        in your seats instead of monday.com, and the $70 registered agent through us.
      </p>
      <p className="mt-2 text-[15px] leading-[22px]">
        <strong>These are estimates</strong> from January 2027. Tax and your state&rsquo;s own fees
        are extra.
      </p>
      <p className="mt-2 text-[15px] leading-[22px]">
        <strong>With Microsoft instead of Google:</strong> {dollars(yearlyTotalMicrosoft.before)} at
        the public price, and {dollars(yearlyTotalMicrosoft.after)} for a 501(c)(3). That counts
        BoldSign for signing.
      </p>
      <p className="mt-2 text-[15px] leading-[22px]">
        <strong>Always two people:</strong> we require two people with the same license and the same
        admin rights on your AI agent, your Google or Microsoft account, and your password manager.
        If one is locked out, the other gets them back in.
      </p>
      <p className="mt-2 text-[15px] leading-[22px]">
        <strong>To spend less:</strong> use Meta Muse, which is free for both people, and publish a
        phone number you already have.
      </p>
    </div>
  )
}

/** Which tool covers which type, and the specialists that fill what is left. */
function Coverage() {
  const columns = ['AI agent', 'Zeffy', 'Google', 'Microsoft']
  const column = 'w-[38px] sm:w-[76px] px-0 pb-2 text-center align-bottom'
  const cell = 'border-t border-[#C9DCE5] py-1.5 text-center'
  return (
    <div className={panel}>
      <h3 id="coverage-title" className={h3}>
        How the picks cover all {techTypes.length} jobs
      </h3>
      <p className="mt-1 text-[15px] leading-[22px]">
        <span aria-hidden="true" className="text-[#1F4E64]">
          ●
        </span>{' '}
        does the job.{' '}
        <span aria-hidden="true" className="text-[#1F4E64]">
          ○
        </span>{' '}
        helps you do it. The names below a job are the other picks it needs.
      </p>
      <table aria-labelledby="coverage-title" className="mt-3 w-full text-[15px] leading-[20px]">
        <thead>
          <tr className="text-[11px] leading-[14px] sm:text-[13px]">
            <th scope="col" className="pb-2 text-left align-bottom">
              Job
            </th>
            {columns.map((name) => (
              <th key={name} scope="col" className={column}>
                {name === 'Microsoft' ? <>Micro&shy;soft</> : name}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {techTypes.map((type) => {
            const others = specialists(type)
            const agentDoesIt = type.id === 'ai' || type.id === 'website'
            return (
              <tr key={type.id}>
                <th scope="row" className="border-t border-[#C9DCE5] py-1.5 text-left font-[700]">
                  {type.short}
                  {others.length > 0 && type.id !== 'ai' ? (
                    <span className="block text-[13px] leading-[17px] font-[400]">
                      {others.map((id) => tools[id].name).join(', ')}
                    </span>
                  ) : null}
                </th>
                <td className={cell}>
                  <Mark kind={agentDoesIt ? 'does' : 'helps'} />
                </td>
                {suites.map((suite) => {
                  const parts = suite.covers.filter((item) => item.type === type.id)
                  return (
                    <td key={suite.name} className={cell}>
                      {parts.length > 0 ? (
                        <Mark kind={parts.every((item) => item.helps) ? 'helps' : 'does'} />
                      ) : (
                        <span className="sr-only">no</span>
                      )}
                    </td>
                  )
                })}
              </tr>
            )
          })}
        </tbody>
      </table>
    </div>
  )
}

function Mark({ kind }: { kind: 'does' | 'helps' }) {
  return (
    <>
      <span aria-hidden="true" className="text-[20px] leading-[20px] text-[#1F4E64]">
        {kind === 'does' ? '●' : '○'}
      </span>
      <span className="sr-only">{kind === 'does' ? 'does the job' : 'helps'}</span>
    </>
  )
}

/** Everything one tool covers, each part linked to its section. */
function SuiteCards() {
  const chip =
    'inline-block rounded-full border border-[#2A6682] bg-[#F2F8FB] px-3 py-1 text-[14px] leading-[20px] text-[#1F4E64]'
  return (
    <div>
      <h3 className={h3}>What each one covers</h3>
      <div className="mt-3 space-y-4">
        <div className={panel}>
          <h4 className="text-[18px] leading-[26px] font-[700]">AI agent</h4>
          <p className="text-[15px] leading-[22px]">
            It helps with all {techTypes.length} jobs: it builds, maintains, improves and keeps
            track of every change.{' '}
            <a href="#ai" className={link}>
              See how
            </a>
          </p>
        </div>
        {suites.map((suite) => (
          <div key={suite.name} className={panel}>
            <h4 className="text-[18px] leading-[26px] font-[700]">{suite.name}</h4>
            <p className="text-[15px] leading-[22px]">{suite.intro}</p>
            <ul className="mt-2 flex flex-wrap gap-2">
              {suite.covers.map((item) => (
                <li key={item.what}>
                  <a href={`#${item.type}`} className={chip}>
                    {item.what}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  )
}

/** The box at the top: every pick, what it costs and everything it covers. */
export default function AtAGlance() {
  return (
    <section
      aria-labelledby="at-a-glance-title"
      className="rounded-xl border-4 border-[#2A6682] bg-[#F2F8FB] p-3 md:p-6"
    >
      <h2
        id="at-a-glance-title"
        className="font-[var(--font-faustina)] text-[28px] leading-[36px] md:text-[30px] md:leading-[38px]"
      >
        Our picks at a glance
      </h2>
      <div className="mt-4 space-y-5">
        <CostList
          id="once-title"
          title="One-time fees"
          intro="You pay these once, so they are not in the yearly totals below."
          costs={onceFees}
        />
        <PicksAndCosts />
        <CostList
          id="rare-title"
          title="Rarer charity requirements"
          intro="Many charities never pay these, so they are not in the yearly totals above."
          costs={rareCosts}
        />
        <Coverage />
        <SuiteCards />
      </div>
    </section>
  )
}
