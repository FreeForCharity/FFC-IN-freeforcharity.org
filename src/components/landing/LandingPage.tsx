import React from 'react'
import Link from 'next/link'
import SmartLink from '@/components/ui/SmartLink'
import {
  FFC_TEXT_NUMBER,
  VOLUNTEER_FORM_URL,
  VOLUNTEER_NEXT_STEP,
  ffcSmsHref,
} from '@/data/charity-terms'
import { CONVERSION_EVENTS, NOT_A_CONVERSION, conversionAttrs } from '@/lib/analytics-events'

/**
 * Shared design for the recruiting landing pages (volunteer roles, internships).
 * Each page is one data entry: see src/data/volunteer-role-pages.json.
 *
 * Every page signs people up on FFC's Zeffy volunteer form (Clarke,
 * 2027-01-02), then offers an optional second button: an Idealist application,
 * or a text with what the form doesn't ask (`textLabel`). Both are recorded as
 * `volunteer_apply`, told apart by conversion_label, with `trackingId` as the
 * conversion_id. Without `textLabel`, texting is offered only for questions
 * and is not counted as a sign-up.
 */

export interface LandingLink {
  label: string
  /** Root-relative for this site, absolute for anywhere else. */
  href: string
}

export interface LandingSection {
  heading: string
  intro?: string
  items?: string[]
  links?: LandingLink[]
}

export interface LandingStep {
  title: string
  body: string
  link?: LandingLink
}

export interface LandingPageContent {
  /** Typed into the visitor's text message for them; ends where they add their name. */
  textMessage: string
  /** Makes the text a second sign-up button, for details the form doesn't ask for. */
  textLabel?: string
  /** The role to choose on the volunteer form, worded exactly as it is there. */
  formRole: string
  slug: string
  /** Metadata: browser title and search description. */
  title: string
  description: string
  /** Small label above the heading, e.g. "Volunteer role". */
  eyebrow: string
  heading: string
  intro: string
  /** Second sign-up action, shown after the volunteer form. */
  applyUrl?: string
  applyLabel?: string
  /** Shown under the buttons when the application has its own conditions. */
  applyNote?: string
  /** What to do and what happens next; defaults to VOLUNTEER_NEXT_STEP. */
  nextStep?: string
  /** Short facts such as time and skills. */
  facts?: { label: string; value: string }[]
  steps?: { heading: string; items: LandingStep[] }
  sections: LandingSection[]
  /** Rules set by someone else (a university, the military), with their sources. */
  rules?: { heading: string; intro?: string; items: string[]; sources: LandingLink[] }
  faqs: { question: string; answer: string }[]
}

interface LandingPageProps {
  content: LandingPageContent
  /** Stable id reported with every sign-up click, e.g. "web-developer". */
  trackingId: string
  breadcrumb: LandingLink
  /** Headline figures; pass values from src/data/impact.ts, never typed-in numbers. */
  stats?: { value: string; label: string }[]
  /** Extra content between the FAQ and the closing call to action. */
  children?: React.ReactNode
}

const h2 = 'font-[family-name:var(--font-faustina)] text-[30px] leading-[38px] text-[#1D4F68] mb-4'
const body = 'text-[17px] leading-[27px] text-[#333]'
const textLink = 'font-[700] text-[#0567B1] underline underline-offset-4'

function TextLink({ link }: { link: LandingLink }) {
  const external = link.href.startsWith('http')
  return (
    <SmartLink
      href={link.href}
      className={textLink}
      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
    >
      {link.label}
      {external ? <span className="sr-only"> (opens in a new tab)</span> : null}
    </SmartLink>
  )
}

