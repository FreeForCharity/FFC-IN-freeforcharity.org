// Data behind /website-service-map/. `read` is the month a price was read on the
// company's own website. Change it whenever you check that price again.

export type Tier = 'Free' | 'Low-cost' | 'Paid'

export interface ServiceOption {
  tier: Tier
  name: string
  cost: string
  read?: string
  when: string
}

export interface FeatureMap {
  id: string
  feature: string
  serviceType: string
  pick: string
  why: string
  options: ServiceOption[]
}

export const featureMaps: FeatureMap[] = [
  {
    id: 'donations',
    feature: 'Donations',
    serviceType: 'Online giving platform',
    pick: 'Zeffy',
    why: 'It has the features most small charities need, no monthly cost and no card fees for the charity, so the whole gift reaches you.',
    options: [
      {
        tier: 'Free',
        name: 'Zeffy',
        cost: 'No monthly, platform or card fees.',
        read: 'Dec 2026',
        when: 'You want giving, receipts, tickets, a store and newsletters in one place.',
      },
      {
        tier: 'Low-cost',
        name: 'Give Lively',
        cost: 'No monthly or platform fee. Card fees are 2.9% + $0.30, or 2.2% + $0.30 with Stripe’s nonprofit discount.',
        read: 'Dec 2026',
        when: 'You want text-to-donate, a live total on a screen at events, or a link to Salesforce.',
      },
      {
        tier: 'Low-cost',
        name: 'Givebutter',
        cost: 'No platform fee if you let donors tip, or 3% if you turn tips off. Card fees are 2.9% + $0.30.',
        read: 'Dec 2026',
        when: 'You already use it and it works for you.',
      },
      {
        tier: 'Paid',
        name: 'Bloomerang',
        cost: 'Fundraising from $40 a month and donor records from $125 a month, billed yearly. Its card fees aren’t published.',
        read: 'Dec 2026',
        when: 'You have staff who need detailed donor records, reports and grant tracking.',
      },
    ],
  },
  {
    id: 'store',
    feature: 'Online store',
    serviceType: 'Shop and checkout',
    pick: 'Zeffy',
    why: 'You keep the full price of each item, and buyers show up in the same place as your donors.',
    options: [
      {
        tier: 'Free',
        name: 'Zeffy',
        cost: 'No monthly or card fees.',
        read: 'Dec 2026',
        when: 'You sell a small range, such as T-shirts or cookbooks, and send orders yourself.',
      },
      {
        tier: 'Low-cost',
        name: 'Square',
        cost: 'The free plan charges 3.3% + $0.30 for each online sale.',
        read: 'Dec 2026',
        when: 'You also sell in person and want one stock list for both.',
      },
      {
        tier: 'Paid',
        name: 'Shopify',
        cost: 'Basic is $39 a month, or $29 a month billed yearly, plus 2.9% + $0.30 for each online sale.',
        read: 'Dec 2026',
        when: 'The shop is a main source of income, with many products and shipping rules.',
      },
    ],
  },
  {
    id: 'tickets',
    feature: 'Event tickets and registrations',
    serviceType: 'Ticketing',
    pick: 'Zeffy',
    why: 'The full ticket price reaches you, and the same account handles raffles and auctions.',
    options: [
      {
        tier: 'Free',
        name: 'Zeffy',
        cost: 'No ticket or card fees.',
        read: 'Dec 2026',
        when: 'You sell tickets to people who already know you.',
      },
      {
        tier: 'Low-cost',
        name: 'Eventbrite',
        cost: 'Free for free events. Paid tickets cost 3.7% + $1.79 each, plus 2.9% for card processing.',
        read: 'Dec 2026',
        when: 'You want strangers to find your event in a public listing.',
      },
    ],
  },
  {
    id: 'memberships',
    feature: 'Memberships',
    serviceType: 'Membership dues and records',
    pick: 'Zeffy',
    why: 'It collects dues with no fees to the charity.',
    options: [
      {
        tier: 'Free',
        name: 'Zeffy',
        cost: 'No monthly or card fees.',
        read: 'Dec 2026',
        when: 'You need to collect dues and know who has paid.',
      },
      {
        tier: 'Paid',
        name: 'Bloomerang',
        cost: 'Donor records from $125 a month, billed yearly.',
        read: 'Dec 2026',
        when: 'You need membership levels, donor history and reports tied together.',
      },
    ],
  },
  {
    id: 'newsletters',
    feature: 'Newsletters',
    serviceType: 'Email sending',
    pick: 'Zeffy',
    why: 'It sends to your donors and buyers without copying lists between tools, and it can send from your own domain once we add the records in Cloudflare.',
    options: [
      {
        tier: 'Free',
        name: 'Zeffy',
        cost: 'No monthly fee.',
        read: 'Dec 2026',
        when: 'You send news and appeals to people who give, buy or sign up.',
      },
      {
        tier: 'Low-cost',
        name: 'Mailchimp',
        cost: 'Free up to 250 contacts and 500 emails a month. Essentials starts at $13 a month for the first 12 months, with 15% off for nonprofits.',
        read: 'Dec 2026',
        when: 'You already use it, or you need more design choices and automatic email series.',
      },
    ],
  },
  {
    id: 'forms',
    feature: 'Contact and other forms',
    serviceType: 'Form builder',
    pick: 'Email and phone buttons, then a Zeffy form',
    why: 'A button that emails or calls you has nothing to break. When you need a form, a Zeffy one keeps the answers with your supporters.',
    options: [
      {
        tier: 'Free',
        name: 'Zeffy, Microsoft Forms or Google Forms',
        cost: 'No cost. Microsoft Forms and Google Forms come with the free nonprofit email plans.',
        when: 'You need an application, survey or volunteer form.',
      },
      {
        tier: 'Paid',
        name: 'Jotform',
        cost: 'Free for 5 forms and 100 answers a month. Bronze is $39 a month, with 50% off for nonprofits.',
        read: 'Dec 2026',
        when: 'You need file uploads, signatures or long forms with steps.',
      },
    ],
  },
  {
    id: 'calendar',
    feature: 'Event calendar',
    serviceType: 'Shared calendar',
    pick: 'Google Calendar',
    why: 'You change the calendar once and the website shows it, with no edit to the page.',
    options: [
      {
        tier: 'Free',
        name: 'Google Calendar',
        cost: 'No cost.',
        when: 'You have regular meetings or events.',
      },
    ],
  },
  {
    id: 'bookings',
    feature: 'Appointments',
    serviceType: 'Booking page',
    pick: 'Microsoft Bookings',
    why: 'It is part of the free nonprofit email plan many of our charities already have.',
    options: [
      {
        tier: 'Free',
        name: 'Microsoft Bookings',
        cost: 'Included in Microsoft 365 Business Basic, which is free for eligible nonprofits.',
        read: 'Dec 2026',
        when: 'You use Microsoft 365 for email.',
      },
      {
        tier: 'Low-cost',
        name: 'Square Appointments',
        cost: 'The free plan charges 3.3% + $0.30 for each online payment.',
        read: 'Dec 2026',
        when: 'You charge for appointments.',
      },
    ],
  },
  {
    id: 'volunteers',
    feature: 'Volunteers',
    serviceType: 'Volunteer listings and shift sign-ups',
    pick: 'Idealist to find people, SignUpGenius to fill shifts',
    why: 'Idealist reaches people looking for a cause. A sign-up sheet lets people choose their own shift.',
    options: [
      {
        tier: 'Free',
        name: 'Idealist',
        cost: 'No cost to list volunteer roles.',
        read: 'Oct 2026',
        when: 'You need new volunteers.',
      },
      {
        tier: 'Free',
        name: 'SignUpGenius',
        cost: 'Free with ads.',
        read: 'Dec 2026',
        when: 'You have shifts, meals or supplies to divide up.',
      },
      {
        tier: 'Paid',
        name: 'Bloomerang Volunteer',
        cost: 'From $119 a month, billed yearly.',
        read: 'Dec 2026',
        when: 'You manage many volunteers and need hours, screening and scheduling together.',
      },
    ],
  },
  {
    id: 'email',
    feature: 'Email at your own domain',
    serviceType: 'Email and office tools',
    pick: 'Microsoft 365 or Google Workspace, whichever your team already knows',
    why: 'Both are free for eligible nonprofits, and we have a setup guide for each.',
    options: [
      {
        tier: 'Free',
        name: 'Microsoft 365 Business Basic',
        cost: 'Free for up to 300 people at eligible nonprofits.',
        read: 'Oct 2026',
        when: 'Your team uses Outlook, Word and Excel.',
      },
      {
        tier: 'Free',
        name: 'Google Workspace for Nonprofits',
        cost: 'Free for up to 2,000 people at eligible nonprofits.',
        read: 'Nov 2026',
        when: 'Your team uses Gmail and Google Docs.',
      },
    ],
  },
  {
    id: 'media',
    feature: 'Video and maps',
    serviceType: 'Video hosting and maps',
    pick: 'YouTube and Google Maps',
    why: 'Both can be shown on your page, and visitors already know them.',
    options: [
      {
        tier: 'Free',
        name: 'YouTube',
        cost: 'No cost.',
        when: 'You have videos or a recorded service to share.',
      },
      {
        tier: 'Free',
        name: 'Google Maps',
        cost: 'No cost to show a simple map.',
        when: 'People visit you in person.',
      },
    ],
  },
  {
    id: 'statistics',
    feature: 'Visitor statistics',
    serviceType: 'Website analytics',
    pick: 'Google Analytics',
    why: 'It shows which pages people read, and it follows the choice each visitor makes about cookies.',
    options: [
      {
        tier: 'Free',
        name: 'Google Analytics',
        cost: 'No cost.',
        when: 'You report on reach to a board or a funder.',
      },
    ],
  },
  {
    id: 'trust',
    feature: 'Showing donors you are a real charity',
    serviceType: 'Nonprofit profile',
    pick: 'Candid',
    why: 'Funders look there, and the profile gives you a seal to show on your website.',
    options: [
      {
        tier: 'Free',
        name: 'Candid',
        cost: 'No cost for your profile or its seals.',
        read: 'Dec 2026',
        when: 'You ask anyone for money.',
      },
    ],
  },
  {
    id: 'hosting',
    feature: 'The website and its address',
    serviceType: 'Hosting and domain settings',
    pick: 'GitHub Pages and Cloudflare',
    why: 'There is no hosting bill and no server to look after, and we can fix a domain problem ourselves.',
    options: [
      {
        tier: 'Free',
        name: 'GitHub Pages',
        cost: 'No cost for a website of up to 1 GB.',
        read: 'Oct 2026',
        when: 'Your website is pages, pictures and links to the services above.',
      },
      {
        tier: 'Low-cost',
        name: 'Cloudflare',
        cost: 'Domain settings are free. Domains are sold at cost, with no markup.',
        read: 'Dec 2026',
        when: 'Always. It is where we manage domain settings.',
      },
    ],
  },
]

