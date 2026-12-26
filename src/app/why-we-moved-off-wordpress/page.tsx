import { pageMetadata } from '@/lib/page-metadata'
import Link from 'next/link'

export const metadata = pageMetadata({
  title: 'Why We Moved Charity Websites Off WordPress',
  description:
    'Why Free For Charity now runs charity websites on GitHub Pages and manages their domain settings in Cloudflare: what went wrong before, what changes for your charity, and what stays yours.',
  canonical: '/why-we-moved-off-wordpress/',
})

const h2 = 'font-[var(--font-faustina)] text-[32px] leading-[40px] mt-10 mb-4'
const h3 = 'font-[var(--font-faustina)] text-[24px] leading-[32px] mb-2'
const p = 'mb-4'
const ul = 'list-disc pl-6 mb-4 space-y-2'
const link = 'text-[#0567B1] underline'

interface Point {
  title: string
  text: string
}

const inShort: Point[] = [
  {
    title: 'Harder to break into',
    text: 'Your website has no WordPress login, plugins or database for an attacker to get through.',
  },
  {
    title: 'Quicker to fix',
    text: 'If a website has to move, we can point your domain at its new home ourselves.',
  },
  {
    title: 'Free to host',
    text: 'GitHub Pages costs nothing, so donations go to other parts of our work.',
  },
  {
    title: 'Still yours',
    text: 'You keep your name and your content, and you can leave whenever you like.',
  },
]

const limits: Point[] = [
  {
    title: 'Forms',
    text: 'The website can’t receive a form by itself. We use a button that emails or calls you, or a form from an outside service.',
  },
  {
    title: 'Donations',
    text: 'Giving happens through an outside service such as Zeffy, linked from or shown on your website.',
  },
  {
    title: 'Member sign-ins, online stores and bookings',
    text: 'These need a separate service. If your charity depends on one, tell us before we move your website so we can plan for it.',
  },
  {
    title: 'Editing',
    text: 'There is no WordPress dashboard. You send us the change, or someone on your team makes it on GitHub, where it is checked before it goes live.',
  },
]

const asks: Point[] = [
  {
    title: 'Let us manage your domain settings.',
    text: 'You can keep your domain where it is registered and point its name servers to us, or transfer it to us and we pay the renewal.',
  },
  {
    title: 'Tell us before you change anything.',
    text: 'That includes your domain, your email provider and anyone else who works on your website.',
  },
  {
    title: 'Keep two contacts up to date.',
    text: 'When something breaks, we need to reach someone who can say yes that day.',
  },
  {
    title: 'Look at your website now and then.',
    text: 'You know your charity best. If something is missing, wrong or out of date, let us know.',
  },
]