function SignUpActions({
  content,
  trackingId,
}: {
  content: LandingPageContent
  trackingId: string
}) {
  return (
    <div>
      <div className="flex flex-wrap gap-4">
        <a
          href={VOLUNTEER_FORM_URL}
          target="_blank"
          rel="noopener noreferrer"
          {...conversionAttrs(CONVERSION_EVENTS.VOLUNTEER_APPLY, {
            conversion_label: 'Volunteer form',
            conversion_id: trackingId,
          })}
          className="inline-block rounded-md bg-white px-6 py-3 text-[17px] font-[700] text-[#1D4F68] hover:bg-[#e8f3f8]"
        >
          Sign up to volunteer
          <span className="sr-only"> (opens our Zeffy form in a new tab)</span>
        </a>
        {content.textLabel ? (
          <a
            href={ffcSmsHref(content.textMessage)}
            {...conversionAttrs(CONVERSION_EVENTS.VOLUNTEER_APPLY, {
              conversion_label: 'Text FFC',
              conversion_id: trackingId,
            })}
            className="inline-block rounded-md border-2 border-white px-6 py-[10px] text-[17px] font-[700] text-white hover:bg-white/10"
          >
            {content.textLabel}: {FFC_TEXT_NUMBER}
          </a>
        ) : null}
        {content.applyUrl ? (
          <a
            href={content.applyUrl}
            target="_blank"
            rel="noopener noreferrer"
            {...conversionAttrs(CONVERSION_EVENTS.VOLUNTEER_APPLY, {
              conversion_label: content.applyLabel ?? 'Apply on Idealist',
              conversion_id: trackingId,
            })}
            className="inline-block rounded-md border-2 border-white px-6 py-[10px] text-[17px] font-[700] text-white hover:bg-white/10"
          >
            {content.applyLabel ?? 'Apply on Idealist'}
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        ) : null}
      </div>
      <p className="mt-4 max-w-[640px] text-[15px] leading-[23px]">
        On the form, choose <strong>{content.formRole}</strong>.{' '}
        {content.nextStep ?? VOLUNTEER_NEXT_STEP}
      </p>
      {content.applyNote ? (
        <p className="mt-2 max-w-[640px] text-[15px] leading-[23px]">{content.applyNote}</p>
      ) : null}
      {content.textLabel ? null : (
        <p className="mt-2 max-w-[640px] text-[15px] leading-[23px]">
          Have a question first? Text FFC at{' '}
          <a
            href={ffcSmsHref(content.textMessage)}
            data-ffc-conversion={NOT_A_CONVERSION}
            className="font-[700] underline underline-offset-4"
          >
            {FFC_TEXT_NUMBER}
          </a>
          .
        </p>
      )}
    </div>
  )
}

