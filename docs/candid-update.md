<!-- GENERATED FILE — do not edit by hand. -->
<!-- Regenerate: node scripts/candid-update.mjs   Verify: node scripts/candid-update.mjs --check -->

# Candid (GuideStar) Platinum update — paste sheet

Generated from `impact.json` (generatedAt 2026-12-24, reporting year 2026), `text-metrics.json` (v2026-07-01), `volunteer-hours-model.json` (v2026-06-30) and `whmcs-members.json` (v2026-12-24).

How to use: sign in to the Candid nonprofit profile for Free For Charity, open
**Progress & results (Platinum)**, and enter each metric below with its per-year values.
Definitions/methodology text is written to paste into each metric description. After
submitting, update `verifiedAt` on the touched metrics in `impact.json`.

## Profile & seal status

- **Profile:** https://app.candid.org/profile/9326392/ (nonprofit_id 9326392, EIN 46-2471893)
- **Current seal:** 2024 Platinum (verified 2026-07-01 via the Candid MCP). Candid profiles **expire two years after the last published update**.
- **Last published:** 2026-07-02.
- **Renewal checklist (per Candid Help):** Bronze/Silver prerequisites (basics + program
  info), Gold (2024-or-2025 financials — a Form 990/990-N upload suffices — plus leader
  demographics), then Platinum: goals & strategies, board demographics, and **at least one
  impact metric from 2025** — the per-year table below satisfies that requirement.

## Per-year metrics (Progress & results)

Classified calendar years: 2023, 2024, 2025. Candid takes one value per year.

| Metric | 2023 | 2024 | 2025 |
| --- | ---: | ---: | ---: |
| Nonprofit support interactions handled (text channel) | 159 | 132 | 410 |
| New nonprofit organizations reaching out (text channel) | 21 | 5 | 16 |
| New volunteers engaged (text channel) | 19 | 5 | 21 |
| Active volunteers engaged (text channel) | 24 | 20 | 41 |
| Active nonprofit organizations engaged (text channel) | 24 | 32 | 61 |
| Volunteer hours contributed — text-based nonprofit support | 35 | 36 | 86 |

### Nonprofit support interactions handled (text channel)

- **Definition:** Text-message conversation threads with nonprofit organizations (new inquiries + existing partners) handled by Free For Charity volunteers, per calendar year.
- **Methodology:** Full census of the FFC Google Voice line: every thread individually classified by party; charity-org threads = newCharity + existingCharity. See text-metrics.json.

### New nonprofit organizations reaching out (text channel)

- **Definition:** Distinct nonprofit organizations making first contact with Free For Charity by text message, per calendar year.
- **Methodology:** Distinct first-contact senders, deduplicated across all classified years by first appearance (an organization first seen in an earlier year is not recounted).

### New volunteers engaged (text channel)

- **Definition:** Distinct volunteers making first contact with Free For Charity by text message, per calendar year.
- **Methodology:** Same distinct first-contact enumeration as the nonprofit series.

### Active volunteers engaged (text channel)

- **Definition:** Distinct volunteers with at least one FFC coordination thread during the calendar year (active that year, regardless of when first engaged).
- **Methodology:** Distinct contacts per year from the full Google Voice census, merged across phone numbers; excludes contractors and non-FFC traffic.

### Active nonprofit organizations engaged (text channel)

- **Definition:** Distinct nonprofit organizations with at least one charity-service thread during the calendar year (an organization active in multiple years counts in each).
- **Methodology:** Distinct organizations per year from the full Google Voice census; multiple contacts from one organization are merged and counted once.

### Volunteer hours contributed — text-based nonprofit support

- **Definition:** Volunteer hours spent supporting nonprofits over the text channel, per calendar year.
- **Methodology:** Modeled from the full thread census x per-category minutes (volunteer-hours-model.json v2026-06-30, pending org ratification): each charity thread costed by product category, volunteer-coordination threads at 8 min.

## Nonprofits served — CANONICAL

> **Candid needs an update.** It was last edited 2026-07-02; this series is from 2026-12-24. Overwrite every year on the profile with the values
> below, then set `candid.publishedAt` in `whmcs-members.json` to the date you did it.

Source: FFC-Cloudflare-Automation workflow 220, run 51681742872 (2026-12-24). Nonprofits served all-time: 257.

Methodology to paste: a nonprofit is served in a year when a service Free For Charity
delivered, or a domain it registered for the nonprofit, was in force at any time during that
year, or when Free For Charity accepted its application that year. Fraudulent, pending and
never-approved orders and for-profit customers are not counted. Computed from dated records
by one public, tested script; earlier values were restated the same way in December 2026.

| Year | Nonprofits served | New nonprofits | Cumulative | Charity domains |
| --- | ---: | ---: | ---: | ---: |
| 2014 | 1 | 1 | 1 | 1 |
| 2015 | 4 | 3 | 4 | 8 |
| 2016 | 16 | 12 | 16 | 29 |
| 2017 | 48 | 33 | 49 | 55 |
| 2018 | 63 | 19 | 68 | 75 |
| 2019 | 73 | 14 | 82 | 91 |
| 2020 | 85 | 16 | 98 | 88 |
| 2021 | 87 | 10 | 108 | 92 |
| 2022 | 82 | 2 | 110 | 93 |
| 2023 | 90 | 9 | 119 | 93 |
| 2024 | 102 | 16 | 135 | 99 |
| 2025 | 159 | 65 | 200 | 129 |
| 2026 (YTD) | 206 | 57 | 257 | 121 |

The 2026 value includes 24 charities with a live website we support and no dated record; earlier years cannot include them.

## Reporting-year snapshot metrics

| Candid metric | Value | Year | Source (paste as methodology) |
| --- | ---: | --- | --- |
| Nonprofits served (year to date) | 206 | 2026 | Nonprofits with a delivered service, a registered domain, an accepted application or a live site we support during 2026, year to date (workflow 220, run 51681742872) |
| Active nonprofit domains managed | 116 | 2026 | WHMCS domain registrations active on 2026-12-24 and owned by nonprofits we serve (workflow 220, run 51681742872) |
| Live nonprofit websites supported | 101 | 2026 | FFC-Cloudflare-Automation sites-list/sites_list.json: nonprofit sites that answered as Live on 2026-12-21 and have an FFC site repository, run on FFC hosting, or were opened and confirmed |
| Legacy nonprofit sites migrated to stable hosting | 11 | 2026 | FFC-Cloudflare-Automation sites-list/sites_list.json tier 4 |
| Program cost per nonprofit per year (USD) | 16.5 | 2026 | Cloudflare Registrar .org domain cost |
| Support text threads handled (3-year total) | 1153 | 2026 | Gmail Google Voice FULL CENSUS 2026-07-01: every thread in CY2023-2025 individually classified (5,951 total threads: 1,999 + 1,874 + 2,078). Charity/volunteer = 701 charity-org + 452 volunteer-coordination = 1,153 threads (~19% of traffic; the rest is personal/day-job noise). Threads, not individual messages. Per-year splits in text-metrics.json. Supersedes the earlier ~45%-of-6,193 sample estimate (2,780). |

## Not yet Candid-attributable (do NOT paste)

- **Total modeled volunteer hours (per engagement)** — volunteer-hours-model.json coefficients are proposed but pending org ratification; m365Email/onboarding lines also lack authoritative unit counts.
- **Uncaptured charity leads (discovery pipeline)** — confidence "low" — manual sample only, pending the automated M365 discovery run.
