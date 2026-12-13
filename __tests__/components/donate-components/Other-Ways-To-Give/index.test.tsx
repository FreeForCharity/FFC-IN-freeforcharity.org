import React from 'react'
import { render, screen } from '@testing-library/react'
import '@testing-library/jest-dom'
import OtherWaysToGive from '@/components/donate-components/Other-Ways-To-Give'
import DonationCampaigns from '@/components/donate-components/Donation-Campaigns/index'

describe('Donate page groups', () => {
  it('links Other Ways to Give and Matching Gifts', () => {
    render(<OtherWaysToGive />)
    expect(screen.getByRole('link', { name: /other ways to give/i })).toHaveAttribute(
      'href',
      '/other-ways-to-give'
    )
    expect(screen.getByRole('link', { name: /matching gifts/i })).toHaveAttribute(
      'href',
      '/matching-gifts'
    )
  })

  it('puts membership campaigns under Give Monthly', () => {
    const { container } = render(<DonationCampaigns />)
    expect(screen.getByRole('heading', { name: 'Give Monthly' })).toBeInTheDocument()
    expect(container.querySelector('#give-monthly')?.textContent).toMatch(/Membership/)
  })
})