export default function LandingPage({
  content,
  trackingId,
  breadcrumb,
  stats,
  children,
}: LandingPageProps) {
  return (
    <div className="font-sans">
      <div className="bg-[#1D4F68] text-white">
        <div className="ffc-container">
          <div className="mx-auto max-w-4xl pt-[96px] pb-12 md:pt-[130px] md:pb-16">
            <nav aria-label="Breadcrumb" className="mb-6 hidden text-[15px] md:block">
              <ol className="flex flex-wrap gap-2">
                <li>
                  <Link href={breadcrumb.href} className="underline underline-offset-4">
                    {breadcrumb.label}
                  </Link>
                </li>
                <li aria-hidden="true">/</li>
                <li aria-current="page">{content.heading}</li>
              </ol>
            </nav>
            <p className="mb-2 text-[16px] font-[700] text-[#FFD2A1]">{content.eyebrow}</p>
            <h1 className="mb-4 font-[family-name:var(--font-faustina)] text-[34px] leading-[40px] md:text-[52px] md:leading-[60px]">
              {content.heading}
            </h1>
            {/* On phones the buttons come before the intro: the cookie banner covers
                the lower half of the screen on a first visit, and most visitors
                arrive from a phone. */}
            <div className="flex flex-col gap-8">
              <p className="order-2 max-w-[720px] text-[19px] leading-[30px] md:order-1">
                {content.intro}
              </p>
              <div className="order-1 md:order-2">
                <SignUpActions content={content} trackingId={trackingId} />
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="ffc-container">
        <div className="mx-auto max-w-4xl space-y-12 py-12">
          {content.facts?.length ? (
            <dl className="grid gap-x-8 gap-y-4 border-b border-gray-200 pb-8 sm:grid-cols-2">
              {content.facts.map((fact) => (
                <div key={fact.label}>
                  <dt className="text-[15px] font-[700] text-[#A85400]">{fact.label}</dt>
                  <dd className={body}>{fact.value}</dd>
                </div>
              ))}
            </dl>
          ) : null}

          {content.steps ? (
            <section>
              <h2 className={h2}>{content.steps.heading}</h2>
              <ol className="space-y-5">
                {content.steps.items.map((step, i) => (
                  <li key={step.title} className="flex gap-4">
                    <span
                      aria-hidden="true"
                      className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#A85400] font-[700] text-white"
                    >
                      {i + 1}
                    </span>
                    <div>
                      <h3 className="text-[19px] font-[700] leading-[36px]">{step.title}</h3>
                      <p className={body}>
                        {step.body}
                        {step.link ? (
                          <>
                            {' '}
                            <TextLink link={step.link} />
                          </>
                        ) : null}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            </section>
          ) : null}

          {content.sections.map((section) => (
            <section key={section.heading}>
              <h2 className={h2}>{section.heading}</h2>
              {section.intro ? <p className={`${body} mb-4`}>{section.intro}</p> : null}
              {section.items?.length ? (
                <ul className={`${body} list-disc space-y-2 pl-6`}>
                  {section.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              ) : null}
              {section.links?.length ? (
                <ul className={`${body} mt-4 space-y-2`}>
                  {section.links.map((link) => (
                    <li key={link.href}>
                      <TextLink link={link} />
                    </li>
                  ))}
                </ul>
              ) : null}
            </section>
          ))}

          {content.rules ? (
            <section className="rounded-lg border border-[#0567B1]/30 bg-[#f4f9fd] p-6">
              <h2 className={h2}>{content.rules.heading}</h2>
              {content.rules.intro ? <p className={`${body} mb-4`}>{content.rules.intro}</p> : null}
              <ul className={`${body} list-disc space-y-2 pl-6`}>
                {content.rules.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <p className={`${body} mt-4 font-[700]`}>Sources</p>
              <ul className={`${body} space-y-1`}>
                {content.rules.sources.map((source) => (
                  <li key={source.href}>
                    <TextLink link={source} />
                  </li>
                ))}
              </ul>
            </section>
          ) : null}

          {stats?.length ? (
            <section>
              <h2 className={h2}>What you would be part of</h2>
              <dl className="grid gap-6 sm:grid-cols-3">
                {stats.map((stat) => (
                  <div key={stat.label} className="flex flex-col-reverse justify-end">
                    <dt className="text-[16px] leading-[24px] text-[#333]">{stat.label}</dt>
                    <dd className="font-[family-name:var(--font-faustina)] text-[42px] leading-[50px] text-[#A85400]">
                      {stat.value}
                    </dd>
                  </div>
                ))}
              </dl>
              <p className={`${body} mt-4`}>
                <Link href="/how-we-count/" className={textLink}>
                  How we count these numbers
                </Link>
              </p>
            </section>
          ) : null}

          <section>
            <h2 className={h2}>Common questions</h2>
            <div className="divide-y divide-gray-200 border-y border-gray-200">
              {content.faqs.map((faq) => (
                <details key={faq.question} className="faq-details py-4">
                  <summary className="cursor-pointer text-[18px] font-[700] leading-[28px]">
                    {faq.question}
                  </summary>
                  <p className={`${body} pt-2`}>{faq.answer}</p>
                </details>
              ))}
            </div>
          </section>

          {children}
        </div>
      </div>

      <section className="bg-[#1D4F68] text-white">
        <div className="ffc-container">
          <div className="mx-auto max-w-4xl py-12">
            <h2 className="mb-6 font-[family-name:var(--font-faustina)] text-[32px] leading-[40px]">
              Reduce Costs, Increase Impact
            </h2>
            <SignUpActions content={content} trackingId={trackingId} />
          </div>
        </div>
      </section>
    </div>
  )
}
