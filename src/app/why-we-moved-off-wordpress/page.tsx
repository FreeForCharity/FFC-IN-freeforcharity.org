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
    title: 'Still full-featured',
    text: 'Donations, stores, tickets, newsletters, calendars and video all work. Each is built in or run by a service made for it.',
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

const protections: Point[] = [
  {
    title: 'Hosting',
    text: 'We rented the servers and used each host’s control panel to look after files, databases and settings.',
  },
  {
    title: 'WordPress itself',
    text: 'We installed WordPress for each charity and had a routine for keeping it up to date.',
  },
  {
    title: 'Theme',
    text: 'We used Divi as the standard theme, so we had one design tool to learn and update.',
  },
  {
    title: 'Security and speed',
    text: 'We used WPMU DEV’s tools to scan for problems, block attacks, shrink images and warn us when a website went down.',
  },
  {
    title: 'Backups',
    text: 'WPMU DEV made automatic daily backups. Our steps also called for a full backup before any risky change, with a copy kept away from the host.',
  },
  {
    title: 'Who could sign in',
    text: 'Our setup steps gave each website its own admin accounts and passwords, never reused for another charity, and called for two-step sign-in. Volunteers were asked to finish training before getting access.',
  },
]

interface Layer {
  name: string
  then: string
  now: string
}

// Top to bottom: from what visitors use down to what everything rests on.
const layers: Layer[] = [
  {
    name: 'Giving, stores and newsletters',
    then: 'Plugins on the website, or an outside service',
    now: 'Outside services such as Zeffy',
  },
  {
    name: 'Other features',
    then: 'Plugins from many different makers',
    now: 'Built into the pages, or run by an outside service',
  },
  {
    name: 'Design',
    then: 'The Divi theme and page builder',
    now: 'The website’s own pages and styles',
  },
  {
    name: 'Website software',
    then: 'WordPress, with a database and a login page',
    now: 'Finished pages, with no database and no login page',
  },
  {
    name: 'Making changes',
    then: 'Admin accounts on every website',
    now: 'GitHub accounts, with every change recorded',
  },
  {
    name: 'Security and backups',
    then: 'WPMU DEV’s tools, plus backups from the host',
    now: 'Automatic checks on each change, and every past version kept',
  },
  {
    name: 'Server',
    then: 'Rented from several hosting companies',
    now: 'GitHub Pages, with no server for us to look after',
  },
  {
    name: 'Domain settings and https',
    then: 'Our Cloudflare for some, held elsewhere for others',
    now: 'Our Cloudflare, with people you choose as administrators',
  },
  {
    name: 'Email',
    then: 'Microsoft 365 or Google, kept apart from the website',
    now: 'The same as before',
  },
]

