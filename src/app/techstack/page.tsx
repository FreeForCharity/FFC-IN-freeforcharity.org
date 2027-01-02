import { pageMetadata } from '@/lib/page-metadata'
import SmartLink from '@/components/ui/SmartLink'
import { adminLinks, ffcAdminUrl } from '@/data/admin-links'
import {
  techTypes,
  toolIndex,
  tools,
  type Guide,
  type Need,
  type TechType,
  type ToolId,
} from '@/data/tech-stack'

export const metadata = pageMetadata({
  title: 'Tech Stack: The Tools We Recommend for Charities',
  description:
    'The tech stack Free For Charity recommends, sorted by type: donations, grants, forms, requests for help, email, newsletters, calendars, volunteers, AI assistants, legal filings, accounting, passwords and websites, with our pick, the cost and a guide for each.',
  canonical: '/techstack/',
})

const h2 = 'font-[var(--font-faustina)] text-[30px] leading-[38px]'
const h3 = 'font-[700] text-[20px] leading-[28px]'
const link = 'text-[#0567B1] underline'

/** Lowers the first letter, unless the sentence opens with a name such as TrustLaw. */
const lowerFirst = (text: string) =>
  /^\w*[a-z][A-Z]/.test(text) ? text : text.charAt(0).toLowerCase() + text.slice(1)

function GuideLink({ guide, tool }: { guide: Guide; tool: string }) {
  const external = !guide.href.startsWith('/')
  return (
    <SmartLink
      href={guide.href}
      className={link}
      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
    >
      {guide.label}
      <span className="sr-only">
        : {tool}
        {external ? ' (opens FFC Admin in a new tab)' : ''}
      </span>
    </SmartLink>
  )
}

function Cost({ id }: { id: ToolId }) {
  const { cost, checked } = tools[id]
  return (
    <>
      {cost}
      {checked ? <span className="text-gray-600"> (checked {checked})</span> : null}
    </>
  )
}

function Guides({ id }: { id: ToolId }) {
  const { name, guides } = tools[id]
  if (guides.length === 0)
    return (
      <>
        We don&rsquo;t have a guide yet.{' '}
        <SmartLink href="/contact-us/" className={link}>
          Ask us
        </SmartLink>{' '}
        and we&rsquo;ll help.
      </>
    )
  return (
    <ul className="inline">
      {guides.map((guide, i) => (
        <li key={guide.href} className="inline">
          {i > 0 ? <span aria-hidden="true"> · </span> : null}
          <GuideLink guide={guide} tool={name} />
        </li>
      ))}
    </ul>
  )
}

