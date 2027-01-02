/**
 * The accounts and pages a charity has to set up BEFORE it can fill in the
 * application. This is the one source of truth for that list: the
 * application pages here use it, and FFC Admin's /charity-prerequisites/
 * page reads the same data from /data/application-prerequisites.json
 * (published by src/app/data/application-prerequisites.json/route.ts).
 *
 * Whether an item is required on each form is NOT written here: it is worked
 * out from the WHMCS field requirements in application-fields.ts, so the two
 * can never disagree.
 */
import { APPLICATION_FIELD_SECTIONS, TRACKS, type Track } from './application-fields'

export type PrerequisiteRequirement = 'required' | 'optional' | 'not-asked'

export interface ApplicationPrerequisite {
  /** Stable key. */
  key: string
  label: string
  /** What to have ready, in one line. */
  what: string
  /** Section id in application-fields.ts: the #anchor on /501c3/ and /pre501c3/. */
  section: string
  /** WHMCS field slugs this prerequisite fills; decides required/optional. */
  fields: string[]
  /** FFC Admin setup-guide slugs (https://ffcadmin.org/guides/<slug>/), most useful first. */
  guides: string[]
}

export const APPLICATION_PREREQUISITES: ApplicationPrerequisite[] = [
  {
    key: 'github',
    label: 'GitHub account for your website maintainer',
    what: 'A personal GitHub username for whoever will edit the website.',
    section: 'maintainer',
    fields: ['technical-github'],
    guides: ['github-account'],
  },
  {
    key: 'officer-linkedin',
    label: 'LinkedIn profiles for your Chair, Secretary and Treasurer',
    what: 'A working personal LinkedIn profile for each of the three officers.',
    section: 'officer-linkedin',
    fields: ['chair-linkedin', 'secretary-linkedin', 'treasurer-linkedin'],
    guides: ['linkedin'],
  },
  {
    key: 'facebook-page',
    label: 'Charity Facebook Page',
    what: 'A public Facebook Page in the Nonprofit Organization category.',
    section: 'charity-social',
    fields: ['facebook-page'],
    guides: ['facebook-organization', 'facebook'],
  },
  {
    key: 'linkedin-page',
    label: 'Charity LinkedIn Page',
    what: 'A LinkedIn organization Page for the charity.',
    section: 'charity-social',
    fields: ['linkedin-page'],
    guides: ['linkedin-organization'],
  },
  {
    key: 'instagram',
    label: 'Instagram account',
    what: "The charity's public Instagram profile.",
    section: 'other-social',
    fields: ['social-instagram'],
    guides: ['instagram-organization'],
  },
  {
    key: 'candid',
    label: 'Candid (GuideStar) profile',
    what: 'A Candid profile with at least the Gold seal, and its public and full profile links.',
    section: 'candid',
    fields: ['guidestar-public', 'guidestar-full'],
    guides: ['candid-organization'],
  },
  {
    key: 'zeffy',
    label: 'Zeffy donation form',
    what: 'A live Zeffy donation form (free; the charity keeps 100%).',
    section: 'donations-volunteers',
    fields: ['zeffy-donation-url'],
    guides: ['zeffy-organization'],
  },
  {
    key: 'idealist',
    label: 'Idealist volunteer page',
    what: 'An Idealist organization page that lists your volunteer opportunities.',
    section: 'donations-volunteers',
    fields: ['idealist-url'],
    guides: ['idealist-organization'],
  },
  {
    key: 'public-phone',
    label: 'Public phone number (Google Voice)',
    what: 'A phone number you are happy to show in the website footer.',
    section: 'public-contact',
    fields: ['public-phone'],
    guides: ['google-voice'],
  },
  {
    key: 'techsoup',
    label: 'Your TechSoup answer',
    what: 'Whether TechSoup has validated your organization yet. Every 501(c)(3) needs to be validated, because TechSoup is how you get QuickBooks. If you are still waiting on the IRS, answer “no”: TechSoup can’t validate you until you are approved.',
    section: 'techsoup-email',
    fields: ['techsoup'],
    guides: ['techsoup'],
  },
  {
    key: 'ai-assistant',
    label: 'AI assistant for your team',
    what: 'Which AI tools your team uses, and how you plan to use them.',
    section: 'certifications',
    fields: ['ai-tools', 'ai-plan'],
    guides: ['ai-assistant'],
  },
]

/** Required if any of its fields is required on that form; optional if any is asked. */
export function prerequisiteRequirement(
  item: ApplicationPrerequisite,
  track: Track
): PrerequisiteRequirement {
  const key = TRACKS[track].key
  const reqs = APPLICATION_FIELD_SECTIONS.flatMap((s) => s.fields)
    .filter((f) => item.fields.includes(f.slug))
    .map((f) => f[key])
  if (reqs.includes('R')) return 'required'
  if (reqs.includes('O')) return 'optional'
  return 'not-asked'
}

/** The published shape FFC Admin syncs. Bump `version` on a breaking change. */
export function prerequisitesFeed() {
  return {
    version: 1,
    source: 'https://freeforcharity.org/data/application-prerequisites.json',
    note: 'Generated from FFC-IN-freeforcharity.org src/data/application-prerequisites.ts. Do not edit copies by hand.',
    tracks: {
      '501c3': { name: TRACKS['501c3'].name, page: `https://freeforcharity.org/501c3/` },
      pre501c3: { name: TRACKS.pre501c3.name, page: `https://freeforcharity.org/pre501c3/` },
    },
    items: APPLICATION_PREREQUISITES.map((item) => ({
      key: item.key,
      label: item.label,
      what: item.what,
      guides: item.guides,
      '501c3': {
        requirement: prerequisiteRequirement(item, '501c3'),
        fieldGuide: `https://freeforcharity.org/501c3/#${item.section}`,
      },
      pre501c3: {
        requirement: prerequisiteRequirement(item, 'pre501c3'),
        fieldGuide: `https://freeforcharity.org/pre501c3/#${item.section}`,
      },
    })),
  }
}
