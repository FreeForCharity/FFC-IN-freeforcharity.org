// Cases for scripts/outage-monitor.mjs, run by outage-monitor.test.ts with `node --test`
// so the ESM script stays out of the jest transform (same reason as funnel-report).
import assert from 'node:assert/strict'
import net from 'node:net'
import { test } from 'node:test'
import {
  COPY_LABEL,
  LABEL,
  MARKER,
  WEEKLY_COPY,
  evaluate,
  evaluateCopy,
  newestArchives,
  probeUploadPath,
  readJobHistory,
  readPendingDeploy,
  readSyncHistory,
  run,
  syncIssue,
} from '../../scripts/outage-monitor.mjs'

const at = (iso) => Date.parse(iso)
const PASSWORD = 'not-a-real-"password"\\1'

// --- A tiny FTP server that can fail the way the real host did -----------------------
// `ports: 'blocked'` accepts the login, then never delivers a listing.
async function fakeFtp({ ports = 'open', login = 'ok', files = [] } = {}) {
  const sockets = new Set()
  const seen = { password: null }
  const track = (s) => {
    sockets.add(s)
    s.on('error', () => {})
  }
  const server = net.createServer((socket) => {
    track(socket)
    let data = null
    let dataServer = null
    socket.write('220 ready\r\n')
    socket.on('data', (chunk) => {
      for (const line of chunk.toString().split('\r\n').filter(Boolean)) {
        const [cmd, ...rest] = line.split(' ')
        const arg = rest.join(' ')
        if (cmd === 'USER') socket.write('331 password please\r\n')
        else if (cmd === 'PASS') {
          seen.password = arg
          socket.write(login === 'ok' ? '230 welcome\r\n' : '530 no\r\n')
        } else if (cmd === 'PWD') socket.write('257 "/"\r\n')
        else if (cmd === 'CWD' || cmd === 'TYPE') socket.write('250 ok\r\n')
        else if (cmd === 'EPSV') {
          dataServer = net.createServer((s) => {
            track(s)
            data = s
          })
          dataServer.listen(0, '127.0.0.1', () => {
            const { port } = dataServer.address()
            servers.push(dataServer)
            socket.write(`229 passive (|||${port}|)\r\n`)
          })
        } else if (cmd === 'NLST') {
          // Blocked ports: the listing is never delivered, so the client times out.
          if (ports === 'blocked') continue
          const send = () => {
            if (!data) return setTimeout(send, 5)
            socket.write('150 here it comes\r\n')
            data.end(files.map((f) => `${f}\r\n`).join(''))
            socket.write('226 done\r\n')
          }
          send()
        } else if (cmd === 'QUIT') socket.end('221 bye\r\n')
        else socket.write('200 ok\r\n')
      }
    })
  })
  const servers = [server]
  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve))
  return {
    seen,
    target: {
      host: '127.0.0.1',
      port: server.address().port,
      user: 'someone',
      password: PASSWORD,
      insecureLoopback: true,
      attempts: 2,
      waitMs: 1,
      maxTime: 1,
    },
    close: () => {
      sockets.forEach((s) => s.destroy())
      servers.forEach((s) => s.close())
    },
  }
}

// --- An in-memory GitHub --------------------------------------------------------------
function fakeGithub({ issues = [], syncRuns = [], deployRuns = [] } = {}) {
  const calls = []
  return {
    issues,
    calls,
    comments: () => calls.filter((c) => c.name === 'createComment').map((c) => c.body),
    rest: {
      actions: {
        listWorkflowRuns: async ({ workflow_id }) => ({
          data: { workflow_runs: workflow_id.startsWith('deploy') ? deployRuns : syncRuns },
        }),
      },
      issues: {
        listForRepo: async ({ labels }) => ({
          data: issues.filter((i) => i.state === 'open' && i.labels.includes(labels)),
        }),
        createLabel: async () => {
          throw Object.assign(new Error('exists'), { status: 422 })
        },
        create: async (args) => {
          calls.push({ name: 'create', ...args })
          const issue = { number: 700 + issues.length, state: 'open', ...args }
          issues.push(issue)
          return { data: issue }
        },
        createComment: async (args) => calls.push({ name: 'createComment', ...args }),
        update: async ({ issue_number, ...rest }) => {
          calls.push({ name: 'update', issue_number, ...rest })
          for (const key of ['body', 'state']) {
            if (rest[key]) issues.find((i) => i.number === issue_number)[key] = rest[key]
          }
        },
      },
    },
  }
}

