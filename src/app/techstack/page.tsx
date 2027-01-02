import { pageMetadata } from '@/lib/page-metadata'
import SmartLink from '@/components/ui/SmartLink'
import AtAGlance from '@/app/techstack/AtAGlance'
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
    'The tech stack Free For Charity recommends for running a charity, starting with an AI agent: our pick for each job, what it covers, what it costs in a year and how to set it up.',
  canonical: '/techstack/',
})

const h2 = 'font-[var(--font-faustina)] text-[30px] leading-[38px]'
const h3 = 'font-[700] text-[20px] leading-[28px]'
const link = 'text-[#0567B1] underline'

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
        {external ? ' (opens in a new tab)' : ''}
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
        {item.askAi || item.askBrowser ? (
          <div className="mt-4 space-y-3 border-t border-[#2A6682] pt-3 text-[16px] leading-[26px]">
            {item.askAiAnywhere ? <Request where="in any chat" words={item.askAi} /> : null}
            {/* Before the website, because the form or page has to exist first. */}
            <Request where="in the browser on your computer" words={item.askBrowser} />
            {item.askAiAnywhere ? null : <Request where="for your website" words={item.askAi} />}
            <p>
              <a href="#how-to-use-title" className={link}>
                How to use these requests
              </a>
            </p>
          </div>
        ) : null}
      </div>

      {item.know ? (
        <details className="mt-4 rounded-lg border border-gray-300 px-4 py-3 text-[16px] leading-[26px]">
          <summary className="cursor-pointer font-[700]">
            Good to know before you start
            <span className="sr-only">: {item.need}</span>
          </summary>
          <ul className="mt-2 list-disc pl-6 space-y-2">
            {' '}
            {item.know.map((fact) => (
              <li key={fact}>{fact}</li>
            ))}
          </ul>
        </details>
      ) : null}

      {item.backups ? (
        <details className="mt-4 rounded-lg border border-gray-300 px-4 py-3 text-[16px] leading-[26px]">
          <summary className="cursor-pointer font-[700]">
            Backups: talk with us first
            <span className="sr-only">, for: {item.need}</span>
          </summary>
          <p className="mt-2">
            Each of these gives up something that our pick does.{' '}
            <SmartLink href="/contact-us/" className={link}>
              Tell us why you want one
            </SmartLink>{' '}
            before you sign up, or if you already use it.
          </p>
          <ul className="mt-3 space-y-3">
            {item.backups.map(({ tool, giveUp, know }) => (
              <li key={tool} className="border-l-4 border-gray-300 pl-4">
                <p>
                  <strong>{tools[tool].name}:</strong> {giveUp}
                </p>
                <p className="text-gray-700">
                  Cost: <Cost id={tool} />
                </p>
                {tools[tool].guides.length > 0 ? (
                  <div>
                    Guides: <Guides id={tool} />
                  </div>
                ) : null}
                {know ? (
                  <ul className="mt-1 list-disc pl-6">
                    {know.map((fact) => (
                      <li key={fact}>{fact}</li>
                    ))}
                  </ul>
                ) : null}
              </li>
            ))}
          </ul>
        </details>
      ) : null}

      {item.before ? (
        <p className="mt-4 text-[16px] leading-[26px]">
          <strong>What we used before:</strong> {item.before}
        </p>
      ) : null}
    </div>
  )
}

/** Words to copy for the agent, and where it does that work. */
function Request({ where, words }: { where: string; words?: string }) {
  if (!words) return null
  return (
    <p>
      <strong>Ask your AI agent, {where}:</strong> &ldquo;{words}&rdquo;
    </p>
  )
}

/** What the agent does for every other type, so the overlap is plain to see. */
function AgentAcrossTypes() {
  return (
    <div className="mt-8">
      <h3 className={h3}>What an AI agent does for everything else</h3>
      <ul className="mt-3 grid grid-cols-1 gap-x-6 gap-y-3 sm:grid-cols-2">
        <li>
          <strong>It builds:</strong> pages, forms, posts, letters and plans.
        </li>
        <li>
          <strong>It maintains:</strong> dates, prices, names and links that go out of date.
        </li>
        <li>
          <strong>It improves:</strong> it reads your results and tells you what to fix next.
        </li>
        <li>
          <strong>It tracks changes:</strong> every change to your website is kept on GitHub, with
          what changed, when and why.
        </li>
      </ul>
      <dl className="mt-5 text-[16px] leading-[26px]">
        {techTypes
          .filter((type) => type.aiHelps)
          .map((type) => (
            <div key={type.id} className="border-t border-gray-300 py-2 sm:flex sm:gap-4">
              <dt className="shrink-0 font-[700] sm:w-[200px]">
                <a href={`#${type.id}`} className={link}>
                  {type.short}
                </a>
              </dt>
              <dd>{type.aiHelps}</dd>
            </div>
          ))}
      </dl>
    </div>
  )
}