function NeedBlock({ item, step }: { item: Need; step?: number }) {
  return (
    <div className="mt-6">
      <h3 className={h3}>
        {step ? `${step}. ` : ''}
        {item.need}
      </h3>

      <div className="mt-3 rounded-lg border-2 border-[#2A6682] bg-[#F2F8FB] p-4 md:p-5">
        <p className="text-[15px] font-[700] text-[#1F4E64]">
          {item.onlyPlace ? (
            'Where to do it'
          ) : item.proposed ? (
            'Our suggestion, not final yet'
          ) : (
            <>
              <span aria-hidden="true">★ </span>Our pick
            </>
          )}
        </p>
        <p className="mt-1 text-[22px] leading-[30px] font-[700]">
          {item.pick.map((id) => tools[id].name).join(item.either ? ' or ' : ' and ')}
        </p>
        <p className="mt-2">{item.why}</p>
        {item.pick.map((id) => (
          <div key={id} className="mt-3 text-[16px] leading-[26px]">
            {item.pick.length > 1 ? <p className="font-[700]">{tools[id].name}</p> : null}
            <p>
              <strong>Cost:</strong> <Cost id={id} />
            </p>
            <div>
              <strong>Guides:</strong> <Guides id={id} />
            </div>
          </div>
        ))}
        {item.askAi ? (
          <div className="mt-4 border-t border-[#2A6682] pt-3 text-[16px] leading-[26px]">
            <p>
              <strong>
                {item.askAiAnywhere ? 'Copy this request:' : 'Ask your AI assistant:'}
              </strong>{' '}
              &ldquo;{item.askAi}&rdquo;
            </p>
            <p>
              <a href="#ai" className={link}>
                Choose an AI assistant
              </a>
            </p>
          </div>
        ) : null}
      </div>

      {item.others ? (
        <div className="mt-4">
          <p className="font-[700]">When to use something else:</p>
          <ul className="mt-2 space-y-3 text-[16px] leading-[26px]">
            {item.others.map(({ tool, when, know }) => (
              <li key={tool} className="border-l-4 border-gray-300 pl-4">
                <p>
                  <strong>{tools[tool].name}</strong> if {lowerFirst(when)}
                </p>
                <p className="text-gray-700">
                  <Cost id={tool} />
                </p>
                {tools[tool].guides.length > 0 ? <Guides id={tool} /> : null}
                {know ? (
                  <>
                    <p className="mt-2 font-[700]">Good to know:</p>
                    <ul className="list-disc pl-6">
                      {know.map((fact) => (
                        <li key={fact}>{fact}</li>
                      ))}
                    </ul>
                  </>
                ) : null}
              </li>
            ))}
          </ul>
        </div>
      ) : null}

      {item.know ? (
        <div className="mt-4">
          <p className="font-[700]">Good to know:</p>
          <ul className="mt-2 list-disc pl-6 space-y-2 text-[16px] leading-[26px]">
            {item.know.map((fact) => (
              <li key={fact}>{fact}</li>
            ))}
          </ul>
        </div>
      ) : null}

      {item.before ? (
        <p className="mt-4 text-[16px] leading-[26px]">
          <strong>What we used before:</strong> {item.before}
        </p>
      ) : null}
    </div>
  )
}

function TypeSection({ type }: { type: TechType }) {
  return (
    <section
      id={type.id}
      aria-labelledby={`${type.id}-title`}
      className="scroll-mt-32 border-t border-gray-300 pt-8 mt-10"
    >
      <h2 id={`${type.id}-title`} className={h2}>
        {type.title}
      </h2>
      <p className="text-[15px] text-gray-600 break-words">
        freeforcharity.org/techstack/{type.id}
      </p>
      {type.intro ? <p className="mt-3">{type.intro}</p> : null}

      {type.needs.map((item, i) => (
        <NeedBlock key={item.need} item={item} step={type.steps ? i + 1 : undefined} />
      ))}

      {type.avoid ? (
        <div className="mt-6">
          <h3 className={h3}>What we don&rsquo;t recommend</h3>
          <ul className="mt-2 list-disc pl-6 space-y-2 text-[16px] leading-[26px]">
            {type.avoid.map(({ what, why }) => (
              <li key={what}>
                <strong>{what}:</strong> {why}
              </li>
            ))}
          </ul>
        </div>
      ) : null}
    </section>
  )
}