const syncRun = (iso, conclusion, display_title = 'cPanel Softaculous backups -> OneDrive') => ({
  status: 'completed',
  conclusion,
  display_title,
  created_at: iso,
  updated_at: iso,
})
const deployRun = (iso, conclusion, head_sha = '15f4880a0000') => ({
  status: 'completed',
  conclusion,
  head_sha,
  created_at: iso,
  html_url: 'https://github.com/o/r/actions/runs/2',
})
const archives = (whmcs, wp) => [
  `whmcs.144_96417.${whmcs}_00-50-01.tar.gz`,
  `wp.26_81762.${wp}_12-30-01.tar.gz`,
]
const up = (whmcs, wp) => ({ ok: true, files: archives(whmcs, wp) })
const blocked = { ok: false, stage: 'transfer', reason: 'sign-in works, but listings time out' }

const step = (github, now, probe, runs, deploys = [], extra = {}) =>
  syncIssue({
    github,
    owner: 'o',
    repo: 'r',
    now: at(now),
    runUrl: 'https://github.com/o/r/actions/runs/1',
    assignee: 'someone',
    dryRun: false,
    verdict: evaluate({
      now: at(now),
      probe,
      sync: readSyncHistory(runs),
      pendingDeploy: readPendingDeploy(deploys),
    }),
    ...extra,
  })

// --- Probe ---------------------------------------------------------------------------
test('a working server: the listing comes back and the password survives quoting', async () => {
  const ftp = await fakeFtp({ files: archives('2026-12-17', '2026-12-11') })
  const probe = await probeUploadPath(ftp.target)
  ftp.close()
  assert.deepEqual(probe, { ok: true, files: archives('2026-12-17', '2026-12-11') })
  assert.equal(ftp.seen.password, PASSWORD)
})

test('the December 2026 outage: login works, listings time out', async () => {
  const ftp = await fakeFtp({ ports: 'blocked' })
  const lines = []
  const probe = await probeUploadPath({ ...ftp.target, log: (l) => lines.push(l) })
  ftp.close()
  assert.equal(probe.ok, false)
  assert.equal(probe.stage, 'transfer')
  assert.match(probe.reason, /sign-in works, but file listings time out/)
  assert.equal(lines.length, 2, 'it tries again before deciding')
  assert.doesNotMatch(lines.join(), /127\.0\.0\.1|someone|not-a-real/, 'nothing private is logged')
})

test('a refused login is reported as a login problem', async () => {
  const ftp = await fakeFtp({ login: 'refused' })
  const probe = await probeUploadPath(ftp.target)
  ftp.close()
  assert.equal(probe.stage, 'login')
  assert.match(probe.reason, /refused the login/)
})

test('TLS is required everywhere except the loopback test server', async () => {
  const configs = []
  const curl = async (config) => {
    configs.push(config)
    return { code: 0, stdout: '' }
  }
  const target = { port: 21, user: 'u', password: 'p', insecureLoopback: true, curl }
  await probeUploadPath({ ...target, host: 'example.org' })
  assert.match(configs[0], /^ssl-reqd$/m)
})

test('one failed attempt followed by a good one is not an outage', async () => {
  const codes = [28, 0, 0]
  const curl = async () => ({ code: codes.shift(), stdout: 'a\n' })
  const probe = await probeUploadPath({
    host: 'h',
    port: 21,
    user: 'u',
    password: 'p',
    waitMs: 1,
    curl,
  })
  assert.equal(probe.ok, true)
})

// --- Reading archives and history ------------------------------------------------------
test('archive dates come from the names, and other files are ignored', () => {
  const newest = newestArchives([
    ...archives('2026-12-16', '2026-12-11'),
    ...archives('2026-12-17', '2026-12-04'),
    'notes.txt',
    'whmcs.partial',
  ])
  assert.equal(new Date(newest.whmcs).toISOString(), '2026-12-17T00:50:01.000Z')
  assert.equal(new Date(newest.wp).toISOString(), '2026-12-11T12:30:01.000Z')
})

test('a dry run of the sync does not count as a backup', () => {
  const history = readSyncHistory([
    syncRun('2026-12-22T17:26:00Z', 'success', 'cPanel Softaculous backups -> OneDrive (dry run)'),
    syncRun('2026-12-18T06:16:00Z', 'failure'),
    syncRun('2026-12-17T06:16:00Z', 'success'),
  ])
  assert.equal(history.lastSuccess, at('2026-12-17T06:16:00Z'))
})

