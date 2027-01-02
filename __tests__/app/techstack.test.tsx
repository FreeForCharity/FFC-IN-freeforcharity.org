import { existsSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import React from 'react'
import { render, screen, within } from '@testing-library/react'
import { axe } from '../utils/axe'
import TechStack from '@/app/techstack/page'
import { helpTopicApplies } from '@/data/application-help'
import {
  onceFees,
  rareCosts,
  specialists,
  suites,
  techTypes,
  toolIndex,
  tools,
  yearlyTotal,
  type YearlyCost,
} from '@/data/tech-stack'

const root = join(__dirname, '..', '..')
const shown = (cost: YearlyCost) =>
  typeof cost === 'number'
    ? `$${cost.toLocaleString('en-US', { minimumFractionDigits: Number.isInteger(cost) ? 0 : 2 })}`
    : cost

describe('Tech stack page', () => {
  it('shows our pick and its cost under every need', () => {
    render(<TechStack />)
    for (const type of techTypes) {
      const section = screen.getByRole('region', { name: type.title })
      expect(section).toHaveAttribute('id', type.id)
      for (const need of type.needs) {
        expect(section).toHaveTextContent(need.need)
        const names = need.pick.map((id) => tools[id].name)
        expect(section).toHaveTextContent(names.join(need.either ? ' or ' : ' and '))
        for (const id of need.pick) expect(section).toHaveTextContent(tools[id].cost)
      }
    }
  })

  it('marks a pick that isn’t settled as a suggestion, without the star', () => {
    render(<TechStack />)
    const needs = techTypes.flatMap((type) => type.needs)
    const proposed = needs.filter((need) => need.proposed)
    expect(screen.queryAllByText('Our suggestion, not final yet')).toHaveLength(proposed.length)
    const onlyPlace = needs.filter((need) => need.onlyPlace)
    expect(screen.queryAllByText('Where to do it')).toHaveLength(onlyPlace.length)
    expect(screen.getAllByText(/^★?\s*Our pick$/)).toHaveLength(
      needs.length - proposed.length - onlyPlace.length
    )
  })

  it('never calls the same need both a suggestion and the only place to go', () => {
    for (const need of techTypes.flatMap((type) => type.needs)) {
      expect(Boolean(need.proposed && need.onlyPlace)).toBe(false)
    }
  })

  it('starts with the AI agent', () => {
    expect(techTypes[0].id).toBe('ai')
  })

  it('opens with a box that shows each pick, its cost and the total', () => {
    const { container } = render(<TechStack />)
    expect(container.querySelector('section')).toHaveAccessibleName('Our picks at a glance')
    const rows = within(
      screen.getByRole('table', { name: 'Our pick for each job, and its yearly cost' })
    ).getAllByRole('row')
    techTypes.forEach((type, i) => {
      const heading = rows.filter((row) => row.querySelector('th[scope="rowgroup"]'))[i]
      const picks = rows[rows.indexOf(heading) + 1]
      expect(within(heading).getByRole('link', { name: type.short })).toHaveAttribute(
        'href',
        `#${type.id}`
      )
      expect(heading).toHaveTextContent(`${shown(type.yearly.before)}${shown(type.yearly.after)}`)
      for (const id of type.top.flat()) {
        expect(
          within(picks).getAllByRole('link', { name: new RegExp(`^${tools[id].name}`) })
        ).toHaveLength(1)
      }
    })
    expect(rows[rows.length - 1]).toHaveTextContent(
      `Total for a year${shown(yearlyTotal.before)}${shown(yearlyTotal.after)}`
    )
  })

  it('never shows a tool that needs IRS approval as free before it', () => {
    for (const id of ['donations', 'grants', 'trust']) {
      expect(techTypes.find((type) => type.id === id)?.yearly.before).toBe('N/A')
    }
  })

  it('names the exact license behind every price that differs', () => {
    render(<TechStack />)
    const table = screen.getByRole('table', { name: 'Our pick for each job, and its yearly cost' })
    for (const { title, yearly } of techTypes) {
      const differs = typeof yearly.before === 'number' && yearly.before !== yearly.after
      if (differs && !yearly.license && !yearly.parts) throw new Error(`No license for ${title}`)
      if (yearly.license) expect(table).toHaveTextContent(yearly.license)
      for (const { license, month, year } of yearly.parts ?? []) {
        const lines = [month, year].flatMap((line) =>
          line ? [`${line.unit}${shown(line.before)}${shown(line.after)}`] : []
        )
        expect(table).toHaveTextContent(`${license}${lines.join('')}`)
      }
      if (yearly.parts) {
        expect(yearly.before).toBe(yearly.parts.reduce((sum, { year }) => sum + year.before, 0))
        expect(yearly.after).toBe(yearly.parts.reduce((sum, { year }) => sum + year.after, 0))
      }
    }
  })

  it('keeps one-time fees and rarer costs in tables of their own', () => {
    render(<TechStack />)
    const yearly = screen.getByRole('table', { name: 'Our pick for each job, and its yearly cost' })
    for (const [name, costs] of [
      ['One-time fees', onceFees],
      ['Rarer charity requirements', rareCosts],
    ] as const) {
      const table = screen.getByRole('table', { name })
      for (const { what, price } of costs) {
        const row = within(table).getByRole('rowheader', { name: what }).closest('tr')
        expect(row).toHaveTextContent(`${what}${price}`)
        expect(yearly).not.toHaveTextContent(price)
      }
    }
  })

  it('leads with our picks and keeps every backup folded away', () => {
    const { container } = render(<TechStack />)
    const withBackups = techTypes.flatMap((type) => type.needs).filter((need) => need.backups)
    const folded = [...container.querySelectorAll('details')].filter((details) =>
      details.textContent?.startsWith('Backups')
    )
    expect(folded).toHaveLength(withBackups.length)
    for (const details of folded) {
      expect(details).not.toHaveAttribute('open')
      expect(details.querySelector('summary')).toHaveTextContent('Backups: talk with us first')

      expect(details.querySelector('a[href^="/contact-us"]')).not.toBeNull()
    }
    expect(container).not.toHaveTextContent(/when to use something else/i)
  })

  it('says how the AI agent helps with every other type', () => {
    render(<TechStack />)
    const agents = screen.getByRole('region', { name: 'AI agents' })
    for (const type of techTypes.filter(({ id }) => id !== 'ai')) {
      expect(type.aiHelps).toBeTruthy()
      expect(agents).toHaveTextContent(type.aiHelps!)
    }
  })

  it('sends people to an AI assistant for every change to their website', () => {
    const { container } = render(<TechStack />)
    const asks = techTypes.flatMap((type) => type.needs).filter((need) => need.askAi)
    expect(asks.length).toBeGreaterThan(0)
    for (const need of asks) expect(container).toHaveTextContent(need.askAi!)
  })

  it('says where each request runs, and how to use it', () => {
    const { container } = render(<TechStack />)
    const needs = techTypes.flatMap((type) => type.needs)
    const browser = needs.filter((need) => need.askBrowser)
    expect(browser.length).toBeGreaterThan(0)
    for (const need of browser) {
      expect(container).toHaveTextContent(need.askBrowser!)
      expect(need.askBrowser).toMatch(/^Use the browser on my computer/)
      // It looks, or it stops and shows the person before anything goes out.
      expect(need.askBrowser).toMatch(/Only look\.|Show me|Stop (before|at)|stop before/)
    }
    expect(screen.getAllByText('Ask your AI agent, in the browser on your computer:')).toHaveLength(
      browser.length
    )
    expect(screen.getAllByRole('link', { name: 'How to use these requests' })).toHaveLength(
      needs.filter((need) => need.askAi || need.askBrowser).length
    )
  })

  it('has no axe violations', async () => {
    const { container } = render(<TechStack />)
    expect(await axe(container)).toHaveNoViolations()
  }, 30000)
})

describe('Tech stack data', () => {
  it('uses every tool somewhere, so none is listed without a reason', () => {
    for (const tool of toolIndex) expect(tool.types.length).toBeGreaterThan(0)
  })

  it('never offers the pick as its own alternative', () => {
    for (const need of techTypes.flatMap((type) => type.needs)) {
      for (const backup of need.backups ?? []) expect(need.pick).not.toContain(backup.tool)
    }
  })

  it('names only picks in the box, never a backup', () => {
    for (const type of techTypes) {
      const picks = type.needs.flatMap((need) => need.pick)
      for (const id of type.top.flat()) expect(picks).toContain(id)
    }
  })

  it('covers every type without counting on the AI agent', () => {
    for (const type of techTypes) {
      const covered = suites.some((suite) =>
        suite.covers.some((item) => item.type === type.id && !item.helps)
      )
      expect(covered || specialists(type).length > 0).toBe(true)
    }
  })

  it('shows a suite under every type where one of its tools is a pick', () => {
    for (const suite of suites) {
      const shown = suite.covers.map((item) => item.type)
      for (const type of techTypes) {
        const picked = type.needs.some((need) => need.pick.some((id) => suite.tools.includes(id)))
        if (picked) expect(shown).toContain(type.id)
      }
    }
  })

  it('never makes Google a backup to Microsoft, or Microsoft a backup to Google', () => {
    const google = suites.find(({ name }) => name.startsWith('Google'))!.tools
    const microsoft = suites.find(({ name }) => name.startsWith('Microsoft'))!.tools
    for (const need of techTypes.flatMap((type) => type.needs)) {
      const backups = (need.backups ?? []).map(({ tool }) => tool)
      for (const id of [...google, ...microsoft]) expect(backups).not.toContain(id)
    }
  })

  it('dates every dollar price', () => {
    for (const tool of Object.values(tools)) {
      if (/\$\d/.test(tool.cost) && tool.name !== 'Google for Nonprofits') {
        expect(tool.checked).toMatch(/^[A-Z][a-z]+ 20\d\d$/)
      }
    }
  })

  it('links only to pages that exist on this site, or to FFC Admin', () => {
    for (const guide of Object.values(tools).flatMap((tool) => tool.guides)) {
      const help = /^\/(501c3|pre501c3)\/help\/([a-z0-9-]+)\/$/.exec(guide.href)
      if (help) {
        expect(helpTopicApplies(help[2], help[1] as '501c3' | 'pre501c3')).toBe(true)
      } else if (guide.href.startsWith('/')) {
        expect(existsSync(join(root, 'src', 'app', guide.href, 'page.tsx'))).toBe(true)
      } else {
        expect(guide.href).toMatch(/^https:\/\/ffcadmin\.org\/[a-z0-9/-]+\/$/)
      }
    }
  })

  it('has a short address for every type in public/.htaccess', () => {
    const htaccess = readFileSync(join(root, 'public', '.htaccess'), 'utf8')
    const ids = /\^tech-\?stack\/\(([^)]+)\)/.exec(htaccess)?.[1].split('|')
    expect(ids).toEqual(techTypes.map((type) => type.id))
  })
})
