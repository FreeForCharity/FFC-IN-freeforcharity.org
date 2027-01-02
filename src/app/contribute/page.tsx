import { pageMetadata } from '@/lib/page-metadata'
import Link from 'next/link'
import { VOLUNTEER_FORM_URL } from '@/data/charity-terms'

export const metadata = pageMetadata({
  title: 'Contribute on GitHub',
  description:
    'Free For Charity is built in the open. Pick up a good-first-issue in our repositories and help charities with a pull request. Join our GitHub organization first.',
  canonical: '/contribute/',
})

const h2 =
  'font-[family-name:var(--font-faustina)] text-[26px] leading-[34px] text-[#1D4F68] mt-10 mb-4 md:text-[32px] md:leading-[40px]'

const repos = [
  {
    name: 'FFC-IN-freeforcharity.org',
    href: 'https://github.com/FreeForCharity/FFC-IN-freeforcharity.org',
    what: 'This website — content, components, accessibility, tests. ',
  },
  {
    name: 'FFC-IN-FFC_Single_Page_Template',
    href: 'https://github.com/FreeForCharity/FFC-IN-FFC_Single_Page_Template',
    what: 'The template every new charity site starts from — improvements here reach every future charity.',
  },
  {
    name: 'FFC-IN-Footer_Only_Template',
    href: 'https://github.com/FreeForCharity/FFC-IN-Footer_Only_Template',
    what: 'The minimal template (team + footer) for charities that just need a presence.',
  },
  {
    name: 'FFC-Cloudflare-Automation',
    href: 'https://github.com/FreeForCharity/FFC-Cloudflare-Automation',
    what: 'Infrastructure automation: DNS, metrics pipelines, operational workflows (PowerShell + GitHub Actions).',
  },
]

