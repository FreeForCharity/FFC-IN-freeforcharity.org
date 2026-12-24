import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { pageMetadata } from '@/lib/page-metadata'
import { shareCardImage, shareCards } from '@/lib/share-cards'

const publicDir = join(__dirname, '..', '..', 'public')

describe('social share cards', () => {
  it.each(shareCards.map((card) => [card.file]))('%s.png is a 1200x630 PNG', (file) => {
    const png = readFileSync(join(publicDir, 'Images', 'share', `${file}.png`))
    expect(png.toString('latin1', 1, 4)).toBe('PNG')
    expect([png.readUInt32BE(16), png.readUInt32BE(20)]).toEqual([1200, 630])
  })

  it('gives a promoted page its own card and other pages the default', () => {
    const meta = (canonical: string) =>
      pageMetadata({ title: 'T', description: 'D', canonical }).openGraph?.images
    expect(meta('/donate/')).toEqual([shareCardImage('/donate/')])
    expect(shareCardImage('/donate/').url).toContain('/Images/share/donate.png')
    expect(shareCardImage('/about-us/').url).toContain('/Images/share/default.png')
  })
})