export default function WhyWeMovedOffWordPress() {
  return (
    <div className="ffc-container py-16">
      <div className="max-w-4xl mx-auto font-[var(--font-lato)] text-[18px] leading-[28px]">
        <h1 className="font-[var(--font-faustina)] text-[36px] leading-[46px] md:text-[48px] md:leading-[60px] mb-8">
          Why we moved charity websites off WordPress
        </h1>

        <p className={p}>
          Free For Charity used to run charity websites on WordPress, on servers we rented from
          several hosting companies. Today most of the websites we support are simple, static
          websites on GitHub Pages, and we manage their domain settings in our own Cloudflare
          account.
        </p>
        <p className={p}>
          We began the move because WordPress was costly to host and hard to keep up to date across
          so many websites. In 2026 it became urgent: some websites were broken into, and others
          went offline when a server moved and we had no way to fix them. This page explains what
          happened, what is different now, and what stays yours.
        </p>

        <ul className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-4">
          {inShort.map((point) => (
            <li key={point.title} className="border border-gray-200 rounded-lg p-6">
              <h2 className={h3}>{point.title}</h2>
              <p>{point.text}</p>
            </li>
          ))}
        </ul>

        <h2 className={h2}>What went wrong before</h2>

        <h3 className={h3}>WordPress websites were broken into</h3>
        <p className={p}>
          In December 2026, while moving websites off one shared hosting account, we found that
          several WordPress websites on it had been broken into. Some were filled with thousands of
          spam posts. At least one had a security plugin running at the time.
        </p>
        <p className={p}>
          WordPress is good software, and many organizations run it safely. But every WordPress
          website has a login page, a database, and themes and plugins that need regular updates. We
          are a small team of volunteers looking after many websites, and when websites share an
          account, a break-in on one puts the others at risk.
        </p>

        <h3 className={`${h3} mt-6`}>Servers moved, and we couldn&rsquo;t always follow</h3>
        <p className={p}>
          Every domain has settings, called DNS, that tell browsers which server holds the website.
          When a website moves to a new server, those settings usually have to change too. If they
          don&rsquo;t, visitors see an error even though the website itself is fine.
        </p>
        <ul className={ul}>
          <li>
            <strong>May 2026:</strong> one of our hosting companies moved our websites to a new
            server and began retiring the old address. We updated most of the websites that same
            night. We couldn&rsquo;t change the ones whose domain settings were held by someone
            else.
          </li>
          <li>
            <strong>December 2026:</strong> we moved to a smaller plan at another hosting company,
            and the websites there were given a new address. Some charity websites whose domain
            settings were held outside Free For Charity went offline, and we had to ask their owners
            to make the change.
          </li>
          <li>
            <strong>December 2026:</strong> the company that hosts our own client portal moved it to
            a new server. The portal went down that day, and some of its background jobs, including
            the one that collects emailed support replies, stopped for six days.
          </li>
        </ul>

        <h2 className={h2}>Why GitHub Pages</h2>
        <p className={p}>
          A static website is a set of finished pages. Nothing runs behind them, so there is much
          less to attack, update or repair.
        </p>
        <ul className={ul}>
          <li>
            <strong>It is free.</strong> GitHub Pages hosting costs nothing for websites like yours,
            and GitHub also gives Free For Charity its paid Team plan at no charge. We use GitHub to
            review and test changes before they go live, and to keep a history of every version.
          </li>
          <li>
            <strong>It has a large company behind it.</strong> GitHub is owned by Microsoft, which
            also offers{' '}
            <Link href="/m365-email-guide/" className={link}>
              free email to eligible charities
            </Link>
            . We expect fewer sudden server moves than we had when renting from several hosting
            companies.
          </li>
          <li>
            <strong>It is easier to move again.</strong> No company can promise that it will never
            change, and neither can we. But a static website is only files, so we could put the same
            files on another host without rebuilding it.
          </li>
        </ul>

        <h2 className={h2}>Why we manage your domain settings</h2>
        <p className={p}>
          In the first two cases above, we could see the problem but only someone else could change
          the settings. When your domain&rsquo;s settings are in our Cloudflare account, we can:
        </p>
        <ul className={ul}>
          <li>point your domain at a new server as soon as one changes</li>
          <li>set up the security certificate that gives your website its https address</li>
          <li>keep your email records in place while your website moves</li>
        </ul>
        <p className={p}>
          This does mean trusting us to act quickly and carefully, so we don&rsquo;t keep you out.
          We add the people you choose as{' '}
          <Link href="/domains/" className={link}>
            administrators of your domain
          </Link>
          , using their own free Cloudflare login.
        </p>

        <h2 className={h2}>What a static website can&rsquo;t do by itself</h2>
        <p className={p}>
          There are trade-offs, and we would rather you hear them now than after your website moves.
        </p>
        <ul className={ul}>
          {limits.map((point) => (
            <li key={point.title}>
              <strong>{point.title}:</strong> {point.text}
            </li>
          ))}
        </ul>

        <h2 className={h2}>What stays yours</h2>
        <ul className={ul}>
          <li>
            <strong>Your name.</strong> The right to your domain name belongs to your organization.
            If you leave, we help you transfer it out.
          </li>
          <li>
            <strong>Your content.</strong> Your words, photos and logo are still yours.
          </li>
          <li>
            <strong>A full copy.</strong> Your website&rsquo;s files are kept in a public GitHub
            repository, so you can download all of them whenever you want. Because anyone can see
            those files, please don&rsquo;t send us private information to put on your website.
          </li>
        </ul>

        <h2 className={h2}>What we ask of you</h2>
        <ol className="list-decimal pl-6 mb-4 space-y-2">
          {asks.map((point) => (
            <li key={point.title}>
              <strong>{point.title}</strong> {point.text}
            </li>
          ))}
        </ol>

        <h2 className={h2}>Not everything has moved yet</h2>
        <p className={p}>
          Some charity websites are still on WordPress while we compare the new copy with the old
          one, or wait for a domain change. Our own website is static too, but it still runs on a
          rented server because it shares an address with our client portal.
        </p>
        <p className={p}>
          If your website is waiting to move, or you think something was lost in the move, please{' '}
          <Link href="/contact-us/" className={link}>
            contact us
          </Link>
          . To see how a new website comes together, read{' '}
          <Link href="/why-website-first/" className={link}>
            why we build your website before buying your domain
          </Link>
          .
        </p>

        <p className="mt-8">
          <Link
            href="/help-for-charities/"
            className="inline-block rounded bg-[#0567B1] px-8 py-3 text-[18px] font-[700] text-white transition-colors hover:bg-[#045a9b]"
          >
            Get help for your charity
          </Link>
        </p>
      </div>
    </div>
  )
}
