// The one list of tools Free For Charity recommends. /techstack/ is built from
// it, and the short addresses in public/.htaccess (/techstack/donations and so
// on) use the same type ids.
//
// How to keep it right:
// - Each tool is listed once, with its cost and guides. Needs refer to it by id,
//   so a tool can be the pick for one need and a second choice for another.
// - `checked` is the month the cost was read on the company's own website.
//   Change it whenever you check that cost again.
// - Link only to guides that exist. Leave the list empty when there is none, and
//   the page says so.

import { ffcAdminUrl } from '@/data/admin-links'

export interface Guide {
  label: string
  /** A path on this site, or a full ffcadmin.org address. */
  href: string
}

export interface Tool {
  name: string
  cost: string
  checked?: string
  guides: Guide[]
}

const admin = (label: string, slug: string): Guide => ({
  label,
  href: ffcAdminUrl(`/guides/${slug}/`),
})

const toolList = {
  zeffy: {
    name: 'Zeffy',
    cost: 'No monthly, platform or card fees. Donors can choose to add a contribution to Zeffy.',
    checked: 'December 2026',
    guides: [
      admin('Set up your charity', 'zeffy-organization'),
      admin('Join your charity’s account', 'zeffy'),
      { label: 'Full donations guide', href: '/zeffy-donations-guide/' },
    ],
  },
  'give-lively': {
    name: 'Give Lively',
    cost: 'No monthly fee. Card fees are 2.9% + $0.30, or 2.2% + $0.30 with Stripe’s nonprofit discount.',
    checked: 'December 2026',
    guides: [],
  },
  givebutter: {
    name: 'Givebutter',
    cost: 'No platform fee if donors can tip, or 3% if you turn tips off. Card fees are 2.9% + $0.30.',
    checked: 'December 2026',
    guides: [],
  },
  eventbrite: {
    name: 'Eventbrite',
    cost: 'Free for free events. Paid tickets cost 3.7% + $1.79 each, plus 2.9% for card processing.',
    checked: 'December 2026',
    guides: [],
  },
  square: {
    name: 'Square',
    cost: 'The free plan charges 3.3% + $0.30 for each online payment.',
    checked: 'December 2026',
    guides: [],
  },
  shopify: {
    name: 'Shopify',
    cost: '$39 a month, or $29 a month billed yearly, plus 2.9% + $0.30 for each online sale.',
    checked: 'December 2026',
    guides: [],
  },
  bloomerang: {
    name: 'Bloomerang',
    cost: 'From $40 a month for fundraising and $125 a month for donor records, billed yearly. Its volunteer product starts at $119 a month.',
    checked: 'December 2026',
    guides: [],
  },
  'email-form': {
    name: 'A form that opens the sender’s own email app',
    cost: 'No cost. It is part of your website.',
    guides: [],
  },
  'microsoft-forms': {
    name: 'Microsoft Forms',
    cost: 'Comes with Microsoft 365.',
    guides: [],
  },
  'google-forms': {
    name: 'Google Forms',
    cost: 'Comes with a Google account.',
    guides: [],
  },
  jotform: {
    name: 'Jotform',
    cost: 'Free for 5 forms and 100 answers a month. Bronze is $39 a month, with 50% off for nonprofits.',
    checked: 'December 2026',
    guides: [],
  },
  'microsoft-365': {
    name: 'Microsoft 365 Business Basic',
    cost: 'Free for up to 300 people at eligible nonprofits.',
    checked: 'October 2026',
    guides: [
      admin('Set up your charity', 'microsoft-365-organization'),
      admin('Sign in for the first time', 'microsoft-365-email'),
      { label: 'Full email guide', href: '/m365-email-guide/' },
    ],
  },
  'google-workspace': {
    name: 'Google Workspace for Nonprofits',
    cost: 'Free for up to 2,000 people at eligible nonprofits.',
    checked: 'November 2026',
    guides: [
      admin('Set up your charity', 'google-workspace-organization'),
      admin('Sign in for the first time', 'google-workspace'),
      { label: 'Full Google guide', href: '/google-for-nonprofits-guide/' },
    ],
  },
  'cloud-storage': {
    name: 'OneDrive or Google Drive',
    cost: 'Comes with the email you chose.',
    guides: [
      admin('Set up your charity', 'cloud-storage-organization'),
      admin('Scan and save your own files', 'cloud-storage-scanning'),
    ],
  },
  teams: {
    name: 'Microsoft Teams',
    cost: 'Comes with Microsoft 365. A free personal account is enough to join our calls.',
    guides: [
      admin('Set up your charity', 'microsoft-teams-organization'),
      admin('Set up your own', 'microsoft-teams'),
    ],
  },
  'google-voice': {
    name: 'Google Voice',
    cost: 'A personal number is free in the United States.',
    guides: [admin('Set up a public phone number', 'google-voice')],
  },
  mailchimp: {
    name: 'Mailchimp',
    cost: 'Free up to 250 contacts and 500 emails a month. Essentials starts at $13 a month for the first 12 months, with 15% off for nonprofits.',
    checked: 'December 2026',
    guides: [],
  },
  canva: {
    name: 'Canva',
    cost: 'Canva Pro is free for up to 50 people at eligible nonprofits.',
    checked: 'January 2027',
    guides: [admin('Set up your charity', 'canva-organization'), admin('Set up your own', 'canva')],
  },
  facebook: {
    name: 'Facebook',
    cost: 'A Page is free.',
    guides: [
      admin('Run your charity’s Page', 'facebook-organization'),
      admin('Set up your own', 'facebook'),
    ],
  },
  linkedin: {
    name: 'LinkedIn',
    cost: 'A Page is free.',
    guides: [
      admin('Run your charity’s Page', 'linkedin-organization'),
      admin('Set up your own', 'linkedin'),
    ],
  },
  instagram: {
    name: 'Instagram',
    cost: 'A Professional account is free.',
    guides: [
      admin('Run your charity’s account', 'instagram-organization'),
      admin('Set up your own', 'instagram'),
    ],
  },
  youtube: {
    name: 'YouTube',
    cost: 'No cost.',
    guides: [],
  },
  'google-maps': {
    name: 'Google Maps',
    cost: 'No cost to show a simple map.',
    guides: [],
  },
  'google-calendar': {
    name: 'Google Calendar',
    cost: 'No cost.',
    guides: [],
  },
  bookings: {
    name: 'Microsoft Bookings',
    cost: 'Comes with Microsoft 365 Business Basic.',
    checked: 'December 2026',
    guides: [],
  },
  idealist: {
    name: 'Idealist',
    cost: 'No cost to list volunteer roles.',
    checked: 'October 2026',
    guides: [
      admin('Post your charity’s roles', 'idealist-organization'),
      admin('Set up your own', 'idealist'),
    ],
  },
  signupgenius: {
    name: 'SignUpGenius',
    cost: 'Free with ads.',
    checked: 'December 2026',
    guides: [],
  },
  taproot: {
    name: 'Taproot',
    cost: 'Free for nonprofits.',
    checked: 'January 2027',
    guides: [
      admin('Ask for help as a charity', 'taproot-organization'),
      admin('Set up your own', 'taproot'),
    ],
  },
  claude: {
    name: 'Claude Pro',
    cost: '$20 a month, or $200 for a year. There is also a free plan with lower limits.',
    checked: 'January 2027',
    guides: [
      { label: 'Set up Claude', href: ffcAdminUrl('/developer-environment-setup/claude-desktop/') },
    ],
  },
  codex: {
    name: 'ChatGPT and Codex',
    cost: 'Use the plan you already have.',
    guides: [{ label: 'Set up Codex', href: ffcAdminUrl('/developer-environment-setup/codex/') }],
  },
  gemini: {
    name: 'Gemini and Google Antigravity',
    cost: 'Use the plan you already have.',
    guides: [
      admin('Start with Gemini', 'ai-assistant'),
      {
        label: 'Set up Antigravity',
        href: ffcAdminUrl('/developer-environment-setup/google-antigravity/'),
      },
    ],
  },
  copilot: {
    name: 'GitHub Copilot',
    cost: 'Use the plan you already have.',
    guides: [
      {
        label: 'Set up Copilot in VS Code',
        href: ffcAdminUrl('/developer-environment-setup/vscode/'),
      },
    ],
  },
  candid: {
    name: 'Candid',
    cost: 'No cost for your profile or its seals.',
    checked: 'December 2026',
    guides: [
      admin('Claim your charity’s profile', 'candid-organization'),
      admin('Set up your own', 'candid'),
      { label: 'Full seal guide', href: '/guidestar-guide/' },
    ],
  },
  techsoup: {
    name: 'TechSoup',
    cost: 'Free to join. Some products have a small admin fee.',
    checked: 'January 2027',
    guides: [admin('Get validated', 'techsoup')],
  },
  goodstack: {
    name: 'Goodstack',
    cost: 'No fees for nonprofits.',
    checked: 'January 2027',
    guides: [admin('Get verified', 'goodstack')],
  },
  'google-for-nonprofits': {
    name: 'Google for Nonprofits',
    cost: 'Free for eligible nonprofits, with up to $10,000 a month in search ads.',
    guides: [{ label: 'Full Google guide', href: '/google-for-nonprofits-guide/' }],
  },
  'google-tag-manager': {
    name: 'Google Tag Manager',
    cost: 'No cost.',
    guides: [admin('Set it up', 'google-tag-manager')],
  },
  'google-analytics': {
    name: 'Google Analytics',
    cost: 'No cost.',
    guides: [admin('Set it up', 'google-analytics')],
  },
  'google-search-console': {
    name: 'Google Search Console',
    cost: 'No cost.',
    guides: [admin('Set it up', 'google-search-console')],
  },
  'microsoft-clarity': {
    name: 'Microsoft Clarity',
    cost: 'No cost.',
    guides: [admin('Set it up', 'microsoft-clarity')],
  },
  quickbooks: {
    name: 'QuickBooks Online',
    cost: '$80 a year through TechSoup for the Plus plan, with up to five people.',
    checked: 'January 2027',
    guides: [
      admin('Set up your charity', 'quickbooks-online'),
      admin('Join your charity’s books', 'quickbooks'),
    ],
  },
  wave: {
    name: 'Wave',
    cost: 'The Starter plan is free. Taking card payments costs 2.9% + $0.60 each.',
    checked: 'January 2027',
    guides: [],
  },
  lastpass: {
    name: 'LastPass',
    cost: 'Free for one person on one type of device, computer or phone. Teams is $4.25 a person each month, billed yearly.',
    checked: 'January 2027',
    guides: [
      admin('Share passwords with your team', 'lastpass-organization'),
      admin('Set up your own', 'password-manager'),
    ],
  },
  'google-password-manager': {
    name: 'Google Password Manager, in Chrome',
    cost: 'Comes with Chrome and a Google account.',
    guides: [admin('Set up your own', 'password-manager'), admin('Set up Chrome', 'chrome')],
  },
  'edge-password-manager': {
    name: 'Microsoft Edge’s password manager',
    cost: 'Comes with Edge and a Microsoft account.',
    guides: [admin('Set up your own', 'password-manager'), admin('Set up Edge', 'edge')],
  },
  'google-authenticator': {
    name: 'Google Authenticator',
    cost: 'No cost.',
    guides: [admin('Set up sign-in codes', 'multi-factor-authentication')],
  },
  'microsoft-authenticator': {
    name: 'Microsoft Authenticator',
    cost: 'No cost.',
    guides: [admin('Set up sign-in codes', 'multi-factor-authentication')],
  },
  passkeys: {
    name: 'Passkeys',
    cost: 'No cost. They are built into phones and computers.',
    guides: [admin('Set up passkeys', 'passkeys')],
  },
  'github-pages': {
    name: 'GitHub Pages',
    cost: 'No cost for a website of up to 1 GB.',
    checked: 'October 2026',
    guides: [
      admin('Create a GitHub account', 'github-account'),
      { label: 'Edit your website', href: ffcAdminUrl('/site-owner/') },
      { label: 'Our website templates', href: '/website-templates/' },
    ],
  },
  cloudflare: {
    name: 'Cloudflare',
    cost: 'Domain settings are free. Domains are sold at cost, with no markup.',
    checked: 'December 2026',
    guides: [
      admin('Create a Cloudflare account', 'cloudflare-account'),
      { label: 'How we handle domains', href: '/domains/' },
    ],
  },
} satisfies Record<string, Tool>