export interface GivingComparison {
  name: string
  tier: Tier
  monthly: string
  cardFees: string
  gift: string
  included: string
  missing: string
  suits: string
}

export const givingComparison: GivingComparison[] = [
  {
    name: 'Zeffy',
    tier: 'Free',
    monthly: '$0',
    cardFees: 'None for the charity',
    gift: '$100.00',
    included:
      'Donations, recurring gifts, receipts, tickets, raffles, auctions, memberships, a store, donor records and newsletters',
    missing: 'Text-to-donate',
    suits: 'Small charities that want everything in one place and no bills',
  },
  {
    name: 'Give Lively',
    tier: 'Low-cost',
    monthly: '$0',
    cardFees: '2.9% + $0.30, or 2.2% + $0.30 with Stripe’s nonprofit discount',
    gift: '$96.80, or $97.50 with the discount',
    included:
      'Donations, recurring gifts, tickets, supporter fundraising pages, text-to-donate, a live event display and a Salesforce link',
    missing:
      'A store, membership dues and newsletters. It also reviews each charity before accepting it',
    suits: 'Charities that raise money at live events or already use Salesforce',
  },
  {
    name: 'Bloomerang',
    tier: 'Paid',
    monthly: 'From $40 for fundraising and from $125 for donor records, billed yearly',
    cardFees: 'Not published. You have to ask',
    gift: 'We can’t work it out without the card fee',
    included:
      'Detailed donor records, reports, grant tracking, membership management, and volunteer tools as a separate product',
    missing: 'A free plan',
    suits: 'Charities with staff and a large donor list to look after',
  },
]