export default function TechStack() {
  return (
    <div className="ffc-container py-16">
      <div className="max-w-3xl mx-auto font-[var(--font-lato)] text-[18px] leading-[28px]">
        <h1 className="font-[var(--font-faustina)] text-[36px] leading-[46px] md:text-[48px] md:leading-[60px] mb-6">
          The Free For Charity tech stack
        </h1>
        <p className="mb-4">
          These are the tools we recommend for running a small charity, sorted by what you need to
          do. Our pick comes first. If you already have something that works, you can keep it,
          unless you want a free website from us. Then you agree to use our website, domain and
          email setup, and a few other tools are required. For a 501(c)(3), one is a Zeffy donation
          form. Our application is long for a reason, and you need to complete all of it.{' '}
          <SmartLink href="/getting-started-checklist/" className={link}>
            See what to get ready
          </SmartLink>
          .
        </p>
        <p className="mb-4">
          To add one to your website, open the account with your charity&rsquo;s email address, then
          ask{' '}
          <a href="#ai" className={link}>
            an AI assistant
          </a>{' '}
          to do the rest. You don&rsquo;t need to edit any files. GitHub and Cloudflare are
          different: sign up there as yourself, with your own email.
        </p>
        <p className="mb-4">
          The lines that say &ldquo;Ask your AI assistant&rdquo; are for websites we built. Start
          each one with your website&rsquo;s name on GitHub, such as &ldquo;In
          FreeForCharity/FFC-EX-yourcharity.org&rdquo;. End it with &ldquo;Show me the change, then
          open a pull request. Don&rsquo;t merge it.&rdquo; You read it and press Merge yourself.
        </p>
        <p className="mb-4">
          No website with us yet? You can still use the tools, and we build free websites for small
          US charities.{' '}
          <SmartLink href="/help-for-charities/" className={link}>
            See how to apply
          </SmartLink>{' '}
          before you pay for an AI assistant.
        </p>

        <nav aria-label="Types of tools" className="rounded-lg border border-gray-300 p-4 md:p-5">
          <p className="font-[700]">What do you need?</p>
          <ul className="mt-2 grid grid-cols-1 sm:grid-cols-2 gap-x-6">
            {techTypes.map((type) => (
              <li key={type.id}>
                <a href={`#${type.id}`} className={`${link} inline-block py-1.5`}>
                  {type.title}
                </a>
              </li>
            ))}
            <li>
              <a href="#a-to-z" className={`${link} inline-block py-1.5`}>
                Every tool, A to Z
              </a>
            </li>
          </ul>
        </nav>

        {techTypes.map((type) => (
          <TypeSection key={type.id} type={type} />
        ))}

        <section
          id="a-to-z"
          aria-labelledby="a-to-z-title"
          className="scroll-mt-32 border-t border-gray-300 pt-8 mt-10"
        >
          <h2 id="a-to-z-title" className={h2}>
            Every tool, A to Z
          </h2>
          <ul className="mt-4 space-y-2 text-[16px] leading-[26px]">
            {toolIndex.map((tool) => (
              <li key={tool.id}>
                <strong>{tool.name}:</strong>{' '}
                {tool.types.map((type, i) => (
                  <span key={type.id}>
                    {i > 0 ? ', ' : ''}
                    <a href={`#${type.id}`} className={link}>
                      {type.title}
                    </a>
                  </span>
                ))}
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="about-list-title" className="border-t border-gray-300 pt-8 mt-10">
          <h2 id="about-list-title" className={h2}>
            About this list
          </h2>
          <p className="mt-3">
            We read each price with a date on the company&rsquo;s own website in that month. Prices
            are for the United States and they change, so check before you sign up.
          </p>
          <p className="mt-3">
            We use Zeffy for our own fundraising. GitHub gives us its paid Team plan at no charge,
            and we use Microsoft&rsquo;s offers for nonprofits. Your accounts belong to your
            charity.
          </p>
          <p className="mt-3">
            Want to see how we build and run charity websites?{' '}
            <SmartLink
              href={ffcAdminUrl(adminLinks.techstack.newModel)}
              className={link}
              target="_blank"
              rel="noopener noreferrer"
            >
              Read how FFC runs its own systems
              <span className="sr-only"> (opens FFC Admin in a new tab)</span>
            </SmartLink>
            . If your website is still on WordPress,{' '}
            <SmartLink
              href={ffcAdminUrl(adminLinks.techstack.legacy)}
              className={link}
              target="_blank"
              rel="noopener noreferrer"
            >
              this page covers the older setup
              <span className="sr-only"> (opens FFC Admin in a new tab)</span>
            </SmartLink>
            .
          </p>
          <p className="mt-3">
            Not sure what fits?{' '}
            <SmartLink href="/contact-us/" className={link}>
              Contact us
            </SmartLink>{' '}
            and tell us what you want to do.
          </p>
        </section>
      </div>
    </div>
  )
}