export type ToolId = keyof typeof toolList

export const tools: Record<ToolId, Tool> = toolList

export interface Need {
  /** What the charity wants to do. */
  need: string
  /** The pick. More than one means the tools are used together. */
  pick: ToolId[]
  why: string
  /** Other tools, each only for the job it does better. */
  others?: { tool: ToolId; when: string }[]
  /** Something we haven't settled or tested. Shown as not recommended yet. */
  notYet?: string
}

export interface TechType {
  /** Also the short address: freeforcharity.org/techstack/<id>. */
  id: string
  title: string
  intro?: string
  /** True when the needs are steps to do in order. */
  steps?: boolean
  needs: Need[]
  /** What we recommend against, and why. */
  avoid?: { what: string; why: string }[]
}

export const techTypes: TechType[] = [
  {
    id: 'donations',
    title: 'Donations and sales',
    needs: [
      {
        need: 'Take donations, sell tickets, collect dues or run a small shop',
        pick: ['zeffy'],
        why: 'One free account covers them all, and the whole gift reaches your charity.',
        others: [
          {
            tool: 'give-lively',
            when: 'You want people to give by text, or a live total on a screen at an event.',
          },
          { tool: 'givebutter', when: 'You already use it and it works for you.' },
          {
            tool: 'eventbrite',
            when: 'You want strangers to find your event in a public listing.',
          },
          {
            tool: 'square',
            when: 'You also sell in person and want one stock list for both.',
          },
          {
            tool: 'shopify',
            when: 'The shop is a main source of income, with many products and shipping rules.',
          },
          {
            tool: 'bloomerang',
            when: 'You have staff who need detailed donor records, reports and grant tracking.',
          },
        ],
        notYet:
          'A tool for selling online courses. Zeffy can send one file of up to 10 MB with a purchase, but we haven’t picked a tool for paid training. Ask us first.',
      },
    ],
  },
  {
    id: 'forms',
    title: 'Forms',
    intro: 'Every form needs a purpose. Start with what you want the person to ask or tell you.',
    needs: [
      {
        need: 'Let people contact you',
        pick: ['email-form'],
        why: 'The message goes straight from their email to yours, and there is no extra account to look after. Show your email address as text beside it, for people with no email app set up.',
      },
      {
        need: 'Collect answers you need to keep, such as an application or a request for help',
        pick: ['microsoft-forms'],
        why: 'It keeps every answer in one list, in the account your charity already has.',
        others: [
          { tool: 'google-forms', when: 'Your charity’s email is with Google.' },
          {
            tool: 'zeffy',
            when: 'You want volunteer applications or newsletter sign-ups kept with your supporters.',
          },
          {
            tool: 'jotform',
            when: 'You need file uploads, signatures or a long form with steps.',
          },
        ],
      },
    ],
    avoid: [
      {
        what: 'A contact form with no purpose',
        why: 'a bare “send us a message” box doesn’t tell people what you can help with.',
      },
      {
        what: 'An outside form service just for contact',
        why: 'it adds another account between you and the person writing.',
      },
    ],
  },
  {
    id: 'email',
    title: 'Email, files, meetings and phone',
    intro: 'One question decides your email: does your charity already run on Google?',
    needs: [
      {
        need: 'Email at your own domain',
        pick: ['microsoft-365'],
        why: 'If you don’t already run on Google, start here. More of the charities we help use it than any other email.',
        others: [
          {
            tool: 'google-workspace',
            when: 'Your charity already runs on Gmail and Google Docs.',
          },
        ],
      },
      {
        need: 'Keep and share files',
        pick: ['cloud-storage'],
        why: 'Use the one that comes with your email, so files belong to the charity and not to one person.',
      },
      {
        need: 'Meet online',
        pick: ['teams'],
        why: 'It is what we use for our own calls with charities.',
      },
      {
        need: 'A public phone number',
        pick: ['google-voice'],
        why: 'It rings the phone you already carry and gives the charity a number of its own.',
      },
    ],
    avoid: [
      {
        what: 'Running Microsoft and Google email together',
        why: 'mail and files end up split between two places.',
      },
    ],
  },
  {
    id: 'social',
    title: 'Newsletters, design and social media',
    needs: [
      {
        need: 'Send newsletters',
        pick: ['zeffy'],
        why: 'It writes to your donors and supporters without copying lists between tools. You may need to link your charity’s bank account first.',
        others: [
          {
            tool: 'mailchimp',
            when: 'You already use it, or you need more design choices and automatic email series.',
          },
        ],
      },
      {
        need: 'Design flyers, posts and logos',
        pick: ['canva'],
        why: 'Your colors, logo and fonts stay in one place for everyone who helps.',
      },
      {
        need: 'Post news',
        pick: ['facebook', 'linkedin'],
        why: 'Facebook reaches your community. LinkedIn reaches skilled volunteers and businesses.',
        others: [{ tool: 'instagram', when: 'Your work shows best in pictures.' }],
      },
      {
        need: 'Show a video or a map on your website',
        pick: ['youtube', 'google-maps'],
        why: 'Both can sit on your page, and visitors already know them.',
      },
    ],
    avoid: [
      {
        what: 'One shared login for a social account',
        why: 'add each person as an admin instead, so you can remove one without locking out the rest.',
      },
    ],
  },
  {
    id: 'calendar',
    title: 'Calendar and appointments',
    needs: [
      {
        need: 'Show your events on your website',
        pick: ['google-calendar'],
        why: 'You change the calendar once and the website shows it.',
      },
      {
        need: 'Let people book a time',
        pick: ['bookings'],
        why: 'It is part of the free Microsoft email plan.',
        others: [{ tool: 'square', when: 'You charge for appointments.' }],
      },
    ],
  },
  {
    id: 'volunteers',
    title: 'Volunteers',
    needs: [
      {
        need: 'Find new volunteers',
        pick: ['idealist'],
        why: 'It reaches people who are already looking for a cause.',
        others: [
          {
            tool: 'taproot',
            when: 'You need a professional skill, such as marketing or accounting, for one project.',
          },
        ],
      },
      {
        need: 'Take volunteer applications',
        pick: ['zeffy'],
        why: 'It has a volunteer form with roles and questions, and keeps people with your other supporters.',
      },
      {
        need: 'Fill shifts, meals and supplies',
        pick: ['signupgenius'],
        why: 'People choose their own slot from one shared list.',
        others: [
          {
            tool: 'bloomerang',
            when: 'You manage many volunteers and need hours, screening and scheduling together.',
          },
        ],
        notYet:
          'Zeffy for shifts. Its help pages describe shift sign-ups, but we haven’t tested them.',
      },
    ],
    avoid: [
      { what: 'A separate VolunteerMatch account', why: 'VolunteerMatch is now part of Idealist.' },
    ],
  },
  {
    id: 'ai',
    title: 'AI assistants',
    intro: 'One question decides: do you already pay for one? If so, keep it.',
    needs: [
      {
        need: 'Write, plan and update your website with an AI assistant',
        pick: ['claude'],
        why: 'If you have none yet, it is the easiest start for working on an FFC website.',
        others: [
          { tool: 'codex', when: 'You already pay for ChatGPT.' },
          { tool: 'gemini', when: 'You already use Google’s AI.' },
          { tool: 'copilot', when: 'You already use GitHub Copilot.' },
        ],
        notYet:
          'A free pick. We are still comparing what each free plan allows. That includes Meta Muse, whose terms we haven’t read yet.',
      },
    ],
    avoid: [
      {
        what: 'Paid AI seats for the whole charity at the start',
        why: 'personal plans are enough until your team outgrows them.',
      },
    ],
  },
  {
    id: 'trust',
    title: 'Trust and nonprofit discounts',
    intro: 'Do these in order. Each one makes the next easier.',
    steps: true,
    needs: [
      {
        need: 'Show donors and funders who you are',
        pick: ['candid'],
        why: 'Funders look there, and it gives you a seal for your website.',
      },
      {
        need: 'Unlock QuickBooks, Microsoft and Adobe discounts',
        pick: ['techsoup'],
        why: 'It confirms your nonprofit status once, and those companies accept it.',
      },
      {
        need: 'Unlock Canva and Google offers',
        pick: ['goodstack'],
        why: 'Canva and Google use it to confirm your nonprofit status.',
      },
      {
        need: 'Get free search ads',
        pick: ['google-for-nonprofits'],
        why: 'The ads can bring people to your website at no cost.',
      },
    ],
    avoid: [
      {
        what: 'Paying full price for software',
        why: 'check TechSoup and Goodstack for a nonprofit offer first.',
      },
    ],
  },
  {
    id: 'statistics',
    title: 'Visitor statistics',
    intro: 'These four work together. Set them up in this order.',
    steps: true,
    needs: [
      {
        need: 'Hold all of your website’s tracking in one place',
        pick: ['google-tag-manager'],
        why: 'You can add or change the next three without changing the website.',
      },
      {
        need: 'See how many people visit and what they read',
        pick: ['google-analytics'],
        why: 'It gives you numbers to show a board or a funder.',
      },
      {
        need: 'See what people search for to find you',
        pick: ['google-search-console'],
        why: 'It also tells you when Google can’t read one of your pages.',
      },
      {
        need: 'See where people click and get stuck',
        pick: ['microsoft-clarity'],
        why: 'It shows the button nobody finds. Add it once the first three are working.',
      },
    ],
  },
  {
    id: 'accounting',
    title: 'Accounting',
    needs: [
      {
        need: 'Keep your charity’s books',
        pick: ['quickbooks'],
        why: 'It tracks each fund, connects to your bank, and has a low nonprofit price.',
        others: [{ tool: 'wave', when: 'You are very small and can’t pay for software yet.' }],
      },
    ],
    avoid: [
      {
        what: 'Buying QuickBooks directly',
        why: 'get it through TechSoup for the nonprofit price.',
      },
    ],
  },
  {
    id: 'security',
    title: 'Passwords and account safety',
    intro: 'Do all three. Together they stop most break-ins.',
    needs: [
      {
        need: 'Save passwords and share them safely',
        pick: ['lastpass'],
        why: 'It works in every browser and on every phone, and lets a team share a login. Protect it with a long master password you use nowhere else, and with sign-in codes.',
        others: [
          {
            tool: 'google-password-manager',
            when: 'It is just for you, and you use Chrome or an Android phone.',
          },
          { tool: 'edge-password-manager', when: 'It is just for you, and you use Edge.' },
        ],
      },
      {
        need: 'Add a sign-in code to every account',
        pick: ['google-authenticator'],
        why: 'A stolen password is not enough to get in. Save the recovery codes in your password manager.',
        others: [{ tool: 'microsoft-authenticator', when: 'You sign in to Microsoft 365.' }],
      },
      {
        need: 'Sign in without a password where a site offers it',
        pick: ['passkeys'],
        why: 'You use your fingerprint, face or PIN, and a fake website can’t steal it.',
      },
    ],
    avoid: [
      {
        what: 'Sharing passwords by text or in a spreadsheet',
        why: 'you can’t take them back when someone leaves.',
      },
      {
        what: 'Sign-in codes by text message',
        why: 'use an app whenever the site allows it.',
      },
    ],
  },
  {
    id: 'website',
    title: 'Your website and domain',
    intro: 'We set these up for the charities we support, and they work together.',
    needs: [
      {
        need: 'Run your website and its address',
        pick: ['github-pages', 'cloudflare'],
        why: 'There is no hosting bill and no server to look after. GitHub holds the website, and Cloudflare connects your domain to it.',
      },
    ],
    avoid: [
      {
        what: 'A new WordPress website',
        why: 'it needs constant updates to stay safe, so we build new sites without it.',
      },
      {
        what: 'Asking us to host an app',
        why: 'our hosting is for web pages. Keep the app where it runs, and we can link to it.',
      },
    ],
  },
]

/** A to Z, each tool with every type it appears under. */
export const toolIndex = (Object.keys(tools) as ToolId[])
  .map((id) => ({
    id,
    name: tools[id].name,
    types: techTypes.filter((type) =>
      type.needs.some(
        (need) => need.pick.includes(id) || need.others?.some((other) => other.tool === id)
      )
    ),
  }))
  .sort((a, b) => a.name.localeCompare(b.name, 'en'))
