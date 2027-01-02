import { spawnSync } from 'node:child_process'
import { join } from 'node:path'

/** scripts/weekly_copy is Python (stdlib only), so its cases run under Python's own test runner. */
it('weekly copy cases pass', () => {
  const cases = join(__dirname, 'weekly_copy_cases.py')
  const result = spawnSync('python3', [cases], { encoding: 'utf8' })
  if (result.status !== 0) throw new Error(result.stdout + result.stderr)
  expect(result.stderr).toMatch(/Ran [1-9]\d* tests/)
}, 60000)
