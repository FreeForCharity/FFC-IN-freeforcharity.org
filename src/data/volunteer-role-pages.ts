import type { LandingPageContent } from '@/components/landing/LandingPage'
import data from './volunteer-role-pages.json'

/**
 * The volunteer role landing pages at /volunteer/<slug>/ (issues #610-#613 and
 * #618-#621). Add a role by adding an entry to volunteer-role-pages.json, then
 * run `node scripts/build-search-index.mjs`; the page, sitemap entry and links
 * between roles follow from the data.
 *
 * These pages are for recruiting. The detailed training stays on ffcadmin.org,
 * so link to it instead of copying it here.
 */
export interface VolunteerRolePage extends LandingPageContent {
  /** Short name used in lists of roles. */
  navLabel: string
}

export const volunteerRolePages: VolunteerRolePage[] = data.pages

export function volunteerRolePath(slug: string): string {
  return `/volunteer/${slug}/`
}

export function getVolunteerRolePage(slug: string): VolunteerRolePage | undefined {
  return volunteerRolePages.find((page) => page.slug === slug)
}
