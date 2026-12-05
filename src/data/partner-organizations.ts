/**
 * Partner and sister organizations shown on /partner-and-sister-organizations/.
 *
 * Every entry links to the organization's own page for its nonprofit
 * program. Descriptions say only what that page says, and deliberately leave
 * out prices and percentages, which vendors change often. Links and
 * descriptions were checked on 2026-12-05; re-check before adding to them.
 */

export type PartnerStatus = 'sister' | 'retired'

export interface PartnerOrganization {
  name: string
  /** Absolute https URL, or a site-relative path for FFC's own pages. */
  href: string
  description: string
  status?: PartnerStatus
}

export interface PartnerCategory {
  id: string
  heading: string
  intro: string
  organizations: PartnerOrganization[]
}

export const partnerCategories: PartnerCategory[] = [
  {
    id: 'sister-organizations',
    heading: 'Sister organizations',
    intro:
      'Nonprofits that, like Free For Charity, put skilled volunteers to work for other nonprofits.',
    organizations: [
      {
        name: 'Develop for Good',
        href: 'https://www.developforgood.org/',
        description:
          'Pairs college students and professional mentors with nonprofits to build websites and web and mobile apps.',
        status: 'sister',
      },
    ],
  },
  {
    id: 'nonprofits-in-our-space',
    heading: 'Nonprofits working in the same space',
    intro: 'Nonprofits that help other nonprofits get technology, skilled help, and visibility.',
    organizations: [
      {
        name: 'TechSoup',
        href: 'https://page.techsoup.org/membership',
        description:
          'Donated and discounted software, hardware, and services for nonprofits, with a free membership tier.',
      },
      {
        name: 'Candid',
        href: 'https://candid.org/nonprofits',
        description:
          'A free nonprofit profile and Seal of Transparency that donors and funders look up.',
      },
      {
        name: 'Idealist (now including VolunteerMatch)',
        href: 'https://www.idealist.org/volunteermatch',
        description: 'Free volunteer listings that reach millions of people looking to help.',
      },
      {
        name: 'Catchafire',
        href: 'https://www.catchafire.org/',
        description:
          'Matches nonprofits with skilled volunteers for strategy, finance, HR, technology, and marketing projects.',
      },
      {
        name: 'Taproot Foundation',
        href: 'https://taprootfoundation.org/',
        description: 'Matches nonprofits with pro bono professionals at no cost.',
      },
      {
        name: 'DataKind',
        href: 'https://www.datakind.org/',
        description: 'Data science and AI help for mission-driven organizations.',
      },
      {
        name: 'Tech Impact',
        href: 'https://techimpact.org/',
        description:
          'IT, Microsoft 365, website, cybersecurity, and data services for nonprofits at nonprofit rates.',
      },
      {
        name: 'NTEN',
        href: 'https://www.nten.org/',
        description:
          'A community for nonprofit technology staff, with courses, certificates, and a free technology assessment.',
      },
    ],
  },
  {
    id: 'productivity',
    heading: 'Email, office, and collaboration',
    intro: 'Companies with free or discounted programs for nonprofits.',
    organizations: [
      {
        name: 'Google for Nonprofits',
        href: 'https://www.google.com/nonprofits/',
        description:
          'Google Workspace for Nonprofits, Google Ad Grants, and the YouTube Nonprofit Program.',
      },
      {
        name: 'Microsoft Nonprofits',
        href: 'https://www.microsoft.com/en-us/nonprofits',
        description:
          'Microsoft 365 nonprofit plans and an annual Azure grant for eligible nonprofits.',
      },
      {
        name: 'Slack for Nonprofits',
        href: 'https://slack.com/intl/en-us/help/articles/204368833',
        description: 'Free and discounted Slack plans for eligible nonprofits.',
      },
      {
        name: 'Atlassian for Nonprofits',
        href: 'https://www.atlassian.com/teams/nonprofits/discount-pricing',
        description: 'Discounted Atlassian tools such as Jira and Confluence for nonprofit teams.',
      },
      {
        name: 'Asana for Nonprofits',
        href: 'https://asana.com/nonprofits',
        description: 'Discounted Asana plans for nonprofits.',
      },
      {
        name: 'Notion for Nonprofits',
        href: 'https://www.notion.com/nonprofits',
        description: 'Discounted Notion plans for nonprofits.',
      },
    ],
  },
  {
    id: 'design',
    heading: 'Design and content',
    intro: 'Tools for graphics, video, and documents.',
    organizations: [
      {
        name: 'Canva for Nonprofits',
        href: 'https://www.canva.com/canva-for-nonprofits/',
        description: 'Canva’s premium team features free for eligible nonprofits.',
      },
      {
        name: 'Adobe for Nonprofits',
        href: 'https://www.adobe.com/nonprofits',
        description: 'Adobe Express Premium free and discounted Acrobat for eligible nonprofits.',
      },
      {
        name: 'Docusign IMPACT',
        href: 'https://www.docusign.com/company/docusign-impact',
        description: 'Discounts on Docusign eSignature plans for nonprofits.',
      },
    ],
  },
  {
    id: 'fundraising',
    heading: 'Fundraising and donor management',
    intro: 'Platforms for taking donations and keeping track of supporters.',
    organizations: [
      {
        name: 'Zeffy',
        href: 'https://www.zeffy.com/',
        description:
          'A free fundraising platform for donations, ticketing, and memberships, with no platform or card fees for the nonprofit.',
      },
      {
        name: 'Salesforce for Nonprofits',
        href: 'https://www.salesforce.com/nonprofit/',
        description: 'Donated Salesforce licenses for eligible nonprofits through Power of Us.',
      },
      {
        name: 'HubSpot for Nonprofits',
        href: 'https://hubspot.com/nonprofits',
        description: 'Discounts on HubSpot Professional and Enterprise for eligible nonprofits.',
      },
    ],
  },
  {
    id: 'web-and-security',
    heading: 'Web, cloud, and security',
    intro: 'Hosting, code, cloud, and account security.',
    organizations: [
      {
        name: 'Cloudflare Project Galileo',
        href: 'https://www.cloudflare.com/galileo/',
        description:
          'Free Cloudflare protection, including DDoS mitigation, for at-risk civil society, human rights, and journalism groups.',
      },
      {
        name: 'GitHub for Nonprofits',
        href: 'https://docs.github.com/en/nonprofit/nonprofit-teams-plan',
        description: 'A free GitHub Team plan for nonprofits.',
      },
      {
        name: 'AWS Nonprofit Programs',
        href: 'https://aws.amazon.com/government-education/nonprofits/programs/',
        description: 'Promotional AWS credits and the AWS Imagine Grant for nonprofits.',
      },
      {
        name: 'Okta for Good',
        href: 'https://www.okta.com/blog/company-and-culture/expanding-nonprofit-access-to-okta-products/',
        description:
          'Free and discounted Okta sign-in and security licenses for 501(c)(3) nonprofits.',
      },
      {
        name: '1Password for Nonprofits',
        href: 'https://1password.com/for-non-profits/',
        description: 'Discounted password manager accounts for nonprofits.',
      },
    ],
  },
  {
    id: 'ai',
    heading: 'AI assistants',
    intro: 'Discounted AI plans, verified through Goodstack.',
    organizations: [
      {
        name: 'Claude for Nonprofits',
        href: 'https://claude.com/nonprofits',
        description: 'Discounted Claude Team and Enterprise plans for nonprofits.',
      },
      {
        name: 'ChatGPT for Nonprofits',
        href: 'https://help.openai.com/en/articles/9359041-chatgpt-for-nonprofits',
        description: 'Discounted ChatGPT Business and Enterprise plans for nonprofits.',
      },
      {
        name: 'Goodstack',
        href: 'https://www.goodstack.org/',
        description:
          'Free nonprofit verification that unlocks discounts from many of the companies on this page.',
      },
    ],
  },
  {
    id: 'past-partners',
    heading: 'Past partners',
    intro: 'Organizations we worked with that are no longer active.',
    organizations: [
      {
        name: 'Online Impacts',
        href: '/online-impacts-onboarding-guide/',
        description:
          'A nonprofit that built websites and gave free tech help to other nonprofits. It is no longer active, and the charities it supported can continue with Free For Charity.',
        status: 'retired',
      },
    ],
  },
]
