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
    cost: 'No monthly, platform or card fees. Zeffy fills in a contribution to itself at checkout, and donors can set it to zero.',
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
    cost: 'No fees if donors can tip, or 3% plus 2.9% + $0.30 with tips off. Accounts opened before September 9, 2025 pay card fees until they switch to the new pricing.',
    checked: 'January 2027',
    guides: [],
  },
  eventbrite: {
    name: 'Eventbrite',
    cost: 'Free for free events. Paid tickets cost 3.7% + $1.79 each, plus 2.9% for card processing. Donations through it cost 2.9%.',
    checked: 'January 2027',
    guides: [],
  },
  paypal: {
    name: 'PayPal',
    cost: 'No monthly fee. Gifts cost 1.99% + $0.49 once PayPal confirms you as a charity, and 2.89% + $0.49 until then.',
    checked: 'January 2027',
    guides: [],
  },
  'facebook-giving': {
    name: 'Facebook giving',
    cost: 'No monthly fee. Each gift costs 1.99% + $0.49, which donors can choose to cover.',
    checked: 'January 2027',
    guides: [admin('Run your charity’s Page', 'facebook-organization')],
  },
  donorbox: {
    name: 'Donorbox',
    cost: 'No monthly fee on the Standard plan. It takes 2.95% of each gift, or 3.95% for events and memberships, on top of the card fees.',
    checked: 'January 2027',
    guides: [],
  },
  square: {
    name: 'Square',
    cost: 'The free plan charges 3.3% + $0.30 online and 2.6% + $0.15 in person.',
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
    cost: 'Donor records from $125 a month, billed yearly. Fundraising adds from $40 a month, and its price list says you buy it together with donor records. Its volunteer product starts at $119 a month, also billed yearly.',
    checked: 'December 2026',
    guides: [],
  },
  'email-form': {
    name: 'A form that opens the sender’s own email app',
    cost: 'No cost. It is part of your website.',
    guides: [admin('Add it to your website', 'email-form')],
  },
  'microsoft-forms': {
    name: 'Microsoft Forms',
    cost: 'Comes with Microsoft 365.',
    guides: [admin('Put a form on your website', 'microsoft-forms')],
  },
  'google-forms': {
    name: 'Google Forms',
    cost: 'Comes with a Google account.',
    guides: [admin('Put a form on your website', 'google-forms')],
  },
  jotform: {
    name: 'Jotform',
    cost: 'Free for 5 forms and 100 answers a month. Bronze is $39 a month, with 50% off for nonprofits. Free uploads stop at 100 MB in total, and signatures at 10 a month.',
    checked: 'January 2027',
    guides: [],
  },
  'tawk-to': {
    name: 'Tawk.to',
    cost: 'Free, with no limit on chats or on people answering. The free plan also writes about 33 AI replies a month, or about 100 if you pick one of its cheaper AI models. More AI starts at $29 a month.',
    checked: 'January 2027',
    guides: [],
  },
  livechat: {
    name: 'LiveChat for Nonprofits',
    cost: 'Free for up to 20 people answering, if LiveChat accepts your application.',
    checked: 'January 2027',
    guides: [],
  },
  salesiq: {
    name: 'Zoho SalesIQ',
    cost: 'Free for 3 people answering and 100 chats a month.',
    checked: 'January 2027',
    guides: [],
  },
  'copilot-studio': {
    name: 'Microsoft Copilot Studio',
    cost: '$200 a month, billed yearly ($2,400), for a pack of 25,000 credits each month, or about $0.02 for each AI answer through Microsoft Azure. Advanced models cost far more. The free trial can’t go on a website.',
    checked: 'January 2027',
    guides: [],
  },
  'microsoft-365': {
    name: 'Microsoft 365 Business Basic',
    cost: 'Free at eligible nonprofits for up to 300 paid staff and unpaid leaders, such as your board. Other volunteers can join as guests without a mailbox, or need a paid plan: $2.50 a month each for a small mailbox on the web and phone (the F3 plan), or $3.50 for Business Standard, billed yearly.',
    checked: 'January 2027',
    guides: [
      admin('Set up your charity', 'microsoft-365-organization'),
      admin('Sign in for the first time', 'microsoft-365-email'),
      { label: 'Full email guide', href: '/m365-email-guide/' },
    ],
  },
  'google-workspace': {
    name: 'Google Workspace for Nonprofits',
    cost: 'Free at eligible nonprofits, volunteers included. You join Google for Nonprofits first. New accounts start with up to 300 people.',
    checked: 'December 2026',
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
    cost: 'Comes with Microsoft 365. People you invite can usually join from a link with no account.',
    guides: [
      admin('Set up your charity', 'microsoft-teams-organization'),
      admin('Set up your own', 'microsoft-teams'),
    ],
  },
  'google-voice': {
    name: 'Google Voice',
    cost: 'There is a free number, but Google says that plan is for personal use. Voice Starter is $10 a month for one person, on a personal Gmail account.',
    checked: 'November 2026',
    guides: [admin('Set up a public phone number', 'google-voice')],
  },
  'github-issues': {
    name: 'GitHub Issues',
    cost: 'Free. GitHub calls each task an issue.',
    checked: 'January 2027',
    guides: [
      admin('Share a task list', 'task-list'),
      admin('Create a GitHub account', 'github-account'),
      { label: 'See the tasks on our own sites', href: ffcAdminUrl('/agentic-os/board/') },
    ],
  },
  planner: {
    name: 'Microsoft Planner',
    cost: 'Comes with Microsoft 365 Business Basic.',
    checked: 'January 2027',
    guides: [],
  },
  trello: {
    name: 'Trello',
    cost: 'Free for up to 10 people and 10 boards. Paid plans start at $5 a person each month, billed yearly.',
    checked: 'January 2027',
    guides: [],
  },
  monday: {
    name: 'monday.com',
    cost: 'The first 10 people are free at an approved 501(c)(3), and more are 70% off. It is sold by the year.',
    checked: 'January 2027',
    guides: [],
  },
  docusign: {
    name: 'Docusign',
    cost: 'Free to sign what others send you, and to keep it there. To get other people’s signatures, plan on a paid plan: a new account has only a set number of free sends, and Docusign doesn’t say how many. Nonprofit plans start at $10 a month, billed yearly, to send 5 documents a month.',
    checked: 'January 2027',
    guides: [],
  },
  boldsign: {
    name: 'BoldSign',
    cost: 'Free at verified nonprofits for one person sending up to 50 signature requests a month. Each extra sender is $5 a month.',
    checked: 'January 2027',
    guides: [],
  },
  mailchimp: {
    name: 'Mailchimp',
    cost: 'Free up to 250 contacts and 500 emails a month. Essentials starts at $13 a month for the first 12 months, then costs more. Nonprofits can get 15% off, but ask whether it applies in those 12 months.',
    checked: 'December 2026',
    guides: [],
  },
  canva: {
    name: 'Canva',
    cost: 'Canva Pro is free for up to 50 people at eligible nonprofits. Not approved by the IRS yet? Use its ordinary free plan.',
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
  'meta-business-suite': {
    name: 'Meta Business Suite',
    cost: 'No cost.',
    guides: [admin('Run your charity’s Facebook Page', 'facebook-organization')],
  },
  youtube: {
    name: 'YouTube',
    cost: 'No cost.',
    guides: [admin('Show a video or a map', 'video-and-maps')],
  },
  'google-maps': {
    name: 'Google Maps',
    cost: 'No cost to show a simple map.',
    guides: [admin('Show a video or a map', 'video-and-maps')],
  },
  'google-calendar': {
    name: 'Google Calendar',
    cost: 'No cost. You need a Google account, even if your email is with Microsoft.',
    guides: [
      admin('Show your events', 'google-calendar'),
      admin('Let people book a time', 'appointments'),
    ],
  },
  sociablekit: {
    name: 'SociableKit',
    cost: 'Free for one widget and 2,000 views a month, with its name on it. Someone has to refresh it by hand. Pro is $10 a month.',
    checked: 'January 2027',
    guides: [],
  },
  bookings: {
    name: 'Microsoft Bookings',
    cost: 'Comes with Microsoft 365 Business Basic.',
    checked: 'December 2026',
    guides: [admin('Let people book a time', 'appointments')],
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
    cost: 'Free with ads and no text reminders. Silver, $11.99 a month, takes the ads off one sign-up. Taking them off every sign-up costs $59.99 a month.',
    checked: 'January 2027',
    guides: [admin('Fill volunteer shifts', 'volunteer-shifts')],
  },
  'sterling-volunteers': {
    name: 'Sterling Volunteers',
    cost: 'From $19 a check, or $39 for the fuller one, plus court fees. There is also a one-time setup fee that it doesn’t publish, so ask first.',
    checked: 'January 2027',
    guides: [],
  },
  securesearch: {
    name: 'SecureSearch',
    cost: 'No setup fee, monthly fee or minimum. It says most volunteer checks cost $20 to $60, plus court fees.',
    checked: 'January 2027',
    guides: [],
  },
  checkr: {
    name: 'Checkr',
    cost: 'From $29.99 a check, or $59.99 with county courts, plus court fees. A 501(c)(3) gets 15% off criminal searches.',
    checked: 'January 2027',
    guides: [],
  },
  taproot: {
    name: 'Taproot',
    cost: 'Free for 501(c)(3) nonprofits.',
    checked: 'January 2027',
    guides: [
      admin('Ask for help as a charity', 'taproot-organization'),
      admin('Set up your own', 'taproot'),
    ],
  },
  claude: {
    name: 'Claude Pro',
    cost: '$20 a month, or $200 for a year. The free plan can read your website’s files but not change them. A 501(c)(3) can get the Team plan for $8 a person each month, for two people or more. So two people on Team, $16, cost less than one on Pro.',
    checked: 'January 2027',
    guides: [admin('Set up Claude', 'claude')],
  },
  muse: {
    name: 'Meta Muse',
    cost: 'Free with a usage limit that Meta doesn’t state. Paid plans start at $20 a month.',
    checked: 'January 2027',
    guides: [admin('Set up Meta Muse', 'meta-muse')],
  },
  codex: {
    name: 'ChatGPT and Codex',
    cost: 'The free plan has limited Codex. Plus is $20 a month.',
    checked: 'December 2026',
    guides: [admin('Set up Codex', 'codex')],
  },
  gemini: {
    name: 'Gemini and Google Antigravity',
    cost: 'The Gemini app comes with Google Workspace for Nonprofits. Antigravity has a free plan for computers and phones, with a weekly limit, and it needs a personal Google account.',
    guides: [
      admin('Start with Gemini', 'ai-assistant'),
      admin('Set up Antigravity', 'google-antigravity'),
    ],
  },
  copilot: {
    name: 'GitHub Copilot',
    cost: 'Free for one person, with monthly limits. There is no nonprofit price for the paid plans.',
    guides: [
      admin('Use it on the web or your phone', 'github-copilot'),
      {
        label: 'Use it in a code editor',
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
  'candid-premium': {
    name: 'Candid Premium',
    cost: 'From $1,199 a year. Small charities that earned a Gold seal in 2026 got a free year.',
    checked: 'January 2027',
    guides: [
      admin('Claim your charity’s profile', 'candid-organization'),
      { label: 'Earn the Gold seal', href: '/guidestar-guide/' },
    ],
  },
  grantstation: {
    name: 'GrantStation',
    cost: '$199 a year through TechSoup, for one person.',
    checked: 'January 2027',
    guides: [admin('Join TechSoup first', 'techsoup')],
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
    guides: [
      admin('Join Google for Nonprofits', 'google-for-nonprofits'),
      { label: 'Full Google guide', href: '/google-for-nonprofits-guide/' },
    ],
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
  'irs-990n': {
    name: 'IRS Form 990-N, the e-Postcard',
    cost: 'Free. It takes a few minutes online.',
    guides: [{ label: 'Full filing guide', href: '/irs-990n-filing-guide/' }],
  },
  'irs-ein': {
    name: 'The IRS, on irs.gov',
    cost: 'Free.',
    guides: [{ label: 'Steps to 501(c)(3) status', href: '/pre501c3/help/getting-501c3/' }],
  },
  'wells-fargo': {
    name: 'Wells Fargo',
    cost: 'Initiate Business Checking costs $15 a month, or nothing in a month when it never drops below $2,000. You open it with $25.',
    checked: 'January 2027',
    guides: [],
  },
  'edward-jones': {
    name: 'Edward Jones',
    cost: 'There is no minimum for its Select brokerage account. Buying or selling stock can cost up to 2.5% of the amount, and many funds charge up to 5.75% when you buy.',
    checked: 'January 2027',
    guides: [],
  },
  'irs-1023': {
    name: 'IRS Form 1023-EZ or Form 1023',
    cost: '$275 for Form 1023-EZ, or $600 for Form 1023, paid to the IRS.',
    checked: 'January 2027',
    guides: [{ label: 'Steps to 501(c)(3) status', href: '/pre501c3/help/getting-501c3/' }],
  },
  northwest: {
    name: 'Northwest Registered Agent',
    cost: '$125 a year for each state. The first year is included if Northwest sets up your nonprofit, for $39 plus the state’s fee. Filing your yearly state report is another $100 plus the state’s fee.',
    checked: 'January 2027',
    guides: [
      { label: 'Your state’s filings', href: '/irs-990n-filing-guide/' },
      { label: 'Choosing a mailing address', href: '/501c3/help/mailing-address/' },
    ],
  },
  'ups-store': {
    name: 'A mailbox at The UPS Store',
    cost: 'Each store sets its own price.',
    guides: [{ label: 'Choosing a mailing address', href: '/501c3/help/mailing-address/' }],
  },
  'usps-po-box': {
    name: 'A PO box at the post office',
    cost: 'The smallest size costs $31 to $170 for six months, depending on the post office.',
    checked: 'January 2027',
    guides: [{ label: 'Choosing a mailing address', href: '/501c3/help/mailing-address/' }],
  },
  trustlaw: {
    name: 'TrustLaw',
    cost: 'Free.',
    guides: [],
  },
  'bar-association': {
    name: 'Your local bar association',
    cost: 'Ask. Some have lawyers who help charities free, and some charge for a first talk.',
    guides: [],
  },
  'state-business-office': {
    name: 'Your state’s business office',
    cost: 'Each state sets its own fee. Pennsylvania charges nonprofits nothing for the yearly report.',
    guides: [{ label: 'Find your state’s office', href: '/irs-990n-filing-guide/' }],
  },
  'state-charity-office': {
    name: 'Your state’s charity office',
    cost: 'Each state sets its own fee.',
    guides: [{ label: 'Find your state’s office', href: '/irs-990n-filing-guide/' }],
  },
  quickbooks: {
    name: 'QuickBooks Online',
    cost: '$80 a year through TechSoup for the Plus plan, with up to five people. It is for 501(c)(3) charities with a budget under $10 million.',
    checked: 'January 2027',
    guides: [
      admin('Set up your charity', 'quickbooks-online'),
      admin('Join your charity’s books', 'quickbooks'),
    ],
  },
  wave: {
    name: 'Wave',
    cost: 'The Starter plan is free. Taking card payments costs 2.9% + $0.60 each, or 3.4% + $0.60 for American Express.',
    checked: 'January 2027',
    guides: [],
  },
  lastpass: {
    name: 'LastPass',
    cost: 'Free for one person on one type of device, computer or phone. LastPass Teams is $4.25 a person each month, billed yearly.',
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
    name: 'Microsoft Password Manager, in Edge',
    cost: 'Comes with Edge and a personal Microsoft account, not your charity’s.',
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
      { label: 'Change your website with an AI assistant', href: ffcAdminUrl('/site-owner/') },
      {
        label: 'Requests to copy for common changes',
        href: ffcAdminUrl('/site-owner/common-edits/'),
      },
      { label: 'Our website templates', href: '/website-templates/' },
    ],
  },
  cloudflare: {
    name: 'Cloudflare',
    cost: 'Free for the charities we support. We register your .org, pay for it and look after it, so don’t buy one yourself.',
    checked: 'December 2026',
    guides: [
      admin('Create a Cloudflare account', 'cloudflare-account'),
      { label: 'How we handle domains', href: '/domains/' },
    ],
  },
  azure: {
    name: 'Microsoft Azure',
    cost: '$2,000 in credits each year at a nonprofit that Microsoft has approved. You renew it yourself every year. When the credits run out or the year ends, Microsoft charges the card on the account.',
    checked: 'January 2027',
    guides: [],
  },
  aws: {
    name: 'Amazon Web Services',
    cost: '$1,000 in credits that last 12 months, for a $95 fee through TechSoup. When they run out or expire, Amazon charges the card on the account.',
    checked: 'December 2026',
    guides: [],
  },
  vercel: {
    name: 'Vercel',
    cost: 'The Hobby plan is free, and its terms allow only personal or non-commercial use. Pro is $20 a month for each person who builds.',
    checked: 'January 2027',
    guides: [],
  },
} satisfies Record<string, Tool>

export type ToolId = keyof typeof toolList

export const tools: Record<ToolId, Tool> = toolList

export interface Need {
  /** What the charity wants to do. */
  need: string
  /** The pick. More than one means the tools are used together, or see `either`. */
  pick: ToolId[]
  /** True when the picks are equal and a charity uses only one of them. */
  either?: boolean
  why: string
  /**
   * True until Clarke settles the pick. The page then says "Our suggestion" and
   * that it isn't final, in place of the star.
   */
  proposed?: boolean
  /** True when there is only one place to do it, so there is nothing to pick. */
  onlyPlace?: boolean
  /** Other tools, each only for the job it does better. */
  others?: {
    tool: ToolId
    when: string
    /** What a charity must know before it signs up. */
    know?: string[]
  }[]
  /** What a charity must know about the need itself, whichever tool it uses. */
  know?: string[]
  /**
   * What to ask an AI assistant for, when one can do the job. FFC is
   * AI agent first: never tell people to edit website files by hand.
   */
  askAi?: string
  /** True when `askAi` isn’t about a website, so it works as it stands. */
  askAiAnywhere?: boolean
  /** What FFC used before, and why we changed. Only from our own records. */
  before?: string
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
        why: 'One free account covers them all, the whole gift reaches your charity, and it can email your donors their receipts. You need an EIN and a bank account in the charity’s name, and one leader has to show ID. You can open it before the IRS approves you, and nonprofits that aren’t a 501(c)(3) can use it too. Until the IRS approves you as a 501(c)(3), don’t promise donors a tax deduction.',
        askAi: 'Add our Zeffy donation form to the website. Here is its link.',
        know: [
          'Save a list of your donors every month. In Zeffy, open Contacts, select all and press Export, then do the same in Payments. Keep both files in your charity’s OneDrive or Google Drive. If you ever have to move, you still know who gave.',
          'At an event, take cards by phone with Zeffy’s free Tap to Pay app. There is no card fee and no reader to buy. You need an iPhone XS or newer, or an Android 13 phone that can take card taps.',
        ],
        others: [
          {
            tool: 'give-lively',
            when: 'You are a 501(c)(3) and want people to give by text message.',
            know: [
              'It reviews each application and accepts only groups that fit its progressive values, so apply before you plan around it.',
            ],
          },
          {
            tool: 'paypal',
            when: 'You want a second way to give, for people who use PayPal or Venmo, which Zeffy doesn’t take.',
            know: [
              'You can use it before the IRS approves you, at the higher fee. Once you are approved, ask PayPal to confirm you as a charity. The lower fee isn’t automatic.',
              'Moving to Zeffy? Zeffy can’t take over monthly gifts. Each donor has to stop the old one and start again, so keep the PayPal account open until they have.',
              'Keep Zeffy as your main donate button. Name the second one “Give with PayPal or Venmo” and put it below the first.',
              'PayPal Giving Fund is separate. It passes on gifts made on other websites, Facebook included, and needs no button. It is free to join once you are a 501(c)(3).',
            ],
          },
          {
            tool: 'facebook-giving',
            when: 'You are a 501(c)(3) and want people to give on your Facebook Page or raise money for you there.',
            know: [
              'Join PayPal Giving Fund first. Meta requires it. You need a PayPal business account, your IRS letter and a bank account in the charity’s name.',
              'The money goes to PayPal Giving Fund, which pays you at the end of the month, within 45 days.',
              'PayPal Giving Fund emails the donor the tax receipt, so don’t send a second one. You can still say thank you.',
              'You learn who gave only if they choose to share it, so ask people who want to hear from you to give through Zeffy.',
            ],
          },
          {
            tool: 'donorbox',
            when: 'You already use it for something Zeffy doesn’t have, such as PayPal inside the form, giving by text, or gifts in other currencies.',
            know: [
              'If you use it only for a simple donation form, Zeffy does that with no fee.',
              'Monthly gifts can’t be moved to Zeffy. Each donor has to start again there, so keep the Donorbox account open until they have.',
            ],
          },
          {
            tool: 'givebutter',
            when: 'You ever have to leave Zeffy. It is the one we would move to, and it is fine to stay if you already use it.',
          },
          {
            tool: 'eventbrite',
            when: 'You want strangers to find your event in a public listing.',
          },
          {
            tool: 'square',
            when: 'You often sell in person and need a card reader or a register.',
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
      },
      {
        need: 'Give every donor a receipt',
        pick: ['zeffy'],
        why: 'Receipts are a main reason we move charities to Zeffy. Once it is set up, it emails the donor a tax receipt as soon as the gift comes in. Zelle, Cash App and Venmo don’t do that, so your charity has to write each one.',
        know: [
          'Set it up once. In Zeffy, open Settings, then Organization information, choose your type of nonprofit and enter your EIN. Then edit each form, find its Tax Receipts section and tick “Auto generate & send tax receipts”.',
          'A donor needs a written receipt from your charity to deduct a single gift of $250 or more. An email counts.',
          'A receipt for money shows your charity’s name, the amount, the date and whether the donor got anything in return.',
          'Did a gift come by check, cash, Zelle, Cash App or Venmo? In Zeffy, open Payments, press Add payment, choose Add manually, and tick the tax receipt and email boxes.',
          'Open every payment account in the charity’s name, never in a person’s.',
          'Until the IRS approves you as a 501(c)(3), thank your donors, but don’t call the gift tax-deductible.',
        ],
      },
    ],
  },
  {
    id: 'grants',
    title: 'Grants',
    intro:
      'A grant is money from a foundation, a company or the government for a set purpose. Most foundations give only to charities the IRS has approved as a 501(c)(3).',
    needs: [
      {
        need: 'Find foundations that give to groups like yours',
        pick: ['candid-premium'],
        why: 'It shows who funds charities like yours and what they gave. You need Candid’s Gold seal for our 501(c)(3) application anyway, and Candid has tied a free year to that seal.',
        others: [
          {
            tool: 'grantstation',
            when: 'You have someone whose job is writing grants. It lists state and federal grants too.',
          },
        ],
        know: [
          'If your charity earned its Gold seal between January 5 and December 31, 2026, and its revenue or expenses were under $1 million, Candid says it gives you the year automatically, with two logins. Sign in to Candid to check.',
          'In January 2027, Candid hadn’t posted dates for a 2027 offer. Look at its “Go for Gold” page before you pay.',
          'Candid’s partner locations let you use it free, in person. Its website lists them by area.',
          'An AI assistant can write a first draft of your application. Give it the funder’s questions and your programs page, then check every fact and number yourself.',
          'We can’t support a charity that is primarily funded by federal grants.',
        ],
      },
    ],
    avoid: [
      {
        what: 'Paying someone a share of the grant',
        why: 'the Grant Professionals Association’s code of ethics doesn’t allow it. Pay a grant writer a set fee or a salary instead.',
      },
    ],
  },
  {
    id: 'forms',
    title: 'Contact, forms, signing and chat',
    intro: 'Every form needs a purpose. Start with what you want the person to ask or tell you.',
    needs: [
      {
        need: 'Let people contact you',
        pick: ['email-form'],
        why: 'The message goes straight from their email to yours, and there is no extra account to look after. Show your email address as text beside it, for people with no email app set up.',
        askAi:
          'Add a contact form that opens the visitor’s own email app, with a subject for each reason to write. Show our address as text, and add a button that copies the message.',
      },
      {
        need: 'Collect answers you need to keep, such as a survey or a sign-up',
        pick: ['google-forms', 'microsoft-forms'],
        either: true,
        why: 'Use the one that comes with your charity’s email. Both keep every answer in one list, in an account your charity already has. Ask only for what you need.',
        askAi: 'Add a button that opens our form. Here is its link.',
        know: [
          'If the IRS hasn’t approved you yet, use Google Forms with a free Google account made for the charity.',
          'In Google Forms, people sign in to a Google account before they can attach a file. In Microsoft Forms, people outside your charity can’t attach files at all.',
        ],
        others: [
          {
            tool: 'zeffy',
            when: 'You want volunteer applications or newsletter sign-ups kept with your supporters.',
          },
          {
            tool: 'jotform',
            when: 'Neither one can do it, such as taking files from people with no Google account, or signatures.',
          },
        ],
      },
      {
        need: 'Get documents signed',
        pick: ['boldsign'],
        why: 'It lets a small charity send documents for other people to sign at no cost. They can sign from a phone or computer, with no account.',
        know: [
          'Apply on its nonprofit page with proof of your status, such as your IRS letter. Until it approves you, you can send 25 a month from an email address at your own domain.',
          'Still waiting on the IRS? Use that same free plan. It allows 25 a month from an address at your own domain, or 5 from a personal address such as Gmail. You can apply for the nonprofit plan once your letter comes.',
          'Expect to enter a card when the nonprofit plan starts. It is charged only if you add more senders.',
          'Save signed copies in your own OneDrive or Google Drive.',
          'Some papers still need ink or a notary. Ask whoever will receive it.',
        ],
        others: [
          {
            tool: 'docusign',
            when: 'Someone sends you a Docusign to sign, which is free, or you already pay for it.',
          },
          {
            tool: 'google-workspace',
            when: 'You already pay for its Business Standard plan. Signing is built in there, but not in the free nonprofit plan.',
          },
          {
            tool: 'jotform',
            when: 'Many people sign the same form, such as an event waiver. The free plan stops at 10 signed a month, so check the number first.',
          },
        ],
      },
      {
        need: 'Chat with visitors on your website',
        pick: ['tawk-to'],
        why: 'One free account does it, and you can answer from your phone. Add it only if someone will answer. Set your hours in its Widget Scheduler, and turn on “Widget offline when all agents offline”. Otherwise it can show you as online when nobody is there.',
        askAi: 'Add our Tawk.to chat to the website. Here is the code from our Tawk.to account.',
        others: [
          {
            tool: 'salesiq',
            when: 'You get only a few chats and want it to go offline when everyone is idle. Turn on “Set idle operators as offline”.',
          },
          {
            tool: 'livechat',
            when: 'You can show its banner or link on your home page, and you are not a religious, political, government or professional group, or a school.',
          },
          {
            tool: 'copilot-studio',
            when: 'You have a Microsoft administrator and a budget for an AI helper. It answers from your own pages, but a person can’t join the chat without another paid product.',
          },
        ],
        before:
          'Microsoft’s QnA bot, for several years. It was harder to set up, and Microsoft discontinued it. Copilot Studio is the tool Microsoft offers now.',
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
      {
        what: 'A chat box nobody answers',
        why: 'people expect a reply within minutes. An email address and a phone number serve them better.',
      },
    ],
  },
  {
    id: 'intake',
    title: 'Mission intake',
    intro:
      'This is how people ask for the help your charity gives. Give it its own page, apart from your contact, volunteer and donation forms. Before the form, say who you help, what to have ready and when you’ll answer. If someone may be in danger, put a phone number above everything else, such as 911, 988 or your own line.',
    needs: [
      {
        need: 'Take a simple request for help',
        pick: ['email-form'],
        why: 'The request goes straight to your inbox, and there is no extra account to look after. Show your phone number and hours beside it.',
        askAi:
          'Add a Get help page. Say who we help and what to have ready. Then add a button that opens the visitor’s own email app, with the subject “Request for help” and a short list of what to tell us.',
        know: [
          'The message stays in the person’s sent mail. If someone else reading it could put them in danger, take requests by phone or with a form instead.',
        ],
      },
      {
        need: 'Keep requests in a list and follow up',
        pick: ['google-forms', 'microsoft-forms'],
        either: true,
        why: 'Use the one that comes with your charity’s email. Every request stays in one list your team can see. Choose one person to check it, and say on the page when you’ll answer.',
        askAi:
          'Add a Get help page with a button that opens our form. Here is its link. Say who we help and what to have ready above the button.',
        know: [
          'If the IRS hasn’t approved you yet, use Google Forms with a free Google account made for the charity.',
        ],
      },
      {
        need: 'Take an application with documents',
        pick: ['monday'],
        why: 'Each application becomes an item that your team can assign and follow to the end. People can attach files, and they don’t need an account to apply.',
        askAi:
          'Add an Apply for help page that lists who qualifies and what to have ready, then opens our monday.com form. Here is its link.',
        others: [
          {
            tool: 'google-forms',
            when: 'Your email is with Google, or monday.com can’t approve you, and you only need the form. People sign in to a Google account to attach a file.',
          },
          {
            tool: 'microsoft-forms',
            when: 'Your email is with Microsoft and you only need the form. People outside your charity can’t attach files, so ask them to email their papers to you.',
          },
          {
            tool: 'jotform',
            when: 'People need to attach files, and some of them have no Google account.',
            know: [
              'The free plan holds 100 MB of files in all, so save them to your own storage and clear them out often.',
            ],
          },
        ],
        know: [
          'The free seats need approval. Open an account, then send monday.com’s nonprofit form with your IRS letter. It says the answer usually takes 2 to 3 days.',
          'It turns away some nonprofits, such as schools, hospitals, political groups and fraternal societies.',
          'Don’t use the free seats for medical records. They aren’t covered by monday.com’s health privacy (HIPAA) agreement.',
          'We take our own applications through WHMCS. It was made for web hosting companies, so it suits us and few other charities.',
        ],
      },
      {
        need: 'Let people book a time with you',
        pick: ['bookings'],
        why: 'People pick a free time without calling, and they don’t need an account.',
        askAi:
          'Add a “Book a time” button to our Get help page. Here is the link to our booking page.',
        others: [
          {
            tool: 'google-calendar',
            when: 'Your charity’s email is with Google, or the IRS hasn’t approved you yet. A free Google account has its own booking page.',
          },
        ],
      },
    ],
    avoid: [
      {
        what: 'Asking for ID numbers, health details or immigration status on a simple form',
        why: 'you would have to protect them, and you rarely need them to call someone back.',
      },
      {
        what: 'Sending people who need help to your general contact or volunteer form',
        why: 'nothing there tells them that it is the right place.',
      },
    ],
  },
  {
    id: 'email',
    title: 'Email, files, tasks, meetings and phone',
    intro:
      'Free email at your own domain needs IRS approval as a 501(c)(3). Until then, use a free Gmail or Outlook.com address made for the charity. After that, one question decides your email: will volunteers who aren’t on your board need their own mailbox? If so, use Google, because Microsoft charges for theirs. Your domain is your website’s address, such as yourcharity.org. You need a live website and a domain first. If we build your website, we register your .org and pay for it, so don’t buy one.',
    needs: [
      {
        need: 'Email at your own domain',
        pick: ['microsoft-365'],
        why: 'Start here if only your board and paid staff need mailboxes. It comes with Outlook, Word and Excel on the web.',
        others: [
          {
            tool: 'google-workspace',
            when: 'You already run on Gmail, or other volunteers need free mailboxes too.',
          },
        ],
        know: [
          'Still waiting for the IRS? Once your domain is live, we can forward info@ at your domain to your free Gmail or Outlook.com address. Your replies still come from that free address. It is temporary, and only for groups that aren’t a 501(c)(3) yet. Once you are approved, you must apply for Microsoft or Google nonprofit email.',
          'Turned down by Microsoft or Google? In the US, both free plans are for 501(c)(3) charities. A nonprofit with another 501(c) number can’t get them, and neither can a school. A free Google account, Zeffy, GitHub and Meta Muse don’t ask for 501(c)(3) status.',
        ],
      },
      {
        need: 'Keep and share files',
        pick: ['cloud-storage'],
        why: 'Use the one that comes with your email, so files belong to the charity and not to one person.',
      },
      {
        need: 'Share a task list',
        pick: ['github-issues'],
        why: 'GitHub is the free website where we keep your site’s files and tasks. We keep our own tasks there too, and every website we build comes with a list. People and AI assistants work from the same one, so you can ask your assistant to add or sort tasks. If it can’t close one, you can.',
        askAi:
          'Look at the open issues for our website on GitHub and tell me what is waiting. Then add one: WHAT WE NEED.',
        know: [
          'Most of these lists are public. Never put a name, a health or money detail, or anything else about the people you help in a task.',
          'If you manage your website with us, you can add, sort, assign and close its tasks. Anyone with a GitHub account can add a task or a comment.',
          'Do you volunteer with us? Every volunteer joins our GitHub organization, even if you never edit a website, because our own task list is there.',
          'Claude, Codex and Meta Muse have all added tasks to our lists. GitHub Copilot can too, and so can Google Antigravity, with more setup. Claude needs a paid plan for this. The Gemini app can’t do it.',
          'No website with us? You can make a free private list on GitHub and invite your helpers.',
        ],
        others: [
          {
            tool: 'planner',
            when: 'Your tasks hold private details, or your team already works in Microsoft 365.',
            know: [
              'Helpers outside your charity can join as guests. They get no email when you give them a task, so tell them yourself.',
            ],
          },
          {
            tool: 'google-workspace',
            when: 'Your charity’s email is with Google. Keep one shared Google Sheet, or assign tasks inside a Google Doc to people with an account at your charity.',
          },
          {
            tool: 'trello',
            when: 'Most of your helpers are outside your charity’s email, and there are 10 of you or fewer.',
          },
          {
            tool: 'monday',
            when: 'You already use it for applications (see Mission intake), or you want charts and automatic steps. The free seats need approval, and you renew your nonprofit status with it every year.',
          },
        ],
      },
      {
        need: 'Meet online',
        pick: ['teams'],
        why: 'It comes with Microsoft 365, and we use it for our own calls with charities. If your email is with Google, use Google Meet, which comes with it.',
      },
      {
        need: 'A public phone number',
        pick: ['google-voice'],
        why: 'It rings the phone you already carry, so you don’t have to publish your own number.',
        know: [
          'Microsoft’s nonprofit application doesn’t accept a Google Voice number. Give it an ordinary phone number.',
          'It isn’t made for texting a whole list.',
        ],
      },
    ],
    avoid: [
      {
        what: 'Running Microsoft and Google email together',
        why: 'mail and files end up split between two places. Pick one for the whole charity.',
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
        why: 'It emails your donors and supporters without copying lists between tools. Link your charity’s bank account and verify your email first.',
        askAi: 'Add our Zeffy newsletter sign-up to the website. Here is its link.',
        others: [
          {
            tool: 'mailchimp',
            when: 'You already use it, or you will pay for more automatic emails than Zeffy sends.',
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
        why: 'Facebook reaches your community. LinkedIn reaches skilled volunteers and businesses. Our website application asks for both.',
        others: [{ tool: 'instagram', when: 'Your work shows best in pictures.' }],
      },
      {
        need: 'Write your posts and schedule them',
        pick: ['muse', 'canva'],
        why: 'Meta Muse helps you write the posts. Canva turns them into designs and posts them for you on the day and time you pick.',
        askAi:
          'Write three short posts for our charity’s Facebook and LinkedIn Pages about OUR NEWS. Ask me for any fact you need, and don’t make anything up. Keep each one under 80 words.',
        askAiAnywhere: true,
        know: [
          'Scheduling isn’t in Canva’s ordinary free plan. It comes with Canva for Nonprofits, which is free once the IRS approves you.',
          'Canva can schedule to Facebook Pages, LinkedIn Pages and Instagram, among others. It can’t post to a personal Facebook profile.',
          'On your Canva team, only administrators and brand designers can schedule.',
          'For Instagram, you need an Instagram Business account and a computer, not a phone.',
          'Read every post yourself before you schedule it. Get a yes from anyone you name or show.',
        ],
        others: [
          {
            tool: 'meta-business-suite',
            when: 'You are still waiting on the IRS. It schedules posts to Facebook and Instagram only, so post to LinkedIn yourself.',
          },
        ],
        before:
          'SocialPilot, for several years. It is a paid tool, and Canva is free for approved charities.',
      },
      {
        need: 'Show a video or a map on your website',
        pick: ['youtube', 'google-maps'],
        why: 'Both can sit on your page, and visitors already know them.',
        askAi: 'Show this video on our home page, and a map of our address on the contact page.',
      },
    ],
    avoid: [
      {
        what: 'One shared login for a social account',
        why: 'give each person their own access instead, with two or three trusted admins. Then you can remove one without locking out the rest.',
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
        why: 'You change the calendar once and the website shows it. The calendar has to be public, so leave out private names, phone numbers and home addresses.',
        askAi: 'Show our public Google Calendar on the events page. Here is its embed code.',
        others: [{ tool: 'sociablekit', when: 'Your events are already on your Facebook Page.' }],
      },
      {
        need: 'Let people book a time',
        pick: ['bookings'],
        why: 'It is part of Microsoft 365 Business Basic, and visitors don’t need an account. It can’t take payments.',
        askAi: 'Add a button that opens our booking page. Here is its link.',
        others: [
          {
            tool: 'google-calendar',
            when: 'Your charity’s email is with Google, or the IRS hasn’t approved you yet. A free Google account has its own booking page.',
          },
          { tool: 'square', when: 'You charge for appointments.' },
        ],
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
        why: 'It reaches people who are already looking for a cause. A 501(c)(3) needs its page there before it applies to us for a website.',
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
        askAi: 'Add our Zeffy volunteer form to the volunteer page. Here is its link.',
      },
      {
        need: 'Fill shifts, meals and supplies',
        pick: ['signupgenius'],
        why: 'People choose their own slot from one shared list.',
        askAi: 'Add a button that opens our SignUpGenius list. Here is its link.',
        others: [
          {
            tool: 'bloomerang',
            when: 'You manage many volunteers and need hours, screening and scheduling together.',
          },
        ],
      },
      {
        need: 'Run background checks',
        pick: ['sterling-volunteers'],
        why: 'It is made for volunteers. They can pay all or part of the cost, and share one check with other charities. Ask your state first, because it may require its own fingerprint check for some volunteers, and a company’s search doesn’t replace that.',
        others: [
          {
            tool: 'securesearch',
            when: 'You check only a few people a year and want no setup fee.',
          },
          { tool: 'checkr', when: 'You also check paid staff.' },
        ],
        know: [
          'Tell the person in a separate written notice, and get their written permission, before any check. Before you turn someone down because of it, give them a copy and time to answer.',
          'A cheap “instant” search misses records. Ask which county courts are included.',
          'Keep reports where only one or two people can open them. For paid staff, US rules say to keep hiring records for at least a year. Ask the company how long to keep a volunteer’s, then destroy them securely.',
        ],
      },
    ],
    avoid: [
      { what: 'A separate VolunteerMatch account', why: 'VolunteerMatch is now part of Idealist.' },
    ],
  },
  {
    id: 'ai',
    title: 'AI assistants',
    intro:
      'We work AI agent first: you ask for a change to your website, the assistant makes it, and you read it and approve it. One question decides which to use: do you already pay for one? If so, keep it.',
    needs: [
      {
        need: 'Write, plan and update your website with an AI assistant',
        pick: ['claude'],
        why: 'If you have none yet, start here, because our website guides are written for it. Changing your website with it needs a paid plan. If you don’t want to pay, or you only have a phone, use Meta Muse, next.',
        know: [
          'These can change a website we built for you. Don’t pay for one until you have a website with us.',
          'To change your website with any of these, accept our GitHub invitation to your website’s files. You don’t need to join our GitHub organization unless you also volunteer.',
          'Keep passwords, private messages and donor details out of every AI tool.',
        ],
        others: [
          { tool: 'codex', when: 'You already pay for ChatGPT.' },
          {
            tool: 'gemini',
            when: 'You already use Google’s AI.',
            know: [
              'The Gemini app can’t change your website. Google Antigravity can, on a computer. It also has a web version and a phone app, which we haven’t tested on our websites yet.',
            ],
          },
          {
            tool: 'copilot',
            when: 'You are happy working in a code editor and want a free plan. To change your website from its web page or your phone, plan on a paid plan, from $10 a month. GitHub’s pages disagree on whether the free plan can, so try it first.',
          },
        ],
      },
      {
        need: 'Do the same for free',
        pick: ['muse'],
        why: 'It is one of the few free assistants that can change your website. Its free plan connects to GitHub and can use a web browser.',
        know: [
          'You must be 18 or older, and you sign in with a Meta account.',
          'Meta uses your chats to train its AI unless you turn that off in Settings, under Data controls.',
          'It can share a summary of your interests with your Facebook and Instagram accounts. To stop that, disconnect the Interests Connector in Settings, under Connectors.',
          'Meta says you are responsible for what it does for you. You can set it to ask before each action.',
          'Muse’s terms say that Meta may monitor, log and review what Muse does.',
          'Its terms also say that Muse gives no professional advice, such as legal, medical, financial or tax advice.',
        ],
      },
    ],
    avoid: [
      {
        what: 'Editing website files by hand',
        why: 'ask your AI assistant for the change instead. You don’t need to know any code.',
      },
      {
        what: 'Letting your AI assistant build you an app',
        why: 'it is usually a shortcut that turns out badly. Tell it what you need to get done, and ask which tool on this page does it. See “Run an app, only when no tool will do” under Your website and domain.',
      },
      {
        what: 'Paid AI seats for the whole charity at the start',
        why: 'start with one or two people, and check the nonprofit price first.',
      },
    ],
  },
  {
    id: 'trust',
    title: 'Trust and nonprofit discounts',
    intro:
      'All four need the IRS to approve you first. We require two of them from every 501(c)(3): Candid’s Gold seal, and TechSoup, because that is how you get QuickBooks. The other two open offers your charity can use.',
    steps: true,
    needs: [
      {
        need: 'Show donors and funders who you are',
        pick: ['candid'],
        why: 'Funders look there, and it gives you a seal for your website. You need its Gold seal before you apply to us as a 501(c)(3). A new charity with no money in or out yet can report 0.',
        askAi: 'Add our Candid seal to the footer. Here is the code from our Candid profile.',
      },
      {
        need: 'Get QuickBooks and other software at a discount',
        pick: ['techsoup'],
        why: 'We require it, because it is how you get QuickBooks, the accounting software we use. QuickBooks costs $80 a year there.',
        know: [
          'You can join while you wait for the IRS, but TechSoup gives you no offers until you are approved.',
          'Microsoft no longer uses TechSoup to confirm your status.',
        ],
      },
      {
        need: 'Unlock Google, Microsoft, Canva and Adobe offers',
        pick: ['goodstack'],
        why: 'These companies use it to confirm your nonprofit status. You still apply to each one.',
      },
      {
        need: 'Get Google’s free email and search ads',
        pick: ['google-for-nonprofits'],
        why: 'The ads are free, but someone has to look after them every month to keep them.',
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
    id: 'legal',
    title: 'Legal services and entity management',
    intro:
      'This covers forming your charity, its bank account, its core documents, its yearly filings, its address and legal help. Put the yearly dates on your charity’s calendar.',
    needs: [
      {
        need: 'Form your nonprofit with your state',
        pick: ['northwest'],
        why: 'It files the papers that create your nonprofit corporation, and takes your legal and state mail after that. It also keeps a board member’s home address off the public record. It is what we use ourselves.',
        others: [
          {
            tool: 'state-business-office',
            when: 'You would rather fill in the forms yourself and pay only the state’s fee.',
          },
        ],
        know: ['We can help you set this up. Ask us on our contact page.'],
      },
      {
        need: 'Get your charity’s tax number (EIN)',
        pick: ['irs-ein'],
        onlyPlace: true,
        why: 'You need it for a bank account, for Zeffy and for your IRS application. Form your nonprofit with the state first. Then it takes minutes on irs.gov.',
        know: [
          'The IRS asks for the Social Security number or ITIN of the leader in charge. Type it only on irs.gov.',
          'When that leader changes, tell the IRS within 60 days on Form 8822-B. It is free.',
        ],
      },
      {
        need: 'Open a bank account in the charity’s name',
        pick: ['wells-fargo'],
        why: 'Keep the charity’s money apart from your own from the first gift. Zeffy pays your donations into this account.',
        know: [
          'Bring your articles of incorporation, proof that you are a nonprofit, and two kinds of ID for each person on the account. Wells Fargo prefers that everyone comes together.',
          'If you can’t keep $2,000 in it, ask about the fee before you open it. A local bank or credit union may have a free account for nonprofits.',
        ],
      },
      {
        need: 'Write your mission plan',
        pick: ['claude'],
        why: 'The mission plan is your charity’s business plan, and one of its core documents. It says who you help, how, what it costs and where the money comes from. Claude is our pick, and its free plan is enough for this.',
        others: [
          {
            tool: 'muse',
            when: 'You will also use a free assistant for your website, or you only have a phone.',
          },
        ],
        askAi:
          'Help me write a mission plan for our charity. Ask me one question at a time about the problem we solve, who we help, our programs, our leaders, what a year costs, where the money comes from and our goals for three years. Then write the plan in about five pages, and a short version I can show a donor. Mark every guess, and don’t make up any numbers.',
        askAiAnywhere: true,
        know: ['Have your board read it and vote on it. Update it once a year.'],
      },
      {
        need: 'Ask the IRS for 501(c)(3) status',
        pick: ['irs-1023'],
        onlyPlace: true,
        why: 'Once you are approved, donors can deduct their gifts, and you can apply for the nonprofit offers from Google and Microsoft. Many small charities can use the short form. The checklist in its instructions tells you.',
        know: [
          'You file this one yourself. We can explain the steps, but we can’t file it for you or give legal advice. Northwest’s website doesn’t offer to file it either.',
          'You can apply to us for a website while you wait.',
        ],
      },
      {
        need: 'Keep your core documents together',
        pick: ['cloud-storage'],
        why: 'Banks, grants and applications ask for these again and again. Keep them in one shared folder that belongs to the charity, not to one person.',
        know: [
          'From your state: articles of incorporation, and any registrations.',
          'From the IRS: your EIN letter, your Form 1023 or 1023-EZ, your approval letter and every yearly filing. Once you are approved, anyone may ask to see your application, the letter and your last three years of returns.',
          'From your board: bylaws, meeting minutes, and a conflict of interest policy. The IRS encourages the policy but doesn’t require it.',
          'From you: the mission plan.',
        ],
      },
      {
        need: 'Tell the IRS each year that your charity is still active',
        pick: ['irs-990n'],
        onlyPlace: true,
        why: 'File it every year if you normally take in $50,000 or less. It is due May 15 if your year ends in December. Miss it three years in a row and the IRS ends your tax-exempt status automatically.',
        know: [
          'If you normally take in more than $50,000, you file Form 990-EZ or Form 990 instead. Ask a bookkeeper or tax professional to help.',
          'If the IRS hasn’t approved you yet, you still file. An officer calls the IRS at 877-829-5500 first. Churches don’t have to file.',
        ],
      },
      {
        need: 'Stay in good standing with your state',
        pick: ['northwest'],
        why: 'Your state expects your nonprofit to keep a registered agent, and many states also want a yearly report. Northwest does both.',
        others: [
          {
            tool: 'state-business-office',
            when: 'Someone in your charity has an address in the state, can take legal mail there on workdays, and will file the report.',
            know: ['The name and address you give become public.'],
          },
        ],
        know: [
          'Signing up for the registered agent also signs you up for the yearly report. Northwest charges your card about 90 days before the state’s deadline. You can cancel that part at any time and file the report yourself.',
          'We can set you up under our own Northwest account, and you pay the yearly fee. Ask us on our contact page.',
        ],
      },
      {
        need: 'Register to ask for donations',
        pick: ['state-charity-office'],
        onlyPlace: true,
        why: 'About 40 states have laws on asking the public for donations, and you usually register before you start. Begin with your own state. We can help you with the steps.',
        know: [
          'Some states leave out small charities. Pennsylvania does if you receive $25,000 or less a year and pay nobody to ask for donations.',
        ],
      },
      {
        need: 'Get an address for your charity',
        pick: ['northwest'],
        why: 'Use it as your legal address and on your website, so nobody’s home address is public. You rent the address, not a room to meet in. It comes with the registered agent service, which scans up to 10 pieces of regular mail a year for you.',
        others: [
          {
            tool: 'ups-store',
            when: 'You want to pick up letters and packages yourself, close to home.',
            know: [
              'You get a real street address with a box number, and it takes deliveries from every carrier.',
              'Some states won’t accept it as a legal address. Ask your state first.',
            ],
          },
          {
            tool: 'usps-po-box',
            when: 'You only need letters, such as checks from donors.',
            know: [
              'It can’t be your legal address. States want a street address, though some let you add a PO box for mail.',
              'UPS and FedEx can’t deliver to it, and it doesn’t go in your website’s footer.',
            ],
          },
        ],
        know: [
          'For your own suite number and more mail, Northwest has plans in 25 states. In January 2027, 15 scans cost $49 a year, and 20 scans with an office lease cost $99.',
          'Use a rented address on Google Maps only if your charity’s own people staff it. Otherwise list the area you serve and hide the address. Google doesn’t accept a PO box or a mailbox.',
          'Northwest’s website doesn’t say what happens to checks or packages. Ask before you tell donors to mail a check there.',
          'Your website always shows your city and state. A street address is optional. Never use a volunteer’s home.',
        ],
      },
      {
        need: 'Get free legal help',
        pick: ['trustlaw'],
        why: 'It matches charities with law firms that work for free. It is run by the Thomson Reuters Foundation.',
        others: [
          {
            tool: 'bar-association',
            when: 'TrustLaw can’t take you, or you want a lawyer who knows your state.',
          },
        ],
        know: [
          'Ask TrustLaw whether your charity fits before you count on it. It may want you to have been running for a year.',
          'We can’t give legal advice.',
        ],
      },
      {
        need: 'Invest savings you won’t need soon',
        pick: ['edward-jones'],
        why: 'A brokerage account in the charity’s name holds long-term savings, and lets a donor give you stock. You work with an advisor at a local office.',
        know: [
          'Investments can lose money. Keep what you need for the next year or so in the bank.',
          'Have your board approve a written investment policy first. We can’t give investment advice.',
          'Its website doesn’t list what a nonprofit needs to open an account, so ask the local office.',
        ],
      },
    ],
    avoid: [
      {
        what: 'Paying a website for an EIN',
        why: 'the IRS gives you one free.',
      },
      {
        what: 'Paying because a letter or text says a filing is urgent',
        why: 'many of these come from companies, not the government. Check the date and the fee on the IRS website or your state’s website first.',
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
        why: 'You can add or change the next three without changing the website. Anyone who can publish in it can add code to your website, so keep that to one or two people.',
        askAi: 'Add Google Tag Manager to the website. Here is our ID, which starts with GTM-.',
      },
      {
        need: 'See how many people visit and what they read',
        pick: ['google-analytics'],
        why: 'It gives you numbers to show a board or a funder. Google requires a privacy policy on your website that says you use it.',
      },
      {
        need: 'See what people search for to find you',
        pick: ['google-search-console'],
        why: 'It also tells you when Google can’t read one of your pages.',
      },
      {
        need: 'See where people click and get stuck',
        pick: ['microsoft-clarity'],
        why: 'It shows the button nobody finds. Add it once the first three are working, and name it in your privacy policy. Don’t use it on a website for people under 18.',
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
        why: 'You can keep each fund’s money separate with a feature called classes, it connects to your bank, and it has a low nonprofit price.',
        others: [
          {
            tool: 'wave',
            when: 'The IRS hasn’t approved you yet, or you are very small, can’t pay yet, and can type in each payment.',
          },
        ],
      },
    ],
    avoid: [
      {
        what: 'Buying QuickBooks directly',
        why: 'get it through TechSoup for the nonprofit price. An account you already pay for can’t switch to it. You can copy its books across within 60 days, but both accounts have to be on the dearer Advanced plan while you do. TechSoup explains the steps.',
      },
    ],
  },
  {
    id: 'security',
    title: 'Passwords and account safety',
    intro: 'You need all three. They protect different things.',
    needs: [
      {
        need: 'Save passwords and share them safely',
        pick: ['lastpass'],
        why: 'It works in the main browsers and on iPhone and Android, and the paid Teams plan lets a group share logins. Protect it with a long master password you use nowhere else, and with sign-in codes.',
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
        why: 'A stolen password is not enough to get in. Turn on its backup, and save the recovery codes in your password manager. Print the codes for your email and the password manager itself, and keep them somewhere safe.',
        others: [
          {
            tool: 'microsoft-authenticator',
            when: 'You sign in to Microsoft 365. Use it for that account and keep Google’s app for the rest. Its backup leaves out work accounts, so set up a new phone before you give up the old one.',
          },
        ],
      },
      {
        need: 'Sign in without a password where a site offers it',
        pick: ['passkeys'],
        why: 'You use your fingerprint, face or PIN, and a fake website can’t steal it. A work account may need your admin to turn it on.',
      },
    ],
    avoid: [
      {
        what: 'Sharing passwords by text or in a spreadsheet',
        why: 'you can’t take them back when someone leaves.',
      },
      {
        what: 'Sign-in codes by text message',
        why: 'use an app whenever the site allows it. Microsoft 365 starts to end its own text codes on February 1, 2027.',
      },
    ],
  },
  {
    id: 'website',
    title: 'Your website and domain',
    intro:
      'We set these up for the charities we support, and they work together. To change your website, ask an AI assistant.',
    needs: [
      {
        need: 'Run your website and its address',
        pick: ['github-pages', 'cloudflare'],
        why: 'There is no hosting bill and no server to look after. GitHub holds the website, and Cloudflare connects your domain to it. The website’s files are public, so never put private papers there.',
        askAi: 'Update our phone number on every page, and show me the change before it goes live.',
      },
      {
        need: 'Add a page in a second language',
        pick: ['github-pages'],
        why: 'Your AI assistant can write it, so there is no tool to buy. Have someone who speaks the language well read it before it goes live.',
        askAi:
          'Add a Spanish version of our home page, with a link to it at the top of the English one.',
      },
      {
        need: 'Move a website you already have, from Wix, Squarespace, GoDaddy or WordPress',
        pick: ['github-pages', 'cloudflare'],
        why: 'Apply first and tell us about the site on the application. We build a copy on GitHub, or a new site if you want one. You check it at a free web address while your old site stays up. Only then do we move your domain.',
        know: [
          'Don’t cancel anything yet. Keep paying for your old website, domain and email until we tell you the move is finished.',
          'Tell us where your email comes from. Email from Google or Microsoft keeps working, because we copy its settings before the domain moves. Email that came with your old website plan stops when that plan ends, so we move it first.',
          'A domain bought at Wix has to be transferred before it can point to your new site, and that can take weeks. Domains bought elsewhere can point to it sooner.',
          'Find who can sign in where the domain was bought. You will need to unlock it there and give us its transfer code in a support ticket.',
          'Shops, bookings, member sign-ins and monthly gifts don’t move with a website. Tell us which you use, so we can agree what replaces each one.',
        ],
      },
      {
        need: 'Run an app, only when no tool will do',
        pick: ['azure', 'aws'],
        either: true,
        why: 'You almost never need this. Look through this page first, because a ready-made tool is safer and someone else keeps it running. If you truly need an app, credits for nonprofits are the cheapest way to run one.',
        know: [
          'An app is yours to look after. You have to keep it safe, fix it when it breaks, and protect whatever people type into it.',
          'If your AI assistant offers to build one, ask it which ready-made tool does the same job. The app is usually a shortcut.',
          'Our free hosting is for web pages, so it can’t run an app. We can link to one from your website.',
          'Set a spending alert on the first day, and put the date the credits end on your calendar.',
        ],
        others: [
          {
            tool: 'vercel',
            when: 'The app is small, and neither set of credits fits.',
            know: [
              'Its terms don’t say whether a charity counts as non-commercial. Ask Vercel before you rely on the free plan.',
              'On the free plan, Vercel can shut an app down without notice, and can use what you put there to train AI.',
            ],
          },
        ],
      },
    ],
    avoid: [
      {
        what: 'Building an app',
        why: 'the risk is high, and a tool on this page almost always meets the need better. In 99 cases out of 100, you don’t need one.',
      },
      {
        what: 'A new WordPress website',
        why: 'it needs constant updates to stay safe, so we build new sites without it.',
      },
      {
        what: 'A paid accessibility widget',
        why: 'it can’t make a website work for people with disabilities by itself. Our sites are built and tested for that. Keep yours that way: put a flyer’s words on the page as text, and turn on captions for videos.',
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
