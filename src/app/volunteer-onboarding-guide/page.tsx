import { pageMetadata } from '@/lib/page-metadata'
import Link from 'next/link'
import AdminGuideLink from '@/components/ui/AdminGuideLink'
import {
  ACCEPT_INVITATION_URL,
  FIRST_GROUP_SENTENCE,
  VOLUNTEER_FORM_URL,
} from '@/data/charity-terms'
import { ffcAdminUrl } from '@/data/admin-links'

export const metadata = pageMetadata({
  title: 'Volunteer Onboarding: Your First Two Weeks',
  description:
    'The technical volunteer ramp-up at Free For Charity: accounts, the repo landscape, how a charity site goes live, communication norms, and your guaranteed first task.',
  canonical: '/volunteer-onboarding-guide/',
})

const h2 =
  'font-[family-name:var(--font-faustina)] text-[26px] leading-[34px] text-[#1D4F68] mt-10 mb-4 md:text-[32px] md:leading-[40px]'

export default function VolunteerOnboardingGuide() {
  return (
    <div className="ffc-container pt-[112px] pb-16 md:pt-[144px]">
      <div className="max-w-4xl mx-auto">
        <h1 className="font-[family-name:var(--font-faustina)] text-[34px] leading-[42px] text-[#1D4F68] mb-6 md:text-[48px] md:leading-[60px]">
          Your First Two Weeks as an FFC Technical Volunteer
        </h1>

        <div className="font-sans text-[18px] leading-[28px] text-[#333] space-y-4 [&_a]:font-bold [&_a]:underline [&_a]:underline-offset-4 [&_a]:focus-visible:outline-2 [&_a]:focus-visible:outline-offset-4 [&_a]:text-[#0567B1] [&_ul]:list-disc [&_ol]:list-decimal [&_li]:pl-1">
          <p>
            Welcome! Your most motivated weeks are your first ones, so this guide gets you from
            &ldquo;accepted&rdquo; to &ldquo;shipped something for a real charity&rdquo; fast. It
            explains how things work; the optional{' '}
            <a href={ffcAdminUrl('/training/')} target="_blank" rel="noopener noreferrer">
              training tracks on FFC Admin
            </a>{' '}
            cover what to learn along the way.
          </p>

          <div className="rounded-xl border border-[#2A6682]/30 bg-[#f4f9fd] p-5">
            <p className="font-bold text-[#1D4F68]">Ready for your first task?</p>
            <p className="mt-2">
              Start on our practice site, review the contribution rules, or bring a question to a
              mentor.
            </p>
            <ul className="mt-3 space-y-2 pl-6">
              <li>
                After your first task there,{' '}
                <a href="https://github.com/FreeForCharity/FFC-IN-Bring-Your-Own-Agent/issues/new?template=join.yml">
                  ask to be cleared for more tasks
                </a>
                . Once we clear you,{' '}
                <a href={ffcAdminUrl('/agentic-os/board/')}>browse the live work board</a>
              </li>
              <li>
                <Link href="/contribute/">Learn how to contribute on GitHub</Link>
              </li>
              <li>
                <Link href="/volunteer-office-hours/">Join weekly volunteer office hours</Link>
              </li>
            </ul>
          </div>

          <h2 className={h2}>Week 1 — accounts and the lay of the land</h2>
          <ul className="space-y-3 pl-6">
            <li>
              <strong>GitHub:</strong> use your own GitHub account, and join our GitHub
              organization. Every volunteer does, even if you never edit a website, because our
              shared task list is there. We also give volunteers access by group, and only members
              can be in one. {FIRST_GROUP_SENTENCE} You gave us your username on the{' '}
              <a href={VOLUNTEER_FORM_URL}>volunteer form</a>, so look for GitHub&rsquo;s email and{' '}
              <a href={`${ACCEPT_INVITATION_URL}#organization`}>accept the invitation</a>. None
              came? Text Clarke at 520-222-8104, or ask at office hours. Joining alone doesn&rsquo;t
              let you change a site: that needs separate approval. Verified trainees may use a
              feature branch in the calendar training repository only after its safeguards and their
              access are confirmed; otherwise use a permitted fork for eligible public tasks, or
              work locally with a mentor. Everything ships through pull requests — nothing lands on{' '}
              <code>main</code> directly.
            </li>
            <li>
              <strong>The repo landscape:</strong> the main site (freeforcharity.org), the charity{' '}
              <em>site templates</em> (single-page and footer-only — the starting point for every
              new charity site), and the automation repo (infrastructure workflows). Each
              repo&rsquo;s README and CONTRIBUTING tell you its rules.
            </li>
            <li>
              <strong>Conventions that reviewers will hold you to:</strong> Conventional Commit
              messages (<code>feat:</code>, <code>fix:</code>, <code>docs:</code>…), kebab-case
              folder names, accessibility checks passing, and CI green before merge.
            </li>
          </ul>

          <AdminGuideLink
            href={ffcAdminUrl('/developer-environment-setup/')}
            label="Developer environment setup on FFC Admin"
            description="Tooling setup (VS Code, Claude Desktop, Codex, Antigravity, Meta Muse), the training tracks, and the contributor ladder are maintained on FFC Admin — the operational source of truth:"
          />

          <h2 className={h2}>How a charity site actually goes live</h2>
          <ol className="space-y-3 pl-6">
            <li>A charity finishes validation and onboarding (a PM owns this).</li>
            <li>The template repo is instantiated for the charity.</li>
            <li>You customize content, imagery, and branding via PRs.</li>
            <li>
              The site deploys automatically to static hosting; DNS points the charity&rsquo;s
              domain at it.
            </li>
            <li>Handoff: the charity learns how to request changes; you may stay its webmaster.</li>
          </ol>

          <h2 className={h2}>Communication norms</h2>
          <ul className="space-y-3 pl-6">
            <li>
              Work coordination happens in GitHub issues — decisions belong in writing, on the
              issue.
            </li>
            <li>
              Say what you&rsquo;re picking up before you start (comment on the issue), and un-claim
              loudly if life happens. Silence is the only real failure mode.
            </li>
            <li>
              Charity contact goes through the PM/coordinator unless you&rsquo;re told otherwise.
            </li>
          </ul>

          <h2 className={h2}>Your guaranteed first task</h2>
          <p>
            Start on our practice site,{' '}
            <a href="https://github.com/FreeForCharity/FFC-EX-makeacalendarinvite.org/issues">
              Make a Calendar Invite
            </a>
            , with an issue labeled <strong>good first issue</strong>, and claim it with a comment
            before you start. After your first task is accepted,{' '}
            <a href="https://github.com/FreeForCharity/FFC-IN-Bring-Your-Own-Agent/issues/new?template=join.yml">
              ask to be cleared for more tasks
            </a>
            . Once we clear you, find more on the{' '}
            <a href={ffcAdminUrl('/agentic-os/board/')}>live work board</a>. The{' '}
            <Link href="/contribute/">contribute page</Link> explains the label convention and links
            to the repos. Aim to prepare one small PR in week one, even a documentation fix. An
            independent maintainer reviews it and decides when it can merge.
          </p>

          <h2 className={h2}>Week 2 — take a real slice</h2>
          <ul className="space-y-3 pl-6">
            <li>Pair with the volunteer who onboarded you on one charity task end-to-end.</li>
            <li>
              Pick your track: webmaster, M365 admin, PM (see{' '}
              <Link href="/volunteer-roles/">volunteer roles</Link>) — and tell us, so training
              (including sponsored certification exams) points the right way.
            </li>
            <li>
              Add yourself where volunteers are credited, if you wish — recognition is opt-in.
            </li>
          </ul>

          <p className="mt-8">
            Stuck on anything — access, tooling, or just &ldquo;what now?&rdquo; —{' '}
            <Link href="/contact-us/">contact us for help</Link>. You can also bring your question
            to our{' '}
            <Link href="/volunteer-office-hours/">
              Free For Charity.org AI Volunteer Office Hours
            </Link>{' '}
            every Wednesday, 7:30–8:30 p.m. Eastern. Unblocking volunteers is the fastest
            charity-serving work we do.
          </p>
        </div>
      </div>
    </div>
  )
}