function Warning({ id, title, text, rules, close }: NonNullable<TechType['warning']>) {
  return (
    <div
      id={id}
      className="scroll-mt-32 mt-8 rounded-lg border-2 border-[#9B1C1C] bg-[#FDF3F3] p-4 md:p-5"
    >
      <h3 className={h3}>{title}</h3>
      {text.map((paragraph) => (
        <p key={paragraph} className="mt-3">
          {paragraph}
        </p>
      ))}
      <p className="mt-4 font-[700]">Some of the rules, and who they bind:</p>
      <ul className="mt-2 list-disc space-y-2 pl-6 text-[16px] leading-[26px]">
        {rules.map(({ name, rule, sources }) => (
          <li key={name}>
            <strong>{name}:</strong> {rule}
            {sources.map(({ label, href }) => (
              <span key={href} className="block">
                <SmartLink href={href} className={link} target="_blank" rel="noopener noreferrer">
                  {label}
                  <span className="sr-only"> (opens in a new tab)</span>
                </SmartLink>
              </span>
            ))}
          </li>
        ))}
      </ul>
      <p className="mt-4">{close}</p>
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
      {type.aiHelps ? (
        <p className="mt-3">
          <strong>How your AI agent helps:</strong> {type.aiHelps}
        </p>
      ) : null}

      {type.needs.map((item, i) => (
        <NeedBlock key={item.need} item={item} step={type.steps ? i + 1 : undefined} />
      ))}

      {type.id === 'ai' ? <AgentAcrossTypes /> : null}
      {type.warning ? <Warning {...type.warning} /> : null}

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
        <p className="mb-6">
          Our pick for each part of running a small charity, and it starts with an AI agent.
        </p>

        <AtAGlance />

        <section aria-labelledby="how-to-use-title" className="mt-10">
          <h2 id="how-to-use-title" className={`scroll-mt-32 ${h2}`}>
            How to use this page
          </h2>
          <ul className="mt-3 list-disc space-y-2 pl-6">
            <li>
              <strong>
                Start with the{' '}
                <a href="#ai" className={link}>
                  AI agent
                </a>
                .
              </strong>{' '}
              Open each new account with your charity&rsquo;s email address, then ask the agent to
              add it to your website. GitHub and Cloudflare are different: sign up there as
              yourself.
            </li>
            <li>
              <strong>For your website:</strong> these requests are for websites we built. Start
              with your website&rsquo;s name on GitHub, such as &ldquo;In
              FreeForCharity/FFC-EX-yourcharity.org&rdquo;. End with &ldquo;Test it, show me, and
              merge it when I say yes.&rdquo; Your agent does the work, tests it and puts it live.
              You check what it shows you and say yes. There is no button to press on GitHub.
            </li>
            <li>
              <strong>In the browser on your computer:</strong> these are for work outside GitHub,
              such as a form, a booking page or a discount. Connect your agent to Chrome or Edge on
              your own computer. Claude does this with its browser extension, on a paid plan. It
              matters because many secure sites block an agent that uses its own. You sign in
              yourself, and you do anything that pays, signs or agrees to terms. Change the words in
              capitals first.
            </li>
            <li>
              <strong>Already use something else?</strong>{' '}
              <SmartLink href="/contact-us/" className={link}>
                Talk with us
              </SmartLink>{' '}
              before you change it or pay for more.
            </li>
            <li>
              <strong>Want a free website from us?</strong> Then you use our website, domain and
              email setup, and a few other tools are required. For a 501(c)(3), one is a Zeffy
              donation form. Our application is long for a reason, and you need to complete all of
              it.{' '}
              <SmartLink href="/help-for-charities/" className={link}>
                See how to apply
              </SmartLink>{' '}
              and{' '}
              <SmartLink href="/getting-started-checklist/" className={link}>
                what to get ready
              </SmartLink>
              .
            </li>
          </ul>
        </section>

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
            charity. The one exception is Northwest, if you ask us to set it up under our account.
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
