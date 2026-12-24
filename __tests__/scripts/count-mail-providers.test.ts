import { spawnSync } from 'node:child_process'
import { join } from 'node:path'
import counts from '@/data/email-providers.json'

/** The script is ESM, so its cases run under Node's own test runner (as for outage-monitor). */
it('count-mail-providers cases pass', () => {
  const cases = join(__dirname, 'count-mail-providers.cases.mjs')
  const env = { ...process.env, NODE_OPTIONS: '', NODE_TEST_CONTEXT: undefined }
  const result = spawnSync(process.execPath, ['--test', cases], { encoding: 'utf8', env })
  expect(`${result.stdout}${result.stderr}`).toMatch(/pass [1-9]\d*/)
  if (result.status !== 0) throw new Error(result.stdout + result.stderr)
})

it('published email totals add up', () => {
  const { microsoft, google, other, none, lookupFailed } = counts
  expect(counts.withEmail).toBe(microsoft + google + other)
  expect(counts.domainsChecked).toBe(counts.withEmail + none + lookupFailed)
})
