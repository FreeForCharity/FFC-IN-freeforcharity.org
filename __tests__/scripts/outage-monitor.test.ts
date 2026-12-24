import { spawnSync } from 'node:child_process'
import { join } from 'node:path'

/**
 * scripts/outage-monitor.mjs is ESM, so its cases live in outage-monitor.cases.mjs and run
 * under Node's own test runner. They include a local FTP server that accepts the login and
 * then never answers on its data port, which is exactly how the December 2026 outage looked.
 */
it('outage monitor cases pass', () => {
  const cases = join(__dirname, 'outage-monitor.cases.mjs')
  // NODE_OPTIONS and NODE_TEST_CONTEXT from the parent would change how the child reports.
  const env = { ...process.env, NODE_OPTIONS: '', NODE_TEST_CONTEXT: undefined }
  const result = spawnSync(process.execPath, ['--test', cases], { encoding: 'utf8', env })
  expect(`${result.stdout}${result.stderr}`).toMatch(/pass [1-9]\d*/)
  if (result.status !== 0) throw new Error(result.stdout + result.stderr)
}, 60000)