test('skipped and cancelled deploys do not hide a failed one', () => {
  const pending = readPendingDeploy([
    deployRun('2026-12-19T12:00:00Z', 'skipped', 'cccccccccccc'),
    deployRun('2026-12-19T11:29:00Z', 'failure'),
    deployRun('2026-12-06T04:03:00Z', 'success', '509e854f0000'),
  ])
  assert.equal(pending.sha, '15f4880a')
  assert.equal(readPendingDeploy([deployRun('2026-12-22T17:25:00Z', 'success')]), null)
})

test('the normal low point, just before the next nightly backup, is healthy', () => {
  const now = at('2026-12-18T05:50:00Z')
  const { problems } = evaluate({
    now,
    probe: up('2026-12-17', '2026-12-11'),
    sync: { lastSuccess: at('2026-12-17T06:16:00Z') },
    pendingDeploy: null,
  })
  assert.deepEqual(problems, [])
})

test('a green sync does not hide Softaculous having stopped', () => {
  const { problems } = evaluate({
    now: at('2026-12-20T08:00:00Z'),
    probe: up('2026-12-17', '2026-12-18'),
    sync: { lastSuccess: at('2026-12-20T06:16:00Z') },
    pendingDeploy: null,
  })
  assert.deepEqual(
    problems.map((p) => p.key),
    ['archive-whmcs']
  )
})

// --- The issue, replayed over the real outage ------------------------------------------
test('replay of December 17 to 22: one issue, opened on day one, closed at the end', async () => {
  const github = fakeGithub()
  const runs = [syncRun('2026-12-17T06:16:00Z', 'success')]
  const deploys = [deployRun('2026-12-06T04:03:00Z', 'success', '509e854f0000')]

  assert.equal(
    (await step(github, '2026-12-17T08:23:00Z', up('2026-12-17', '2026-12-11'), runs, deploys))
      .action,
    'none'
  )

  // First failed backup. The monitor runs right after it.
  runs.push(syncRun('2026-12-18T06:18:00Z', 'failure'))
  const opened = await step(github, '2026-12-18T06:22:00Z', blocked, runs, deploys)
  assert.equal(opened.action, 'opened')
  assert.match(opened.title, /Hosting outage: uploads are failing \(found 2026-12-18\)/)
  const created = github.calls.find((c) => c.name === 'create')
  assert.deepEqual(created.assignees, ['someone'], 'an unassigned bot issue emails nobody')
  assert.deepEqual(created.labels, [LABEL, 'incident'])

  // Later the same day: the missed copy is noticed too, once, with the date it is lost.
  await step(github, '2026-12-18T14:23:00Z', blocked, runs, deploys)
  assert.match(github.comments().at(-1), /first missed one is lost around \*\*2026-12-25\*\*/)
  assert.equal(
    (await step(github, '2026-12-18T20:23:00Z', blocked, runs, deploys)).action,
    'unchanged'
  )

  // A deploy fails: it joins the same issue.
  deploys.push(deployRun('2026-12-19T11:29:00Z', 'failure'))
  await step(github, '2026-12-19T11:40:00Z', blocked, runs, deploys)
  assert.match(github.comments().at(-1), /`15f4880a` is merged but may not be live/)

  // Nothing new for a day: one reminder.
  assert.equal(
    (await step(github, '2026-12-20T08:23:00Z', blocked, runs, deploys)).action,
    'unchanged'
  )
  await step(github, '2026-12-20T14:23:00Z', blocked, runs, deploys)
  assert.match(github.comments().at(-1), /^Still failing on 2026-12-20/)

  // The ports open, but the backups and the deploy have not caught up, so it stays open.
  const healthy = up('2026-12-22', '2026-12-18')
  assert.equal(
    (await step(github, '2026-12-22T15:10:00Z', healthy, runs, deploys)).action,
    'commented'
  )
  runs.push(syncRun('2026-12-22T17:40:00Z', 'success'))
  await step(github, '2026-12-22T17:41:00Z', healthy, runs, deploys)
  assert.match(github.comments().at(-1), /One thing is left/)

  deploys.push(deployRun('2026-12-22T17:45:00Z', 'success'))
  const closed = await step(github, '2026-12-22T17:46:00Z', healthy, runs, deploys)
  assert.equal(closed.action, 'closed')
  assert.equal(github.issues.length, 1, 'one outage, one issue')
  assert.equal(github.issues[0].state, 'closed')
  assert.equal((await step(github, '2026-12-22T20:23:00Z', healthy, runs, deploys)).action, 'none')
})

