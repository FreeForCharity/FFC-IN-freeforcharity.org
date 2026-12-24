#!/usr/bin/env node
/**
 * Render the social share cards in src/data/share-cards.json to
 * public/Images/share/<file>.png (1200x630). Re-run after editing the JSON:
 *
 *   node scripts/render-share-cards.mjs
 *
 * Set CHROME_PATH to use a system Chromium, as in render-og-image.mjs.
 */

import { chromium } from '@playwright/test'
import { mkdirSync, readFileSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..')
const outDir = path.join(root, 'public', 'Images', 'share')
const { cards } = JSON.parse(readFileSync(path.join(root, 'src/data/share-cards.json'), 'utf8'))

const dataUri = (file, type) =>
  `data:${type};base64,${readFileSync(path.join(root, file)).toString('base64')}`
const faustina = dataUri('src/fonts/faustina/faustina-latin-wght-normal.woff2', 'font/woff2')
const lato = dataUri('src/fonts/lato/lato-latin-400-normal.woff2', 'font/woff2')
const latoBold = dataUri('src/fonts/lato/lato-latin-700-normal.woff2', 'font/woff2')
const logo = dataUri('public/web-app-manifest-512x512.png', 'image/png')

const escape = (text) => text.replace(/&/g, '&amp;').replace(/</g, '&lt;')

const html = (card) => `<!doctype html><style>
@font-face{font-family:Faustina;src:url(${faustina});font-weight:300 800}
@font-face{font-family:Lato;src:url(${lato});font-weight:400}
@font-face{font-family:Lato;src:url(${latoBold});font-weight:700}
*{box-sizing:border-box;margin:0}
body{width:1200px;height:630px;display:flex;flex-direction:column;font-family:Lato;background:#1D4F68;color:#fff}
main{flex:1;display:flex;flex-direction:column;justify-content:center;padding:0 72px}
.eyebrow{font-size:34px;font-weight:700;color:#FFD2A1}
h1{font:600 84px/92px Faustina;margin:14px 0 22px;text-wrap:balance}
.line{font-size:38px;line-height:48px}
footer{height:136px;background:#fff;color:#1D4F68;display:flex;align-items:center;gap:22px;padding:0 72px;font-size:36px;font-weight:700}
footer img{width:96px;height:96px}
footer span:last-child{margin-left:auto;color:#A85400}
</style><main><p class="eyebrow">${escape(card.eyebrow)}</p><h1>${escape(card.title)}</h1>
<p class="line">${escape(card.line)}</p></main>
<footer><img src="${logo}" alt=""><span>Free For Charity</span><span>freeforcharity.org</span></footer>`

mkdirSync(outDir, { recursive: true })
const browser = await chromium.launch(
  process.env.CHROME_PATH ? { executablePath: process.env.CHROME_PATH } : {}
)
try {
  const page = await browser.newPage({ viewport: { width: 1200, height: 630 } })
  for (const card of cards) {
    await page.setContent(html(card))
    await page.evaluate(() => document.fonts.ready)
    await page.screenshot({ path: path.join(outDir, `${card.file}.png`) })
  }
} finally {
  await browser.close()
}
console.log(`Rendered ${cards.length} share cards`)