const features: Point[] = [
  {
    title: 'Donations',
    text: 'Zeffy is our first choice. Some websites use PayPal, Givebutter, Donorbox or Stripe.',
  },
  {
    title: 'Online stores',
    text: 'Zeffy runs the shop and the checkout. One charity sells its T-shirts this way.',
  },
  {
    title: 'Event tickets, registrations and memberships',
    text: 'Zeffy, with the form on or linked from your website.',
  },
  {
    title: 'Newsletters',
    text: 'A sign-up form on your website, with Zeffy keeping the list and sending the emails.',
  },
  {
    title: 'Contact and other forms',
    text: 'Buttons that email or call you, or a form from Zeffy, Google Forms or Jotform.',
  },
  {
    title: 'Event calendars',
    text: 'Google Calendar on the page, and buttons that add an event to a visitor’s own calendar.',
  },
  {
    title: 'Volunteer sign-ups',
    text: 'Idealist for finding volunteers, and SignUpGenius or SignUp.com for filling shifts.',
  },
  {
    title: 'Video, podcasts and maps',
    text: 'YouTube, podcast apps and Google Maps, shown on or linked from the page.',
  },
  {
    title: 'Pages that update themselves',
    text: 'A scheduled job on GitHub can refresh an events list or a running total with nobody signing in.',
  },
  {
    title: 'Built into the website',
    text: 'Photo galleries, slideshows, PDF downloads, share previews, a cookie notice and your policy pages.',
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
    title: 'Online stores',
    text: 'The shop runs on an outside service such as Zeffy, and you still pack and send the orders yourself.',
  },
  {
    title: 'Member sign-ins and bookings',
    text: 'The website can’t have private pages that members sign in to, or take bookings by itself. If your charity depends on either, tell us before we move your website so we can plan for it.',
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
          several hosting companies. Today most of the websites we support are full-featured static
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

        <h2 className={h2}>What we did to protect the WordPress websites</h2>
        <p className={p}>
          A WordPress website is a stack of separate parts, and each one needs its own updates,
          settings and care. This is what we had in place.
        </p>
        <ul className={ul}>
          {protections.map((point) => (
            <li key={point.title}>
              <strong>{point.title}:</strong> {point.text}
            </li>
          ))}
        </ul>

        <h2 className={h2}>What went wrong before</h2>

        <h3 className={h3}>WordPress websites were broken into</h3>
        <p className={p}>
          In December 2026, while moving websites to GitHub, we found that several WordPress
          websites had been broken into. Most of them were in one shared hosting account. Some were
          filled with thousands of spam posts. At least one had a security plugin running at the
          time.
        </p>
        <p className={p}>
          We don&rsquo;t know how the attackers got in. We do know which risk we couldn&rsquo;t
          fully control: plugins and other add-ons. A plugin runs inside the website, so one that is
          out of date or was never checked can open a way past the protection around it. The copies
          we kept of the old websites mention more than 60 different plugins, and we had not chosen
          all of them ourselves.
        </p>
        <p className={p}>
          WordPress is good software, and many organizations run it safely. But we are a small team
          of volunteers looking after many websites, and when websites share an account, a break-in
          on one puts the others at risk.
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

        <h2 className={h2}>The website then and now</h2>
        <p className={p}>
          Each row is one layer of the website, from what visitors use at the top to what everything
          rests on at the bottom.
        </p>
        <ol className="mb-4 space-y-3">
          {layers.map((layer) => (
            <li
              key={layer.name}
              className="grid grid-cols-2 md:grid-cols-[170px_1fr_1fr] gap-2 md:gap-3 text-[16px] leading-[22px]"
            >
              <p className="col-span-2 md:col-span-1 font-[700] md:self-center">{layer.name}</p>
              <p className="rounded-lg border border-[#C9A37A] bg-[#FBF3EA] p-3">
                <span className="block text-[14px] font-[700] text-[#7A3E00]">Then</span>
                {layer.then}
              </p>
              <p className="rounded-lg border border-[#0567B1] bg-[#EAF4FB] p-3">
                <span className="block text-[14px] font-[700] text-[#045a9b]">Now</span>
                {layer.now}
              </p>
            </li>
          ))}
        </ol>

        <h2 className={h2}>What your website can do now</h2>
        <p className={p}>
          These are not simple websites. In December 2026 we read the code of 78 charity websites we
          run on GitHub Pages, and found all of these in use on at least one of them.
        </p>
        <ul className="mb-4 grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-4">
          {features.map((point) => (
            <li key={point.title} className="border-t border-gray-300 pt-3">
              <strong className="block">{point.title}</strong>
              {point.text}
            </li>
          ))}
        </ul>
        <p className={p}>
          Our{' '}
          <Link href="/website-service-map/" className={link}>
            website service map
          </Link>{' '}
          shows the free, low-cost and paid choices for each feature, which one we recommend and
          why.
        </p>

        <h3 className={`${h3} mt-6`}>How your newsletters are sent as you</h3>
        <p className={p}>
          If you want it, we can set up Zeffy to send newsletters from your own domain, so they
          arrive from your charity&rsquo;s address. We add the records in Cloudflare: three that
          connect Zeffy to your domain, two of which sign each email to show it really came from
          you, and one called DMARC, which tells email providers what to do with messages that fail
          that check.
        </p>

        <h2 className={h2}>Why GitHub Pages</h2>
        <p className={p}>
          A static website is a set of finished pages, and that is what makes it harder to break
          into:
        </p>
        <ul className={ul}>
          <li>There is no WordPress login page for anyone to guess a password on.</li>
          <li>There is no database to fill with spam.</li>
          <li>There are no plugins running on a server, so none can be left out of date there.</li>
          <li>
            Each charity&rsquo;s website is kept separately, and every change is recorded and can be
            undone.
          </li>
        </ul>
        <p className={p}>
          No website is impossible to attack. What matters most now is protecting the GitHub,
          Cloudflare and Zeffy accounts, and choosing outside services with care.
        </p>
        <p className={p}>There are other reasons too:</p>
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
            <strong>Pages are ready before anyone visits.</strong> On December 26, 2026 we ran
            Google&rsquo;s PageSpeed phone test on three WordPress websites and their new copies.
            One showed its main content in 5.6 seconds instead of 13.4. The other two were already
            quick, at about 1.5 seconds, and stayed that way.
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