test('a pull request that quotes the marker is never touched', async () => {
  const github = fakeGithub({
    issues: [{ number: 9, state: 'open', labels: [LABEL], body: MARKER, pull_request: {} }],
  })
  const runs = [syncRun('2026-12-17T06:16:00Z', 'success')]
  await step(github, '2026-12-17T08:23:00Z', up('2026-12-17', '2026-12-11'), runs)
  assert.deepEqual(github.calls, [])
})

const copyRun = (iso, conclusion, title = 'Weekly copy of sites and domains -> OneDrive') => ({
  ...syncRun(iso, conclusion, title),
  html_url: 'https://github.com/o/r/actions/runs/3',
})

test('the weekly copy has an issue of its own, from the first failure to recovery', async () => {
  const github = fakeGithub()
  const copies = [copyRun('2027-01-03T08:40:00Z', 'success')]
  const tests = [copyRun('2027-01-02T13:41:00Z', 'success', 'Restore test')]
  const look = (iso) =>
    syncIssue({
      github,
      owner: 'o',
      repo: 'r',
      now: at(iso),
      runUrl: 'u',
      assignee: 'someone',
      dryRun: false,
      kind: WEEKLY_COPY,
      verdict: evaluateCopy({
        now: at(iso),
        copy: readJobHistory(copies),
        restore: readJobHistory(tests),
      }),
    })
  assert.equal((await look('2027-01-10T08:23:00Z')).action, 'none')

  // The next Sunday's run fails. A check that copies nothing must not hide that.
  copies.push(copyRun('2027-01-10T08:30:00Z', 'failure'))
  copies.push(
    copyRun(
      '2027-01-10T09:00:00Z',
      'success',
      'Weekly copy of sites and domains -> OneDrive (check only)'
    )
  )
  const opened = await look('2027-01-10T09:05:00Z')
  assert.equal(opened.action, 'opened')
  assert.match(opened.title, /Backup: the weekly copy of sites and domains failed/)
  const created = github.calls.find((c) => c.name === 'create')
  assert.deepEqual(created.labels, [COPY_LABEL, 'incident'])
  assert.deepEqual(created.assignees, ['someone'])

  copies.push(copyRun('2027-01-10T11:00:00Z', 'success'))
  assert.equal((await look('2027-01-10T11:05:00Z')).action, 'closed')

  // A Sunday with no run at all.
  assert.match((await look('2027-01-19T08:23:00Z')).title, /was missed/)
})

test('a failed or overdue restore test is a problem', () => {
  const copy = { lastSuccess: at('2027-01-03T08:40:00Z'), failedRun: null }
  const keys = (restore, now = '2027-01-04T00:00:00Z') =>
    evaluateCopy({ now: at(now), copy, restore }).problems.map((p) => p.key)
  const good = at('2027-01-02T13:41:00Z')
  assert.deepEqual(keys({ lastSuccess: good, failedRun: null }), [])
  assert.deepEqual(keys({ lastSuccess: good, failedRun: 'u' }), ['restore-failed'])
  assert.deepEqual(keys({ lastSuccess: at('2026-09-01T00:00:00Z'), failedRun: null }), [
    'restore-missed',
  ])
})

test('a dry run writes nothing', async () => {
  const github = fakeGithub()
  const runs = [syncRun('2026-12-17T06:16:00Z', 'success')]
  const result = await step(github, '2026-12-18T06:22:00Z', blocked, runs, [], { dryRun: true })
  assert.equal(result.action, 'would-open')
  assert.deepEqual(github.calls, [])
})

test('without credentials the run fails and an open issue is left alone', async () => {
  const github = fakeGithub({
    issues: [{ number: 5, state: 'open', labels: [LABEL], body: MARKER }],
    syncRuns: [syncRun(new Date().toISOString(), 'success')],
  })
  const failures = []
  const summary = { addRaw: () => summary, write: async () => {} }
  const core = { info() {}, warning() {}, setFailed: (m) => failures.push(m), summary }
  const context = { repo: { owner: 'o', repo: 'r' }, serverUrl: 'https://github.com', runId: 1 }
  await run({ github, context, core, env: {} })
  assert.equal(failures.length, 1)
  assert.deepEqual(github.calls, [])
})
