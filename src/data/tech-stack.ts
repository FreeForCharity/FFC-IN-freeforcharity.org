// The one list of tools Free For Charity recommends. /techstack/ is built from
// it, and the short addresses in public/.htaccess (/techstack/donations and so
// on) use the same type ids.
//
// How to keep it right:
// - Each tool is listed once, with its cost and guides. Needs refer to it by id,
//   so a tool can be the pick for one need and a backup for another.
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
    guides: [admin('Set up website chat', 'tawk-to')],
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
    cost: 'Free at eligible nonprofits for up to 300 paid staff and unpaid leaders, such as your board. Before approval it is $7 a person each month, billed yearly. Other volunteers can join as guests without a mailbox, or need a paid plan: $2.50 a month each for a small mailbox on the web and phone (the F3 plan), or $3.50 for Business Standard, billed yearly.',
    checked: 'January 2027',
    guides: [
      admin('Set up your charity', 'microsoft-365-organization'),
      admin('Sign in for the first time', 'microsoft-365-email'),
      { label: 'Full email guide', href: '/m365-email-guide/' },
    ],
  },
  'google-workspace': {
    name: 'Google Workspace for Nonprofits',
    cost: 'Free at eligible nonprofits, volunteers included. Before approval, Business Starter is $7 a person each month, billed yearly. You join Google for Nonprofits first. New accounts start with up to 300 people.',
    checked: 'December 2026',
    guides: [
      admin('Set up your charity', 'google-workspace-organization'),
      admin('Sign in for the first time', 'google-workspace'),
      { label: 'Full Google guide', href: '/google-for-nonprofits-guide/' },
    ],
  },
  'google-business-standard': {
    name: 'Google Workspace Business Standard',
    cost: '$16.80 a month for each person at the public price, and $4.20 for a 501(c)(3), both billed monthly. That is about $403, then $101, a year for two.',
    checked: 'January 2027',
    guides: [admin('Set up your charity', 'google-workspace-organization')],
  },
  'microsoft-business-standard': {
    name: 'Microsoft 365 Business Standard',
    cost: '$14 a month for each person at the public price, and $3.50 for a 501(c)(3), both billed yearly. That is $336, then $84, a year for two.',
    checked: 'January 2027',
    guides: [admin('Set up your charity', 'microsoft-365-organization')],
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
    cost: 'Comes with Microsoft 365 Business Basic. People you invite can usually join from a link with no account.',
    guides: [
      admin('Set up your charity', 'microsoft-teams-organization'),
      admin('Set up your own', 'microsoft-teams'),
    ],
  },
  'google-meet': {
    name: 'Google Meet',
    cost: 'Comes with Google Workspace for Nonprofits, for up to 150 people in a call. People you invite can join from a link.',
    checked: 'January 2027',
    guides: [admin('Meet online with Google', 'google-meet')],
  },
  'google-voice': {
    name: 'Google Voice',
    cost: 'There is a free number, but Google says that plan is for personal use. Voice Starter is $10 a month for one line, on a personal Gmail account. Get one line for the whole charity, whether you use Google or Microsoft.',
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
    cost: 'The Pro plan is $19 a person each month, billed yearly, for three people or more. That is $684 a year. At an approved 501(c)(3), the first 10 people are free and more are 70% off.',
    checked: 'January 2027',
    guides: [admin('Take applications with documents', 'monday-com')],
  },
  'google-esignature': {
    name: 'Google Workspace eSignature',
    cost: 'Comes with the two paid Google seats, at $4.20 a month each. It isn’t in the free nonprofit plan.',
    checked: 'January 2027',
    guides: [admin('Get documents signed', 'sign-documents')],
  },
  'microsoft-esignature': {
    name: 'Microsoft eSignature',
    cost: '$2 for each request, with up to 10 people signing. No Microsoft 365 plan includes it. You pay through an Azure account.',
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
    cost: 'The Growth plan is $5 a month for each sender, billed yearly. At verified nonprofits it is free for one person, who can send up to 50 signature requests a month.',
    checked: 'January 2027',
    guides: [admin('Get documents signed', 'sign-documents')],
  },
  mailchimp: {
    name: 'Mailchimp',
    cost: 'Free up to 250 contacts and 500 emails a month. Essentials starts at $13 a month for the first 12 months, then costs more. Nonprofits can get 15% off, but ask whether it applies in those 12 months.',
    checked: 'December 2026',
    guides: [],
  },
  canva: {
    name: 'Canva',
    cost: 'Canva Pro is $144 a year for one person, and free for up to 50 people at eligible nonprofits. Not approved by the IRS yet? Use its ordinary free plan.',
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
  'google-vids': {
    name: 'Google Vids',
    cost: 'The basic version comes with a Google account.',
    checked: 'January 2027',
    guides: [admin('Make a video and show it', 'video-and-maps')],
  },
  clipchamp: {
    name: 'Microsoft Clipchamp',
    cost: 'The free version saves in full HD with no watermark. It needs a personal Microsoft account. The work version comes with the paid Microsoft seats.',
    checked: 'January 2027',
    guides: [admin('Make a video and show it', 'video-and-maps')],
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
  'outlook-calendar': {
    name: 'Outlook Calendar',
    cost: 'Comes with Microsoft 365 Business Basic.',
    checked: 'January 2027',
    guides: [],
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
    guides: [admin('Run background checks', 'sterling-volunteers')],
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
    name: 'Claude',
    cost: 'Claude Team, standard seat, for two people or more: $25 a person each month, or $20 if you pay for a whole year. A 501(c)(3) pays $8 a person each month for the same seat.',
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
    cost: 'Plus is $20 a month. For nonprofits, Goodstack lists ChatGPT Business at $8 a person each month, billed yearly.',
    checked: 'January 2027',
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
      admin('Find grants', 'candid-premium'),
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
  'microsoft-nonprofits': {
    name: 'Microsoft for Nonprofits',
    cost: 'Free for eligible nonprofits. It includes Microsoft 365 Business Basic for up to 300 staff and leaders, $2,000 a year in Azure cloud credits, and up to 75% off other plans.',
    checked: 'January 2027',
    guides: [
      admin('Join Microsoft for Nonprofits', 'microsoft-for-nonprofits'),
      { label: 'Full email guide', href: '/m365-email-guide/' },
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
  'meta-pixel': {
    name: 'Meta Pixel',
    cost: 'No cost. You pay Meta only if you buy ads.',
    guides: [admin('Set it up', 'meta-pixel')],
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
    guides: [admin('Open your charity’s bank account', 'bank-account')],
  },
  'edward-jones': {
    name: 'Edward Jones',
    cost: 'There is no minimum for its Select brokerage account. Buying or selling stock can cost up to 2.5% of the amount, and many funds charge up to 5.75% when you buy.',
    checked: 'January 2027',
    guides: [admin('Open an investment account', 'investment-account')],
  },
  'irs-1023': {
    name: 'IRS Form 1023-EZ or Form 1023',
    cost: '$275 for Form 1023-EZ, or $600 for Form 1023, paid to the IRS.',
    checked: 'January 2027',
    guides: [{ label: 'Steps to 501(c)(3) status', href: '/pre501c3/help/getting-501c3/' }],
  },
  northwest: {
    name: 'Northwest Registered Agent',
    cost: '$125 a year for each state at the public price, or $70 a year through us. The first year is included if Northwest sets up your nonprofit, for $39 plus the state’s fee. Filing your yearly state report is another $100 plus the state’s fee.',
    checked: 'January 2027',
    guides: [
      admin('Set up your legal address', 'northwest-registered-agent'),
      { label: 'Your state’s filings', href: '/irs-990n-filing-guide/' },
      { label: 'Choosing a mailing address', href: '/501c3/help/mailing-address/' },
    ],
  },
  'northwest-office': {
    name: 'Northwest mail scanning and office address',
    cost: '$99 a year for 20 scans and an office lease, in 25 states. It is a separate plan from the registered agent.',
    checked: 'January 2027',
    guides: [{ label: 'See which states have it', href: '/501c3/help/mailing-address/' }],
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
    guides: [admin('Ask for free legal help', 'trustlaw')],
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
  'google-sheets': {
    name: 'Google Sheets',
    cost: 'Comes with a Google account.',
    guides: [admin('Get our template', 'bookkeeping-spreadsheet')],
  },
  excel: {
    name: 'Microsoft Excel',
    cost: 'The web version comes with Microsoft 365 Business Basic.',
    guides: [admin('Get our template', 'bookkeeping-spreadsheet')],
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
    cost: 'LastPass Business is $7 a person each month, billed yearly, so $168 a year for two. Ask for the nonprofit price through its Impact Program. Ours came to about 20% less.',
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
    guides: [admin('Use nonprofit cloud credits', 'cloud-credits')],
  },
  aws: {
    name: 'Amazon Web Services',
    cost: '$1,000 in credits that last 12 months, for a $95 fee through TechSoup. When they run out or expire, Amazon charges the card on the account.',
    checked: 'December 2026',
    guides: [admin('Use nonprofit cloud credits', 'cloud-credits')],
  },
  vercel: {
    name: 'Vercel',
    cost: 'The Hobby plan is free, and its terms allow personal or non-commercial use. Pro is $20 a month for each person who builds.',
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
  /** True when we aren't recommending it, only saying where it is done. */
  onlyPlace?: boolean
  /**
   * Backups. Clarke's rule: each section leads only with our picks, and a
   * charity talks with us before it uses anything else. So say what the charity
   * gives up. Never say what the backup does better.
   */
  backups?: {
    tool: ToolId
    giveUp: string
    /** What a charity must know if it already uses this one. */
    know?: string[]
  }[]
  /** What a charity must know about the need itself, whichever tool it uses. */
  know?: string[]
  /**
   * What to ask an AI agent for, when one can do the job. FFC is
   * AI agent first: never tell people to edit website files by hand.
   */
  askAi?: string
  /** True when `askAi` isn’t about a website, so it works in any chat. */
  askAiAnywhere?: boolean
  /**
   * A request for work outside GitHub, on a site where the person signs in. The
   * agent does it in Chrome or Edge on their own computer, and the words say so.
   */
  askBrowser?: string
  /** What FFC used before, and why we changed. Only from our own records. */
  before?: string
}

/**
 * Dollars in a year, for two people where a tool is paid by the person. `N/A`
 * means a charity can't have it before IRS approval, and `Included` means that
 * the Google or Microsoft seats bring it.
 */
export type YearlyCost = number | 'N/A' | 'Included'

/** One line of prices, the public one and the one for a 501(c)(3). */
export interface PriceLine {
  /** Who and how long it is for, such as “One person, a month”. */
  unit: string
  before: number
  after: number
}

export interface Part {
  license: string
  /** Left out when the license is sold only by the year. */
  month?: PriceLine
  year: PriceLine
}

export interface TechType {
  /** Also the short address: freeforcharity.org/techstack/<id>. */
  id: string
  title: string
  intro?: string
  /** True when the needs are steps to do in order. */
  steps?: boolean
  needs: Need[]
  /** What the AI agent does for this part of the charity. */
  aiHelps?: string
  /** The name in the box at the top of the page, where space is short. */
  short: string
  /** The picks that the box names. Picks that a charity chooses between go together. */
  top: ToolId[][]
  /** What the picks cost in a year, in dollars, before and after IRS approval. */
  yearly: {
    /** Public price. Always the same license and billing as `after`. */
    before: YearlyCost
    /** Price for an approved 501(c)(3). */
    after: YearlyCost
    /** The exact license or licenses that both prices are for. */
    license?: string
    /** Each license we pay for, with the same units on both sides. They add up to the two prices. */
    parts?: Part[]
    note?: string
  }
  /** A strong warning, with the rules behind it. */
  warning?: {
    id: string
    title: string
    text: string[]
    rules: { name: string; rule: string; sources: { label: string; href: string }[] }[]
    close: string
  }
  /** What we recommend against, and why. */
  avoid?: { what: string; why: string }[]
}

export const techTypes: TechType[] = [
  {
    id: 'ai',
    title: 'AI agents',
    short: 'AI agent',
    top: [['claude'], ['muse']],
    yearly: {
      before: 600,
      after: 192,
      parts: [
        {
          license: 'Claude Team, standard seat, paid by the month',
          month: { unit: 'One person, a month', before: 25, after: 8 },
          year: { unit: 'Two people, a year', before: 600, after: 192 },
        },
      ],
      note: 'If you pay for a whole year at once, the public price is $20 a month.',
    },
    intro:
      'Everything starts here. For its price, no other tool on this page does as much, because an AI agent helps with all the others. You ask in plain words. It does the work, tests it and shows you, and it goes live when you say yes.',
    needs: [
      {
        need: 'Get an AI agent before anything else',
        pick: ['claude'],
        why: 'Pay for one. It is the best money a small charity can spend on tools, and we require it for two people. Claude can change your website for you, and our guides are written for it. Keep passwords, private messages and donor details out of every AI tool.',
        know: [
          'Before IRS approval, Claude Team is $25 a person each month, or $20 if you pay for a whole year. Two Claude Pro plans cost less, at $20 a month each, but each one stands alone.',
          'The $8 a month price is for a 501(c)(3), and it starts at two people. Goodstack confirms your status first. Then the owner of your Claude account turns on the nonprofit price, because it doesn’t start by itself.',
          'To change a website we built for you, accept our GitHub invitation to its files. You don’t need to join our GitHub organization unless you also volunteer.',

          'Google’s and Microsoft’s free nonprofit plans come with an AI helper for letters and summaries, Gemini and Copilot Chat. Use them, but they don’t replace an agent that can change your website.',
        ],
        backups: [
          {
            tool: 'codex',
            giveUp:
              'Most of our guides and examples are written for Claude, so you would work out more by yourself. If you already pay for ChatGPT, tell us before you switch.',
          },
          {
            tool: 'gemini',
            giveUp:
              'The Gemini app can’t change your website. Antigravity can, but it is a second tool to set up on a computer.',
          },
          {
            tool: 'copilot',
            giveUp:
              'The free plan has monthly limits. To change your website from its web page or your phone, plan on paying at least $10 a month.',
          },
        ],
      },
      {
        need: 'Start free if you can’t pay yet',
        pick: ['muse'],
        why: 'It is one of the few free agents that can change your website. Set it up for two people too. Its free plan connects to GitHub and can use a web browser, and it works from a phone.',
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
        why: 'ask your AI agent for the change instead. You don’t need to know any code.',
      },
      {
        what: 'Letting your AI agent build you an app',
        why: 'ask it which tool on this page does the job. See “Why we don’t support apps” under Your website and domain.',
      },
      {
        what: 'Paid AI seats for the whole charity at the start',
        why: 'start with one or two people, and check the nonprofit price first.',
      },
    ],
  },
  {
    id: 'donations',
    title: 'Donations and sales',
    short: 'Donations and sales',
    top: [['zeffy']],
    yearly: {
      before: 'N/A',
      after: 0,
      note: 'Wait for IRS approval before you ask for donations. Zeffy is free after that.',
    },
    aiHelps:
      'Puts your donation, ticket and shop forms on the website, checks that they still work, and drafts your thank-you letters.',
    needs: [
      {
        need: 'Take donations, sell tickets, collect dues or run a small shop',
        pick: ['zeffy'],
        why: 'One free account covers them all, the whole gift reaches your charity, and it can email your donors their receipts. You need an EIN and a bank account in the charity’s name, and one leader has to show ID. Wait for your IRS approval before you ask for donations.',
        askAi: 'Add our Zeffy donation form to the website. Here is its link.',
        askBrowser:
          'Use the browser on my computer, where I’m signed in. Open Zeffy and set up a donation form for OUR CAMPAIGN. Don’t open our donor list. Show me the form before you publish it.',
        know: [
          'Save a list of your donors every month. In Zeffy, open Contacts, select all and press Export, then do the same in Payments. Keep both files in your charity’s OneDrive or Google Drive. If you ever have to move, you still know who gave.',
          'At an event, take cards by phone with Zeffy’s free Tap to Pay app. There is no card fee and no reader to buy. You need an iPhone XS or newer, or an Android 13 phone that can take card taps.',
        ],
        backups: [
          {
            tool: 'give-lively',
            giveUp:
              'Card fees come out of every gift, and your donors end up in two places. It also picks which charities it accepts.',
          },
          {
            tool: 'paypal',
            giveUp:
              'A fee comes out of every gift, and the donor’s details and receipt are kept apart from the rest.',
            know: [
              'If you keep a PayPal button, put it below your Zeffy button and call it “Give with PayPal or Venmo”.',
              'Once the IRS approves you, ask PayPal to confirm you as a charity. The lower fee isn’t automatic.',
              'Moving monthly donors to Zeffy? Each one has to stop the old gift and start again, so keep the PayPal account open until they have.',
            ],
          },
          {
            tool: 'facebook-giving',
            giveUp:
              'A fee comes out of every gift, the money can take 45 days, and you learn who gave only if they choose to tell you.',
            know: [
              'You join PayPal Giving Fund first. Meta requires it, and it is only for a 501(c)(3).',
              'PayPal Giving Fund emails the donor the tax receipt, so don’t send a second one.',
            ],
          },
          {
            tool: 'donorbox',
            giveUp: 'It takes 2.95% of each gift on top of the card fees.',
            know: [
              'Monthly gifts can’t be moved to Zeffy. Each donor has to start again there, so keep the Donorbox account open until they have.',
            ],
          },
          {
            tool: 'givebutter',
            giveUp:
              'It is free only while it can ask your donors for a tip. With tips off, it takes 3% plus card fees. ',
          },
          {
            tool: 'eventbrite',
            giveUp:
              'It charges on every paid ticket, and the people who come are kept apart from your donors.',
          },
          {
            tool: 'square',
            giveUp: 'It charges on every sale. Zeffy’s phone app doesn’t.',
          },
          {
            tool: 'shopify',
            giveUp:
              'It costs at least $29 a month plus a fee on every sale. A Zeffy shop has neither.',
          },
          {
            tool: 'bloomerang',
            giveUp: 'It costs at least $125 a month. Zeffy keeps your donor list at no cost.',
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
        ],
      },
    ],
  },
  {
    id: 'grants',
    title: 'Grants',
    short: 'Grants',
    top: [['candid-premium']],
    yearly: {
      before: 'N/A',
      after: 0,
      note: 'Most funders give only to an approved 501(c)(3). After that, search free in person at a Candid partner location.',
    },
    aiHelps:
      'Drafts applications from your mission plan, and keeps the list of what is due and when.',
    intro:
      'A grant is money from a foundation, a company or the government for a set purpose. Most foundations give only to charities the IRS has approved as a 501(c)(3).',
    needs: [
      {
        need: 'Find foundations that give to groups like yours',
        pick: ['candid-premium'],
        why: 'It shows who funds charities like yours and what they gave. You need Candid’s Gold seal for our 501(c)(3) application anyway, and Candid has tied a free year to that seal.',
        backups: [
          {
            tool: 'grantstation',
            giveUp: 'It is another yearly bill, and you need your Candid profile either way.',
          },
        ],
        know: [
          'If your charity earned its Gold seal between January 5 and December 31, 2026, and its revenue or expenses were under $1 million, Candid says it gives you the year automatically, with two logins. Sign in to Candid to check.',
          'In January 2027, Candid hadn’t posted dates for a 2027 offer. Look at its “Go for Gold” page before you pay.',
          'Candid’s partner locations let you use it free, in person. Its website lists them by area.',
          'Your AI agent can write a first draft of your application. Give it the funder’s questions and your programs page, then check every fact and number yourself.',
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
    short: 'Forms, signing and chat',
    top: [['google-forms', 'microsoft-forms'], ['google-esignature', 'boldsign'], ['tawk-to']],
    yearly: {
      before: 0,
      after: 0,
      license:
        'Forms and Google’s signing come with the seats under Email. Tawk.to is free for everyone',
      note: 'With Microsoft, add BoldSign Growth for one sender. It is $5 a month, which is $60 a year, at the public price, and free after approval.',
    },
    aiHelps:
      'Writes the questions, adds the buttons to your website, and checks that every link still works.',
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
        askBrowser:
          'Use the browser on my computer, where I’m signed in. In our Google Forms or Microsoft Forms, make a form that asks OUR QUESTIONS. Show me a preview, then give me its link.',
        know: [
          'Use Zeffy for volunteer applications and newsletter sign-ups, so those people stay with your other supporters.',
          'In Google Forms, people sign in to a Google account before they can attach a file. In Microsoft Forms, people outside your charity can’t attach files at all.',
        ],
        backups: [
          {
            tool: 'jotform',
            giveUp:
              'The free plan stops at 100 answers a month and 100 MB of files, and it is one more account to look after.',
          },
        ],
      },
      {
        need: 'Get documents signed',
        pick: ['google-esignature', 'boldsign'],
        either: true,
        why: 'Your email decides it. With Google, the two paid seats already include signing, right inside Docs and Drive. With Microsoft, use BoldSign, because no Microsoft nonprofit plan includes signing. BoldSign is free for one sender, and people sign from a phone or computer with no account.',
        know: [
          'For BoldSign, apply on its nonprofit page with proof of your status, such as your IRS letter. Until it approves you, you can send 25 a month from an email address at your own domain.',
          'Still waiting on the IRS? Use BoldSign’s ordinary free plan. It allows 25 a month from an address at your own domain, or 5 from a personal address such as Gmail. You can apply for the nonprofit plan once your letter comes.',
          'BoldSign asks for a card when the nonprofit plan starts. It is charged only if you add more senders.',
          'Save signed copies in your own OneDrive or Google Drive.',
          'Some papers still need ink or a notary. Ask whoever will receive it.',
        ],
        backups: [
          {
            tool: 'microsoft-esignature',
            giveUp:
              'You pay $2 every time you send something to sign, and someone has to look after an Azure account.',
          },
          {
            tool: 'docusign',
            giveUp:
              'Its free sends run out. After those, the nonprofit plan costs at least $10 a month for 5 documents.',
            know: ['If someone sends you a Docusign, sign it there. Signing is free.'],
          },
          {
            tool: 'jotform',
            giveUp: 'The free plan stops at 10 signed forms a month.',
          },
        ],
      },
      {
        need: 'Chat with visitors on your website',
        pick: ['tawk-to'],
        why: 'One free account does it, and you can answer from your phone. Add it only if someone will answer. Set your hours in its Widget Scheduler, and turn on “Widget offline when all agents offline”. Without that, it can show you as online when nobody is there.',
        askAi: 'Add our Tawk.to chat to the website. Here is the code from our Tawk.to account.',
        backups: [
          {
            tool: 'salesiq',
            giveUp: 'The free plan stops at 100 chats a month.',
          },
          {
            tool: 'livechat',
            giveUp:
              'It chooses which groups it accepts, and you have to show its banner or link on your home page.',
          },
          {
            tool: 'copilot-studio',
            giveUp:
              'It costs $200 a month, and a person can’t join the chat without another paid product.',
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
    short: 'Mission intake',
    top: [['google-forms', 'microsoft-forms'], ['monday']],
    yearly: {
      before: 684,
      after: 0,
      parts: [
        {
          license: 'monday.com Pro, billed yearly',
          month: { unit: 'One person, a month', before: 19, after: 0 },
          year: { unit: 'Three people, the fewest it sells, a year', before: 684, after: 0 },
        },
      ],
      note: 'For applications with documents. It is free for 10 people after approval. Before then, use the forms that come with the seats under Email.',
    },
    aiHelps:
      'Builds your Get help page, and updates who qualifies, what to bring and when you answer.',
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
        askBrowser:
          'Use the browser on my computer, where I’m signed in. In our Google Forms or Microsoft Forms, make a request for help form. Ask only for a name, a way to reach them and what they need. Don’t open anyone’s answers. Show me a preview, then give me its link.',
        know: [],
      },
      {
        need: 'Take an application with documents',
        pick: ['monday'],
        why: 'Each application becomes an item that your team can assign and follow to the end. People can attach files, and they don’t need an account to apply.',
        askAi:
          'Add an Apply for help page that lists who qualifies and what to have ready, then opens our monday.com form. Here is its link.',
        askBrowser:
          'Use the browser on my computer, where I’m signed in. Open monday.com and make an application form with a place to upload OUR DOCUMENTS. Don’t open anyone’s application. Show me a preview, then give me its link.',
        backups: [
          {
            tool: 'jotform',
            giveUp:
              'The free plan holds 100 MB of files in all, so you would have to clear it out often.',
          },
        ],
        know: [
          'Can’t get approved? Use your Google or Microsoft form. In Google’s, people sign in to a Google account to attach a file. In Microsoft’s, people outside your charity can’t attach files, so ask them to email their papers to you.',
          'The free seats need approval. Open an account, then send monday.com’s nonprofit form with your IRS letter. Goodstack checks it first, and then it takes 2 to 3 days.',
          'It turns away some nonprofits, such as schools, hospitals, political groups and fraternal societies. Its pages disagree about churches, so a church should ask first.',
          'You confirm your nonprofit status again every year. If you miss it, monday.com charges the full price.',
          'Don’t use the free seats for medical records. They aren’t covered by monday.com’s health privacy (HIPAA) agreement.',
          'We take our own applications through WHMCS. It was made for web hosting companies, so it suits us and few other charities.',
        ],
      },
      {
        need: 'Let people book a time with you',
        pick: ['google-calendar', 'bookings'],
        either: true,
        why: 'Use the one that comes with your charity’s email. People pick a free time without calling, and they don’t need an account.',
        askAi:
          'Add a “Book a time” button to our Get help page. Here is the link to our booking page.',
        askBrowser:
          'Use the browser on my computer, where I’m signed in. In Google Calendar or Microsoft Bookings, make a booking page for OUR HOURS. Show me before you turn it on, then give me its link.',
        know: ['Your two public-price seats bring a booking page too, before IRS approval.'],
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
    short: 'Email, files and meetings',
    top: [
      ['google-workspace', 'microsoft-365'],
      ['google-business-standard', 'microsoft-business-standard'],
      ['google-meet', 'teams'],
      ['github-issues'],
      ['google-voice'],
    ],
    yearly: {
      before: 523,
      after: 221,
      parts: [
        {
          license: 'Google Workspace Business Standard, billed monthly',
          month: { unit: 'One person, a month', before: 16.8, after: 4.2 },
          year: { unit: 'Two people, a year', before: 403, after: 101 },
        },
        {
          license: 'Google Voice Starter, one line for the whole charity',
          month: { unit: 'One line, a month', before: 10, after: 10 },
          year: { unit: 'One line, a year', before: 120, after: 120 },
        },
      ],
      note: 'With Microsoft 365 Business Standard, billed yearly, one person is $14 a month, then $3.50. Two people are $336 a year, then $84. Before approval, everyone else who needs a mailbox pays too. After it, they don’t.',
    },
    aiHelps: 'Drafts replies, minutes and policies, and keeps your task list sorted.',
    intro:
      'Google and Microsoft are equal first choices. Two people need a paid seat from the start, at the public price until the IRS approves you. Everyone else is free after that. Pick one, and it brings your files, forms, calendar and meetings with it. Your domain is your website’s address, such as yourcharity.org. You need a live website and a domain first. If we build your website, we register your .org and pay for it, so don’t buy one.',
    needs: [
      {
        need: 'Email at your own domain',
        pick: ['google-workspace', 'microsoft-365'],
        either: true,
        why: 'After IRS approval, both are free for everyone but your two paid seats. Google gives every volunteer a mailbox. Microsoft gives one to paid staff and unpaid leaders, such as your board, and charges for other volunteers. Microsoft also brings $2,000 a year in Azure cloud credits. If your team already knows one of them, pick that one.',
        know: [
          'Before IRS approval, buy the two seats below at the public price. Money tight? Google Workspace Business Starter or Microsoft 365 Business Basic is $7 a month for each person, billed yearly. Google’s has no document signing, and Microsoft’s has no Word or Excel on your computer.',
          'Can’t pay for them yet? Once your domain is live, we can forward info@ at your domain to your free Gmail or Outlook.com address. Your replies still come from that free address. It is temporary, and only for groups that aren’t a 501(c)(3) yet. Nobody else can get in if you are locked out. Once you are approved, you must apply for Microsoft or Google nonprofit email.',
          'Turned down by Microsoft or Google? In the US, both free plans are for 501(c)(3) charities. A nonprofit with another 501(c) number can’t get them, and neither can a school. A free Google account, Zeffy, GitHub and Meta Muse don’t ask for 501(c)(3) status.',
        ],
      },
      {
        need: 'Keep two people on a paid seat',
        pick: ['google-business-standard', 'microsoft-business-standard'],
        either: true,
        why: 'We require two: your main contact and a backup, with the same license and the same full admin rights. If one is locked out, the other gets them back in. Buy both from the company your email is with, and keep everyone else on the free plan. Google’s seats add document signing and 2 TB of storage. Microsoft’s add Word, Excel and Outlook on your computer, and the Clipchamp video maker.',
        askBrowser:
          'Use the browser on my computer, where I’m signed in. Open our Google or Microsoft admin page and tell me whether NAME and NAME have the same license and the same full admin rights. Only look. Don’t change anything.',
        know: [
          'The nonprofit prices start once the IRS and then Google or Microsoft have approved you.',
          'With Google, choose “Some users” when you upgrade. If you upgrade everyone, the free plan ends.',
          'With Microsoft, buy two Business Standard licenses at the nonprofit price and give one to each person.',
          'Make both people admins. Google calls it a super admin, and Microsoft calls it a global administrator. Turn on sign-in codes for both first.',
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
        why: 'GitHub is the free website where we keep your site’s files and tasks. We keep our own tasks there too, and every website we build comes with a list. People and AI agents work from the same one, so your agent can add tasks, sort them and show you what changed. Most of these lists are public, so never put a name, a health or money detail, or anything else about the people you help in a task.',
        askAi:
          'Look at the open issues for our website on GitHub and tell me what is waiting. Then add one: WHAT WE NEED.',
        know: [
          'Keep tasks with private details in a Google Sheet or a Microsoft Planner that only your team can open.',
          'If you manage your website with us, you can add, sort, assign and close its tasks. Anyone with a GitHub account can add a task or a comment.',
          'Do you volunteer with us? Every volunteer joins our GitHub organization, even if you never edit a website, because our own task list is there.',
          'Claude, Codex and Meta Muse have all added tasks to our lists. GitHub Copilot can too, and so can Google Antigravity, with more setup. Claude needs a paid plan for this. The Gemini app can’t do it.',
          'No website with us? You can make a free private list on GitHub and invite your helpers.',
        ],
        backups: [
          {
            tool: 'planner',
            giveUp:
              'Your tasks sit apart from your website’s list, so you and your AI agent work from two lists.',
          },
          {
            tool: 'trello',
            giveUp: 'It stops at 10 people, and your tasks sit apart from your website’s list.',
          },
          {
            tool: 'monday',
            giveUp:
              'The free seats need approval, and you renew your nonprofit status with it every year. If you use it for applications (see Mission intake), keep it for those.',
          },
        ],
      },
      {
        need: 'Meet online',
        pick: ['google-meet', 'teams'],
        either: true,
        why: 'Use the one that comes with your email. We use Teams for our own calls with charities.',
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
    short: 'News, design and video',
    top: [
      ['zeffy'],
      ['canva'],
      ['facebook'],
      ['linkedin'],
      ['google-vids', 'clipchamp'],
      ['youtube'],
    ],
    yearly: {
      before: 144,
      after: 0,
      parts: [
        {
          license: 'Canva Pro, billed yearly',
          month: { unit: 'One person, a month', before: 12, after: 0 },
          year: { unit: 'One person, a year', before: 144, after: 0 },
        },
      ],
      note: 'It is free for up to 50 people after approval. Before then, use Canva’s free plan. The other picks here are free for everyone, and newsletters come with Zeffy.',
    },
    aiHelps: 'Writes your posts and newsletters, and adds the same news to your website.',
    needs: [
      {
        need: 'Send newsletters',
        pick: ['zeffy'],
        why: 'It emails your donors and supporters without copying lists between tools. Link your charity’s bank account and verify your email first.',
        askAi: 'Add our Zeffy newsletter sign-up to the website. Here is its link.',
        backups: [
          {
            tool: 'mailchimp',
            giveUp:
              'The free plan stops at 250 contacts and 500 emails a month, and you would have to copy your donors across.',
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
        backups: [
          {
            tool: 'instagram',
            giveUp: 'It is one more page to keep up. Start with the two our application asks for.',
          },
        ],
      },
      {
        need: 'Write your posts and schedule them',
        pick: ['muse', 'canva'],
        why: 'Meta Muse helps you write the posts, and so does Claude. Canva turns them into designs and posts them for you on the day and time you pick.',
        askAi:
          'Write three short posts for our charity’s Facebook and LinkedIn Pages about OUR NEWS. Ask me for any fact you need, and don’t make anything up. Keep each one under 80 words.',
        askAiAnywhere: true,
        askBrowser:
          'Use the browser on my computer, where I’m signed in. Open Canva and schedule the posts I approved. Show me each one with its date and time before you schedule it.',
        know: [
          'Scheduling isn’t in Canva’s ordinary free plan. It comes with Canva for Nonprofits, which is free once the IRS approves you. Until then, post by hand, or schedule Facebook posts with Meta Business Suite, which is free.',
          'Canva can schedule to Facebook Pages, LinkedIn Pages and Instagram, among others. It can’t post to a personal Facebook profile.',
          'On your Canva team, only administrators and brand designers can schedule.',
          'For Instagram, you need an Instagram Business account and a computer, not a phone.',
          'Read every post yourself before you schedule it. Get a yes from anyone you name or show.',
        ],
        backups: [
          {
            tool: 'meta-business-suite',
            giveUp:
              'It schedules to Facebook and Instagram only, so you would post to LinkedIn yourself.',
          },
        ],
        before:
          'SocialPilot, for several years. It is a paid tool, and Canva is free for approved charities.',
      },
      {
        need: 'Make a video',
        pick: ['google-vids', 'clipchamp'],
        either: true,
        why: 'Google and Microsoft each have a free video maker that runs in your browser. You can record yourself or your screen, cut it, and add words on top.',
      },
      {
        need: 'Show a video on your website',
        pick: ['youtube'],
        why: 'The video plays on your page, and it costs nothing to store. Videos kept in Microsoft 365 can’t play on a public website, so put those on YouTube too.',
        askAi: 'Show this video on our home page. Here is its YouTube link.',
        know: [
          'For a video only your team should see, such as training, share a link from OneDrive or Google Drive instead.',
          'Turn on captions, and check the words yourself.',
        ],
      },
      {
        need: 'Show a map on your website',
        pick: ['google-maps'],
        why: 'Visitors already know it, and they can get directions from it.',
        askAi: 'Show a map of our address on the contact page.',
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
    short: 'Calendar and bookings',
    top: [['google-calendar', 'outlook-calendar'], ['bookings']],
    yearly: {
      before: 'Included',
      after: 'Included',
      license: 'Comes with the seats under Email',
    },
    aiHelps: 'Updates your events page and takes down what has passed.',
    needs: [
      {
        need: 'Show your events on your website',
        pick: ['google-calendar', 'outlook-calendar'],
        either: true,
        why: 'You change the calendar once and everyone sees it. Google’s shows inside your page. Outlook’s opens as its own web page from a button. The calendar has to be public, so leave out private names, phone numbers and home addresses.',
        askAi:
          'Show our public calendar on the events page. Here is its Google embed code, or its Outlook link.',
        backups: [
          {
            tool: 'sociablekit',
            giveUp:
              'The free version stops at 2,000 views a month, and someone has to refresh it by hand.',
          },
        ],
      },
      {
        need: 'Let people book a time',
        pick: ['google-calendar', 'bookings'],
        either: true,
        why: 'Use the one that comes with your email. Visitors don’t need an account.',
        askAi: 'Add a button that opens our booking page. Here is its link.',
        askBrowser:
          'Use the browser on my computer, where I’m signed in. In Google Calendar or Microsoft Bookings, make a booking page for OUR HOURS. Show me before you turn it on, then give me its link.',
        backups: [
          {
            tool: 'square',
            giveUp: 'It takes a fee from every payment, and you would keep a second calendar.',
          },
        ],
        know: ['Your two public-price seats bring a booking page too, before IRS approval.'],
      },
    ],
  },
  {
    id: 'volunteers',
    title: 'Volunteers',
    short: 'Volunteers',
    top: [['zeffy'], ['signupgenius'], ['idealist'], ['sterling-volunteers']],
    yearly: {
      before: 0,
      after: 0,
      license: 'SignUpGenius and Idealist are free for everyone',
    },
    aiHelps: 'Writes role descriptions and shift lists, and keeps the volunteer page up to date.',
    needs: [
      {
        need: 'Find new volunteers',
        pick: ['idealist'],
        why: 'It reaches people who are already looking for a cause. A 501(c)(3) needs its page there before it applies to us for a website.',
        askBrowser:
          'Use the browser on my computer, where I’m signed in. Open Idealist and fill in a volunteer listing for OUR ROLE. Show me the listing before you post it.',
        backups: [
          {
            tool: 'taproot',
            giveUp: 'It finds one skilled person for one project, not regular helpers.',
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
        askBrowser:
          'Use the browser on my computer, where I’m signed in. Open SignUpGenius and make a sign-up for OUR EVENT with these shifts: OUR SHIFTS. Show me before you publish it, then give me its link.',
        backups: [
          {
            tool: 'bloomerang',
            giveUp: 'Its volunteer product costs at least $119 a month.',
          },
        ],
      },
      {
        need: 'Run background checks',
        pick: ['sterling-volunteers'],
        why: 'It is made for volunteers. They can pay all or part of the cost, and share one check with other charities. Get the person’s written permission first. Ask your state too, because it may require its own fingerprint check for some volunteers, and a company’s search doesn’t replace that.',
        backups: [
          {
            tool: 'securesearch',
            giveUp: 'Most of its volunteer checks cost $20 to $60. Sterling’s start at $19.',
          },
          {
            tool: 'checkr',
            giveUp: 'Its checks start at $29.99. Sterling’s start at $19.',
          },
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
    id: 'trust',
    title: 'Nonprofit discounts and trust',
    short: 'Nonprofit discounts',
    top: [
      ['goodstack'],
      ['google-for-nonprofits'],
      ['microsoft-nonprofits'],
      ['candid'],
      ['techsoup'],
    ],
    yearly: {
      before: 'N/A',
      after: 0,
      note: 'The discounts start once the IRS approves you.',
    },
    aiHelps:
      'Gets your answers ready for each application, and adds your Candid seal to the website.',
    intro:
      'Most of these need the IRS to approve you first. We require two of them from every 501(c)(3): Candid’s Gold seal, and TechSoup, because that is how you get QuickBooks.',
    steps: true,
    needs: [
      {
        need: 'Get your AI agent for $8 a person',
        pick: ['goodstack'],
        why: 'Start here. Goodstack checks your nonprofit status for Claude’s $8 price, and for Google, Microsoft, Canva and Adobe. You still apply to each one.',
        askBrowser:
          'Use the browser on my computer, where I’m signed in. Open Goodstack’s page for Claude and fill in our charity’s public details. Stop before you submit it, so I can check it and agree to the terms myself.',
      },
      {
        need: 'Claim what Google and Microsoft give nonprofits',
        pick: ['google-for-nonprofits', 'microsoft-nonprofits'],
        why: 'Join both. They are equal first choices, and each gives you something the other doesn’t. Google adds free search ads. Microsoft adds $2,000 a year in Azure cloud credits. Use only one of them for your email.',
        askBrowser:
          'Use the browser on my computer, where I’m signed in. Open Google for Nonprofits, then Microsoft for Nonprofits, and fill in our charity’s public details. Stop before you submit each one, so I can check it and agree to the terms myself.',
        know: [
          'The search ads are free, but someone has to look after them every month to keep them.',
          'You renew the Azure credits yourself every year. What you don’t use doesn’t carry over.',
        ],
      },
      {
        need: 'Show donors and funders who you are',
        pick: ['candid'],
        why: 'Funders look there, and it gives you a seal for your website. You need its Gold seal before you apply to us as a 501(c)(3). A new charity with no money in or out yet can report 0.',
        askAi: 'Add our Candid seal to the footer. Here is the code from our Candid profile.',
        askBrowser:
          'Use the browser on my computer, where I’m signed in. Open our Candid profile and tell me what is missing for the Gold seal. Fill in what is already public on our website, and stop before you publish it.',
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
    ],
    avoid: [
      {
        what: 'Paying full price for software',
        why: 'check Goodstack and TechSoup for a nonprofit offer first.',
      },
    ],
  },
  {
    id: 'legal',
    title: 'Legal services and entity management',
    short: 'Legal and entity management',
    top: [['northwest'], ['northwest-office'], ['wells-fargo'], ['trustlaw']],
    yearly: {
      before: 324,
      after: 269,
      parts: [
        {
          license: 'Northwest registered agent, sold by the year',
          year: { unit: 'One state, a year', before: 125, after: 70 },
        },
        {
          license: 'Northwest 20 scans and office lease, sold by the year',
          year: { unit: 'One address, a year', before: 99, after: 99 },
        },
        {
          license: 'Northwest yearly state report filing',
          year: { unit: 'One state, a year', before: 100, after: 100 },
        },
      ],
      note: 'These are estimates. The registered agent is $70 through us, before and after approval. The office is in 25 states. In any other state, put the $99 toward a local mailbox or office. Your state adds its own fee to the yearly report, and registering to ask for donations can have its own state fee too. The bank account is free if you keep $2,000 in it.',
    },
    aiHelps:
      'Drafts your mission plan, minutes and policies for your board to read, and lists what is due and when.',
    intro:
      'This covers forming your charity, its bank account, its core documents, its yearly filings, its address and legal help. Put the yearly dates on your charity’s calendar.',
    needs: [
      {
        need: 'Form your nonprofit with your state',
        pick: ['northwest'],
        why: 'It files the papers that create your nonprofit corporation, and takes your legal and state mail after that. It can also keep a board member’s home address off the public record. It is what we use ourselves.',
        backups: [
          {
            tool: 'state-business-office',
            giveUp:
              'You fill in and send the papers yourself, and a leader’s home address can end up on the public record.',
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
        askAi:
          'Help me write a mission plan for our charity. Ask me one question at a time about the problem we solve, who we help, our programs, our leaders, what a year costs, where the money comes from and our goals for three years. Then write the plan in about five pages, and a short version I can show a donor. Mark every guess, and don’t make up any numbers.',
        askAiAnywhere: true,
        know: [
          'Meta Muse can do this for free too.',
          'Have your board read it and vote on it. Update it once a year.',
        ],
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
        backups: [
          {
            tool: 'state-business-office',
            giveUp:
              'Someone’s name and address become public. That person has to be there on workdays to take legal mail, and has to file the yearly report.',
          },
        ],
        know: [
          'Signing up for the registered agent also signs you up for the yearly report. Northwest charges your card about 90 days before the state’s deadline. You can cancel that part at any time and file the report yourself.',
          'Get it through us for $70 a year instead of $125, before or after IRS approval. Ask us on our contact page before you sign up with Northwest yourself.',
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
        need: 'Give your charity a legal address',
        pick: ['northwest'],
        why: 'Use the registered agent’s address as your charity’s legal address, and only for legal filings. It comes with the registered agent service, and it can keep a board member’s home off the public record. Everyday mail goes to your office address, which is the next step.',
        know: [
          'It scans only a few pieces of regular mail a year. Some of its pages say ten and some say five. After that, you pay for each one.',
        ],
      },
      {
        need: 'Have your mail opened, and get an office address',
        pick: ['northwest-office'],
        why: 'Northwest opens and scans the mail your charity is sent, so nothing waits in someone’s home. In 25 states, this plan also gives you an office address with its own suite number. Use it for your mail and on your website. It is a different address from the registered agent’s, which is only for legal filings.',
        know: [
          'Plan on $99 a year, even if you end up with a local mailbox or office. If your state isn’t on Northwest’s list, such as Pennsylvania, put the $99 toward one.',
          'You fill in a post office form, number 1583, so that Northwest may open your mail.',
          'Don’t have checks or packages sent there. Northwest charges extra to send the paper on to you, and its terms say that packages are generally refused. Ask donors to give through Zeffy.',
          'You have 50 days to ask for a piece of mail before it is shredded.',
          'It isn’t a room to work in every day. Use the address on Google Maps only if your charity’s own people staff it. Otherwise list the area you serve and hide the address.',
          'Your website always shows your city and state, and that is enough if you have no office. Never use a volunteer’s home.',
        ],
        backups: [
          {
            tool: 'ups-store',
            giveUp:
              'Some states won’t accept it as a legal address, so you would still need Northwest. Use it only for checks and packages.',
          },
          {
            tool: 'usps-po-box',
            giveUp:
              'It can’t be your legal address, and UPS and FedEx can’t deliver to it. It is only for letters, such as checks from donors.',
          },
        ],
      },
      {
        need: 'Get free legal help',
        pick: ['trustlaw'],
        why: 'It matches charities with law firms that work for free. It is run by the Thomson Reuters Foundation.',
        backups: [
          {
            tool: 'bar-association',
            giveUp: 'Some lawyers charge for a first talk. Ask TrustLaw first.',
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
    short: 'Visitor statistics',
    top: [
      ['google-tag-manager'],
      ['google-analytics'],
      ['google-search-console'],
      ['microsoft-clarity'],
      ['meta-pixel'],
    ],
    yearly: { before: 0, after: 0 },
    aiHelps: 'Reads your reports, tells you what they mean, and fixes the page that people leave.',
    intro:
      'All five are our picks, and each adds something the others don’t. Set up the first four in this order. Then add the Meta Pixel to them.',
    steps: true,
    needs: [
      {
        need: 'Hold all of your website’s tracking in one place',
        pick: ['google-tag-manager'],
        why: 'You can add or change the next four without changing the website. Anyone who can publish in it can add code to your website, so keep that to one or two people.',
        askAi: 'Add Google Tag Manager to the website. Here is our ID, which starts with GTM-.',
        askBrowser:
          'Use the browser on my computer, where I’m signed in. Open Google Tag Manager and make an account and a container for OUR WEBSITE. Stop at the terms, so I can agree myself. Then give me our ID, which starts with GTM-.',
      },
      {
        need: 'See how many people visit and what they read',
        pick: ['google-analytics'],
        why: 'It gives you numbers to show a board or a funder. Google requires a privacy policy on your website that says you use it.',
        askBrowser:
          'Use the browser on my computer, where I’m signed in. Open Google Analytics and tell me how many people visited last month, which pages they read and where they came from. Only look. Don’t change anything.',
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
      {
        need: 'See who comes from Facebook and Instagram',
        pick: ['meta-pixel'],
        why: 'It adds to the Google tools and doesn’t replace them. It shows which visits come from your Facebook and Instagram posts and ads, and it helps your ads reach people who are likely to care. It sends details about each visitor to Meta, so keep it off pages about health, pages where people ask for help, and anything made for children.',
        askAi:
          'Check that our privacy policy names the Meta Pixel, and that the Pixel stays off our Get help page and any page for children.',
        know: [
          'Name it in your privacy policy.',
          'Meta doesn’t allow sensitive details, such as health information, to be sent through it.',
          'If your charity gives medical care, ask a lawyer first. Federal health privacy rules limit tracking tools.',
        ],
      },
    ],
  },
  {
    id: 'accounting',
    title: 'Accounting',
    short: 'Accounting',
    top: [['google-sheets', 'excel'], ['quickbooks']],
    yearly: {
      before: 1680,
      after: 80,
      parts: [
        {
          license: 'QuickBooks Online Plus, for up to five people',
          month: { unit: 'The charity, a month', before: 140, after: 6.67 },
          year: { unit: 'The charity, a year', before: 1680, after: 80 },
        },
      ],
      note: 'Intuit bills the public price every month. TechSoup charges its $80 once a year. Before approval, our free spreadsheet does the job.',
    },
    aiHelps:
      'Sorts payments into categories, looks for mistakes, and drafts the treasurer’s report. Take out donors’ names first.',
    needs: [
      {
        need: 'Keep your books for free until you have QuickBooks',
        pick: ['google-sheets', 'excel'],
        either: true,
        why: 'Use our spreadsheet from the first gift. Type in each payment once. It adds up your totals, and it lays out your payments the way QuickBooks Online asks for them, so you don’t type them again when you move.',
        know: [
          'The guide has the file and the steps. It works in both. For Google, upload it to your charity’s Google Drive and open it with Sheets.',
          'Sort each payment under an account, such as Donations or Travel, and note the program it was for.',
          'Keep the receipts in your charity’s own folder, by year.',

          'When you move, don’t also let QuickBooks pull the same months from your bank. Otherwise every payment counts twice.',
        ],
      },
      {
        need: 'Move to QuickBooks once the IRS approves you',
        pick: ['quickbooks'],
        why: 'You can keep each fund’s money separate with a feature called classes, it connects to your bank, and it has a low nonprofit price.',
        backups: [
          {
            tool: 'wave',
            giveUp:
              'Your books would start in a system we don’t use, and you would still have to move them to QuickBooks later.',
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
    short: 'Passwords',
    top: [['lastpass'], ['google-authenticator', 'microsoft-authenticator'], ['passkeys']],
    yearly: {
      before: 168,
      after: 134,
      parts: [
        {
          license: 'LastPass Business, billed yearly',
          month: { unit: 'One person, a month', before: 7, after: 5.6 },
          year: { unit: 'Two people, a year', before: 168, after: 134 },
        },
      ],
      note: 'The nonprofit price is an estimate. LastPass sets it when you ask, and ours came to about 20% less.',
    },
    aiHelps:
      'Writes your sign-in checklist and tells you which accounts still need a code. Never give it a password.',
    intro: 'You need all three. They protect different things.',
    needs: [
      {
        need: 'Save passwords and share them safely',
        pick: ['lastpass'],
        why: 'It works in the main browsers and on iPhone and Android, and the Business plan lets your team share logins. We require it for two people with the same admin rights, so one can get the other back in. Each protects it with a long master password they use nowhere else, and with sign-in codes.',
        backups: [
          {
            tool: 'google-password-manager',
            giveUp: 'It is made for one person, not for a team that shares logins.',
          },
          {
            tool: 'edge-password-manager',
            giveUp: 'It is made for one person, not for a team that shares logins.',
          },
        ],
      },
      {
        need: 'Add a sign-in code to every account',
        pick: ['google-authenticator', 'microsoft-authenticator'],
        either: true,
        why: 'A stolen password is not enough to get in. Use Microsoft’s app if your email is with Microsoft, and Google’s for everything else. Turn on the app’s backup, and save the recovery codes in your password manager. Print the codes for your email and the password manager itself, and keep them somewhere safe.',
        know: [
          'Microsoft’s backup leaves out work accounts, so set up a new phone before you give up the old one.',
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
    short: 'Website and domain',
    top: [['github-pages'], ['cloudflare']],
    yearly: { before: 0, after: 0, note: 'If we build your website, we pay for your .org.' },
    aiHelps:
      'Builds your pages, makes and tests every change, puts it live on your yes, and records on GitHub what changed, when and why.',
    intro:
      'We set these up for the charities we support, and they work together. To change your website, ask your AI agent.',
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
        why: 'Your AI agent can write it, so there is no tool to buy. Have someone who speaks the language well read it before it goes live.',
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
        need: 'If you still think you need an app, talk with us first',
        pick: ['azure', 'aws'],
        either: true,
        onlyPlace: true,
        why: 'Read the warning below before you go further. In 99 cases out of 100, a tool on this page does the job. If yours is the one that truly needs an app, these credits for nonprofits are the cheapest way to run it. The Azure credits come with Microsoft for Nonprofits.',
        know: [
          'Our free hosting is for web pages, so it can’t run an app. We can link to one from your website.',
          'Set a spending alert on the first day, and put the date the credits end on your calendar.',
        ],
        backups: [
          {
            tool: 'vercel',
            giveUp:
              'We don’t recommend it. On the free plan, Vercel can shut an app down without notice, and can use what you put there to train AI.',
            know: [
              'Its free plan is for non-commercial use, and Vercel’s support has confirmed to us that nonprofits can use it. Its written terms don’t name nonprofits, so ask first if your app would take payments or sell tickets.',
            ],
          },
        ],
      },
    ],
    warning: {
      id: 'apps',
      title: 'Why we don’t support apps',
      text: [
        'An app that people type into stores what they type, and your charity becomes responsible for it. An app that breaks, or that nobody looks after once its builder leaves, can lose those records for good. If the information gets out, you can owe letters to every person affected, reports to your state and sometimes to the federal government, and the cost of putting it right. A small charity can lose everything that way.',
        'The risk is highest if you work with children, or if you hold names and addresses, ID numbers, payment details or medical information. The companies behind the tools on this page have people whose whole job is to keep that information safe. You don’t.',
      ],
      rules: [
        {
          name: 'Personal information',
          rule: 'Every state has a law on telling people when their information gets out, and many of them cover nonprofits. In Pennsylvania you tell each person without unreasonable delay. If more than 500 people there are affected, you tell the Attorney General at the same time. If Social Security, bank account or driver’s license numbers got out, you also pay for a year of credit monitoring.',
          sources: [
            {
              label: 'FTC guide to data breaches',
              href: 'https://www.ftc.gov/business-guidance/resources/data-breach-response-guide-business',
            },
            {
              label: 'Pennsylvania’s rules',
              href: 'https://www.attorneygeneral.gov/report-a-data-breach/bpina/',
            },
          ],
        },
        {
          name: 'Medical records',
          rule: 'HIPAA covers health plans, and clinics and other providers that send bills or insurance claims electronically. They must tell each person within 60 days and report to the federal health department. A company that handles records for them must tell them.',
          sources: [
            {
              label: 'Federal health department on HIPAA breaches',
              href: 'https://www.hhs.gov/hipaa/for-professionals/breach-notification/index.html',
            },
          ],
        },
        {
          name: 'Health apps',
          rule: 'An app that keeps people’s health information can fall under the FTC’s Health Breach Notification Rule even when HIPAA doesn’t apply, and that includes a nonprofit’s app. You have at most 60 days to tell each person, and you report to the FTC. Breaking the rule can cost up to $53,088 for each violation.',
          sources: [
            {
              label: 'FTC page on the health rule',
              href: 'https://www.ftc.gov/business-guidance/resources/complying-ftcs-health-breach-notification-rule-0',
            },
          ],
        },
        {
          name: 'Children',
          rule: 'The federal children’s privacy law, COPPA, covers websites and apps that collect information from children under 13. Most nonprofits are outside it, but the FTC asks them to protect children the same way, and your state’s laws still apply.',
          sources: [
            {
              label: 'FTC answers on COPPA',
              href: 'https://www.ftc.gov/business-guidance/resources/complying-coppa-frequently-asked-questions',
            },
          ],
        },
        {
          name: 'Payment cards',
          rule: 'The card companies’ own security standard, PCI DSS, applies to anyone who takes card payments. It isn’t a law, but it comes with your right to take cards. Zeffy’s own checkout keeps card numbers away from you.',
          sources: [
            {
              label: 'PCI Security Standards Council',
              href: 'https://www.pcisecuritystandards.org/',
            },
          ],
        },
      ],
      close:
        'This is general information, not legal advice. The rules that apply depend on your state and your work, so ask a lawyer. TrustLaw, under Legal services, may be able to match you with one for free.',
    },
    avoid: [
      {
        what: 'Building an app',
        why: 'the legal risk is high, and a tool on this page almost always meets the need better.',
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

/**
 * What comes off the public price before approval. A free way does the job until
 * then for QuickBooks, monday.com and Canva, and the registered agent is $55 less
 * through us.
 */
export const savedBeforeApproval = 1680 + 684 + 144 + 55

/** Paid one time, so never part of a yearly total. */
export const onceFees: { what: string; tool: ToolId; price: string; note: string }[] = [
  {
    what: 'Form your nonprofit',
    tool: 'northwest',
    price: '$39 + state fee',
    note: 'This includes your first year of its registered agent service. After that year, it is $70 a year through us.',
  },
  {
    what: 'Apply to the IRS for 501(c)(3) status',
    tool: 'irs-1023',
    price: '$275 or $600',
    note: 'The short form, 1023-EZ, is $275. The full form is $600. You pay the IRS.',
  },
]

/** Costs that few charities have, so they stay out of the yearly total. */
export const rareCosts: { what: string; tool: ToolId; price: string; note: string }[] = [
  {
    what: 'Search for grants from home',
    tool: 'candid-premium',
    price: '$1,199 a year',
    note: 'Free in person at a Candid partner location. A Gold seal may earn a small charity a free year.',
  },
  {
    what: 'Keep less than $2,000 in the bank',
    tool: 'wells-fargo',
    price: '$15 a month',
    note: 'Only for a month when the account drops below $2,000.',
  },
  {
    what: 'Run background checks',
    tool: 'sterling-volunteers',
    price: '$19 to $39 each',
    note: 'Court fees are extra. So is a one-time setup fee, which it doesn’t publish. Volunteers can pay all or part.',
  },
  {
    what: 'Amazon cloud credits',
    tool: 'aws',
    price: '$95',
    note: 'For $1,000 in credits, through TechSoup. Most charities don’t need this, and Microsoft’s $2,000 in credits has no fee.',
  },
]

const dollarsOf = (cost: YearlyCost) => (typeof cost === 'number' ? cost : 0)

/** What changes for a charity that picks Microsoft: its seats, and BoldSign for signing. */
const microsoftInstead = { before: 336 + 60 - 403, after: 84 - 101 }

/** What the picks cost in a year, all together, with Google for the seats. */
export const yearlyTotal = techTypes.reduce(
  (sum, { yearly }) => ({
    before: sum.before + dollarsOf(yearly.before),
    after: sum.after + dollarsOf(yearly.after),
  }),
  { before: 0, after: 0 }
)

export const yearlyTotalMicrosoft = {
  before: yearlyTotal.before + microsoftInstead.before,
  after: yearlyTotal.after + microsoftInstead.after,
}

/**
 * The tools that cover many types at once, for the box at the top of the page.
 * The AI agent isn't here, because it helps with every type.
 */
export interface Suite {
  name: string
  intro: string
  /** Every pick that comes with it. */
  tools: ToolId[]
  /** `helps` is for a part of the job. The pick that does the job is another tool. */
  covers: { what: string; type: string; helps?: boolean }[]
}

export const suites: Suite[] = [
  {
    name: 'Zeffy',
    intro: 'One free account for everything that brings in money and people.',
    tools: ['zeffy'],
    covers: [
      { what: 'Donations', type: 'donations' },
      { what: 'Event tickets', type: 'donations' },
      { what: 'Dues', type: 'donations' },
      { what: 'Small shop', type: 'donations' },
      { what: 'Card payments by phone', type: 'donations' },
      { what: 'Tax receipts', type: 'donations' },
      { what: 'Donor list', type: 'donations' },
      { what: 'Newsletters', type: 'social' },
      { what: 'Newsletter sign-up form', type: 'forms' },
      { what: 'Volunteer intake form', type: 'volunteers' },
    ],
  },
  {
    name: 'Google for Nonprofits',
    intro: 'Free for a 501(c)(3), plus two paid seats. Use its email or Microsoft’s, not both.',
    tools: [
      'google-for-nonprofits',
      'google-workspace',
      'google-business-standard',
      'google-forms',
      'google-esignature',
      'google-meet',
      'google-voice',
      'google-calendar',
      'google-vids',
      'youtube',
      'google-maps',
      'google-tag-manager',
      'google-analytics',
      'google-search-console',
      'google-sheets',
      'google-authenticator',
      'cloud-storage',
    ],
    covers: [
      { what: 'Email at your domain', type: 'email' },
      { what: 'Files (Drive)', type: 'email' },
      { what: 'Video calls (Meet)', type: 'email' },
      { what: 'Phone number (Voice, paid, on a personal account)', type: 'email' },
      { what: 'Forms', type: 'forms' },
      { what: 'Signing (with a paid seat)', type: 'forms' },
      { what: 'Request for help form', type: 'intake' },
      { what: 'Events calendar', type: 'calendar' },
      { what: 'Booking page', type: 'calendar' },
      { what: 'Video maker (Vids)', type: 'social' },
      { what: 'YouTube', type: 'social' },
      { what: 'Maps', type: 'social' },
      { what: 'Free search ads', type: 'trust' },
      { what: 'Core documents folder', type: 'legal', helps: true },
      { what: 'Website statistics', type: 'statistics' },
      { what: 'Books (Sheets)', type: 'accounting' },
      { what: 'Sign-in codes', type: 'security' },
      { what: 'AI helper (Gemini)', type: 'ai', helps: true },
    ],
  },
  {
    name: 'Microsoft for Nonprofits',
    intro: 'Free for a 501(c)(3), plus two paid seats. Use its email or Google’s, not both.',
    tools: [
      'microsoft-nonprofits',
      'microsoft-365',
      'microsoft-business-standard',
      'microsoft-forms',
      'bookings',
      'outlook-calendar',
      'teams',
      'clipchamp',
      'microsoft-clarity',
      'excel',
      'microsoft-authenticator',
      'azure',
      'cloud-storage',
    ],
    covers: [
      { what: 'Email at your domain', type: 'email' },
      { what: 'Files (OneDrive)', type: 'email' },
      { what: 'Video calls (Teams)', type: 'email' },
      { what: 'Word and Excel on the web', type: 'email' },
      { what: 'Word and Excel on your computer (with a paid seat)', type: 'email' },
      { what: 'Forms', type: 'forms' },
      { what: 'Request for help form', type: 'intake' },
      { what: 'Events calendar', type: 'calendar' },
      { what: 'Booking page', type: 'calendar' },
      { what: 'Video maker (Clipchamp, with a paid seat)', type: 'social' },
      { what: '$2,000 a year in cloud credits (Azure)', type: 'website', helps: true },
      { what: 'Up to 75% off other plans', type: 'trust' },
      { what: 'Core documents folder', type: 'legal', helps: true },
      { what: 'See where visitors click (Clarity)', type: 'statistics' },
      { what: 'Books (Excel)', type: 'accounting' },
      { what: 'Sign-in codes', type: 'security' },
      { what: 'AI helper (Copilot Chat)', type: 'ai', helps: true },
    ],
  },
]

/** The picks for one type that don't come with any of the suites. */
export const specialists = (type: TechType): ToolId[] =>
  type.top.flat().filter((id) => !suites.some((suite) => suite.tools.includes(id)))

/** A to Z, each tool with every type it appears under. */
export const toolIndex = (Object.keys(tools) as ToolId[])
  .map((id) => ({
    id,
    name: tools[id].name,
    types: techTypes.filter((type) =>
      type.needs.some(
        (need) => need.pick.includes(id) || need.backups?.some((backup) => backup.tool === id)
      )
    ),
  }))
  .sort((a, b) => a.name.localeCompare(b.name, 'en'))
