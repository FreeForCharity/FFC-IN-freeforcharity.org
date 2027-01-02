import { existsSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import React from 'react'
import { render, screen, within } from '@testing-library/react'
import { axe } from '../utils/axe'
import TechStack from '@/app/techstack/page'
import { helpTopicApplies } from '@/data/application-help'
import { techTypes, toolIndex, tools } from '@/data/tech-stack'

const root = join(__dirname, '..', '..')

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

  it('links every type from the top of the page', () => {
    render(<TechStack />)
    const nav = screen.getByRole('navigation', { name: 'Types of tools' })
    for (const type of techTypes) {
      expect(within(nav).getByRole('link', { name: type.title })).toHaveAttribute(
        'href',
        `#${type.id}`
      )
    }
  })

  it('says plainly when a pick has no guide yet', () => {
    render(<TechStack />)
    const forms = screen.getByRole('region', { name: 'Contact, forms, signing and chat' })
    expect(within(forms).getAllByText(/we don’t have a guide yet/i).length).toBeGreaterThan(0)
  })

  it('sends people to an AI assistant for every change to their website', () => {
    const { container } = render(<TechStack />)
    const asks = techTypes.flatMap((type) => type.needs).filter((need) => need.askAi)
    expect(asks.length).toBeGreaterThan(0)
    for (const need of asks) expect(container).toHaveTextContent(need.askAi!)
    expect(screen.getAllByRole('link', { name: 'Choose an AI assistant' })).toHaveLength(
      asks.length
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
      for (const other of need.others ?? []) expect(need.pick).not.toContain(other.tool)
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