export default function Contribute() {
  return (
    <div className="ffc-container pt-[112px] pb-16 md:pt-[144px]">
      <div className="max-w-4xl mx-auto">
        <h1 className="font-[family-name:var(--font-faustina)] text-[34px] leading-[42px] text-[#1D4F68] mb-6 md:text-[48px] md:leading-[60px]">
          Contribute on GitHub — Help Charities With a Pull Request
        </h1>

        <div className="font-sans text-[18px] leading-[28px] text-[#333] space-y-4 [&_a]:font-bold [&_a]:underline [&_a]:underline-offset-4 [&_a]:focus-visible:outline-2 [&_a]:focus-visible:outline-offset-4 [&_a]:text-[#0567B1] [&_ul]:list-disc [&_ol]:list-decimal [&_li]:pl-1">
          <p>
            Everything Free For Charity builds is open source. To help,{' '}
            <a href={VOLUNTEER_FORM_URL} target="_blank" rel="noopener noreferrer">
              sign up on our volunteer form
              <span className="sr-only"> (opens Zeffy in a new tab)</span>
            </a>{' '}
            and join our GitHub organization, which costs nothing. Then open a pull request. The{' '}
            <Link href="/volunteer-onboarding-guide/">onboarding guide</Link> shows how to join.
            Regular contributors can grow into named{' '}
            <Link href="/volunteer-roles/">volunteer roles</Link>, with training and sponsored
            certifications.
          </p>

          <div className="rounded-xl border border-[#2A6682]/30 bg-[#f4f9fd] p-5">
            <p className="font-bold text-[#1D4F68]">Start here</p>
            <ul className="mt-3 space-y-2 pl-6">
              <li>
                <Link href="/volunteer-onboarding-guide/">
                  Read the first-two-weeks onboarding guide
                </Link>{' '}
                if you are new.
              </li>
              <li>
                <Link href="/volunteer-office-hours/">Join weekly volunteer office hours</Link> for
                help with access, AI setup or PR review.
              </li>
              <li>
                After your first task on our practice site,{' '}
                <a href="https://github.com/FreeForCharity/FFC-IN-Bring-Your-Own-Agent/issues/new?template=join.yml">
                  ask to be cleared for more tasks
                </a>
                . Once we clear you,{' '}
                <a href="https://ffcadmin.org/agentic-os/board/">browse the live work board</a> for
                an eligible, unclaimed task.
              </li>
            </ul>
          </div>

          <h2 className={h2}>Our main repositories</h2>
          <p>
            Look around, but don&rsquo;t start here. Your first task is on our practice site, below.
            After that, take only tasks marked for volunteers on the work board.
          </p>
          <ul className="space-y-3 pl-6">
            {repos.map((repo) => (
              <li key={repo.name}>
                <a href={repo.href} target="_blank" rel="noopener noreferrer">
                  <strong className="break-all">{repo.name}</strong>
                </a>{' '}
                — {repo.what}
              </li>
            ))}
          </ul>

          <h2 className={h2}>Finding a first task</h2>
          <p>
            Start on our practice site,{' '}
            <a
              href="https://github.com/FreeForCharity/FFC-EX-makeacalendarinvite.org/issues"
              target="_blank"
              rel="noopener noreferrer"
            >
              Make a Calendar Invite
            </a>
            , with an issue labeled <strong>good first issue</strong>. Before you start, comment
            &ldquo;CLAIM: your GitHub name with your agent, and the date and time in UTC&rdquo;, so
            nobody duplicates your work.
          </p>

          <h2 className={h2}>Have your own AI agent?</h2>
          <p>
            Put it to work for small charities. You run it on your own account, you check what it
            made, and a person here decides what goes in. After your first task on our practice
            site,{' '}
            <a href="https://github.com/FreeForCharity/FFC-IN-Bring-Your-Own-Agent/issues/new?template=join.yml">
              ask to be cleared for more tasks
            </a>
            . Once we clear you, choose an eligible, unclaimed task on the{' '}
            <a
              href="https://ffcadmin.org/agentic-os/board/"
              target="_blank"
              rel="noopener noreferrer"
            >
              live work board
            </a>
            . Access is not granted automatically.{' '}
            <a
              href="https://ffcadmin.org/bring-your-own-agent/"
              target="_blank"
              rel="noopener noreferrer"
            >
              See how bring your own agent works
            </a>
            .
          </p>

          <h2 className={h2}>The house rules (reviewers will check these)</h2>
          <ul className="space-y-3 pl-6">
            <li>
              <strong>Conventional Commits:</strong> <code>feat:</code>, <code>fix:</code>,{' '}
              <code>docs:</code>, <code>test:</code>, <code>chore:</code> prefixes on commit
              messages.
            </li>
            <li>
              <strong>Branch + PR, never direct to main.</strong> Link your PR to its issue
              (&ldquo;Fixes #123&rdquo;).
            </li>
            <li>
              <strong>kebab-case</strong> for all web folder names (SEO + screen-reader friendly).
            </li>
            <li>
              <strong>Accessibility is enforced</strong> — jest-axe and WCAG scans run in CI, and
              PRs that fail them don&rsquo;t merge.
            </li>
            <li>
              <strong>Run the checks</strong> that the repository lists: lint, unit tests, build. If
              your agent works in the cloud, GitHub runs them on your pull request.
            </li>
          </ul>

          <h2 className={h2}>Why this matters</h2>
          <p>
            Sustained contributors climb the{' '}
            <a
              href="https://ffcadmin.org/contributor-ladder/"
              target="_blank"
              rel="noopener noreferrer"
            >
              contributor ladder on FFC Admin
            </a>{' '}
            — the operational portal also covering{' '}
            <a href="https://ffcadmin.org/get-involved/" target="_blank" rel="noopener noreferrer">
              other ways to get involved
            </a>
            .
          </p>
          <p>
            A fix to a shared template ships to every charity built from it; a clearer guide page
            deflects dozens of support conversations. Small PRs here have unusually large blast
            radius — that&rsquo;s the fun of it. See the <Link href="/impact/">impact page</Link>{' '}
            for what the volunteer engine has produced so far.
          </p>

          <p className="mt-8">
            Ready for more than drive-by PRs? The{' '}
            <Link href="/volunteer-onboarding-guide/">volunteer onboarding guide</Link> shows what
            your first two weeks as a regular look like.
          </p>
        </div>
      </div>
    </div>
  )
}
