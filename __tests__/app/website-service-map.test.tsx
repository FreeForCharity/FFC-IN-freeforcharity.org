import React from 'react'
import { render, screen, within } from '@testing-library/react'
import { axe } from '../utils/axe'
import WebsiteServiceMap from '@/app/website-service-map/page'
import { featureMaps, givingComparison } from '@/data/website-service-map'

describe('Website service map page', () => {
  it('shows every feature with its recommendation and its choices', () => {
    render(<WebsiteServiceMap />)
    for (const item of featureMaps) {
      const section = screen.getByRole('region', { name: item.feature })
      expect(section).toHaveTextContent(`We recommend: ${item.pick}.`)
      for (const option of item.options) {
        expect(within(section).getByText(option.name)).toBeInTheDocument()
      }
    }
  })

  it('compares the giving services side by side', () => {
    render(<WebsiteServiceMap />)
    for (const service of givingComparison) {
      expect(screen.getByRole('heading', { level: 3, name: service.name })).toBeInTheDocument()
    }
  })

  it('gives every feature its own link target and at least one free choice', () => {
    expect(new Set(featureMaps.map((item) => item.id)).size).toBe(featureMaps.length)
    for (const item of featureMaps) {
      expect(item.options.some((option) => option.tier === 'Free')).toBe(true)
    }
  })

  it('has no axe violations', async () => {
    const { container } = render(<WebsiteServiceMap />)
    expect(await axe(container)).toHaveNoViolations()
  }, 30000)
})
