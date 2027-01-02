// Upload and backup outage monitor for the InterServer cPanel host.
//
// Run by .github/workflows/cpanel-backup-freshness.yml. It answers one question:
// "can this repo still publish to, and back up from, the hosting server?" and keeps
// at most ONE open GitHub issue about the answer.
//
// Why it exists: on 2026-12-18 the host stopped answering on its passive FTP ports.
// Logins still worked, so credential checks passed, while every upload, listing and
// download timed out. Five daily backups and a production deploy failed before anyone
// noticed, because the only signal was "Run failed" email. So this monitor:
//   1. lists the backup folder over FTPS, which needs a passive data connection. A
//      login alone does not prove uploads work.
//   2. checks that Softaculous is still making archives, from the names in that listing.
//   3. checks that the off-server copy (the OneDrive sync) really succeeded recently.
// When something is wrong it opens an issue ASSIGNED to a person, because an issue
// opened by the Actions bot with no assignee and no mention emails nobody.
//
// It also watches the weekly copy of FFC's sites and domains (weekly-copy.yml) and its restore
// test, in a second issue of their own, because those have nothing to do with the host.
//
// This repo is public. Never log or publish the host, the account, curl's own error
// text or an IP address: only the fixed sentences below.

import { spawn } from 'node:child_process'

export const LABEL = 'hosting-outage'
export const MARKER = '<!-- hosting-outage-monitor -->'
export const SYNC_WORKFLOW = 'cpanel-softaculous-backup-sync.yml'
export const DEPLOY_WORKFLOW = 'deploy-cpanel.yml'
export const COPY_WORKFLOW = 'weekly-copy.yml'
export const RESTORE_WORKFLOW = 'weekly-copy-restore-test.yml'
export const COPY_LABEL = 'weekly-copy'
export const COPY_MARKER = '<!-- weekly-copy-monitor -->'

const HOUR = 3600 * 1000
const DAY = 24 * HOUR
// The sync runs daily, so 30 hours means one run was missed or failed.
export const MAX_SYNC_AGE_HOURS = 30
// The copy runs every Sunday and its restore test every three months, each with a little slack.
export const MAX_COPY_AGE_DAYS = 8
export const MAX_RESTORE_AGE_DAYS = 100
// Softaculous stamps names in the server's own time (US Eastern) and this reads them as
// UTC, so an archive looks about 5 hours older than it is. The limits allow for that.
export const ARCHIVE_LIMIT_HOURS = { whmcs: 32, wp: 192 }
// docs/BACKUPS.md: the server deletes its own WHMCS archives after about a week.
const SERVER_KEEPS_DAYS = 7
const REMINDER_HOURS = 24

const APP_NAMES = { whmcs: 'WHMCS', wp: 'WordPress' }
const ARCHIVE_RE =
  /^(whmcs|wp)\.[A-Za-z0-9._-]*?(\d{4})-(\d{2})-(\d{2})_(\d{2})-(\d{2})-(\d{2})\.tar\.gz$/

const day = (ms) => new Date(ms).toISOString().slice(0, 10)
const minute = (ms) => `${new Date(ms).toISOString().slice(0, 16).replace('T', ' ')} UTC`

// ---------------------------------------------------------------------------
// Probe
// ---------------------------------------------------------------------------

// Credentials go in through stdin, never argv, so they are not readable in /proc.
function runCurl(config) {
  return new Promise((resolve) => {
    const child = spawn('curl', ['--config', '-'], { stdio: ['pipe', 'pipe', 'ignore'] })
    let stdout = ''
    child.stdout.on('data', (chunk) => (stdout += chunk))
    child.on('error', () => resolve({ code: -1, stdout: '' }))
    child.on('close', (code) => resolve({ code, stdout }))
    child.stdin.on('error', () => {})
    child.stdin.end(config)
  })
}

const quote = (value) => `"${String(value).replace(/\\/g, '\\\\').replace(/"/g, '\\"')}"`

function curlConfig({ host, port, user, password, insecureLoopback, maxTime }, path, extra) {
  // Plain FTP exists only so the tests can talk to a fake server on this machine.
  const loopback = insecureLoopback === true && host === '127.0.0.1'
  return [
    `url = ${quote(`ftp://${host}:${port}/${path}`)}`,
    `user = ${quote(`${user}:${password}`)}`,
    ...(loopback ? [] : ['ssl-reqd']),
    'silent',
    `max-time = ${maxTime}`,
    ...extra,
    '',
  ].join('\n')
}

const LOGIN_REASONS = {
  6: 'the server name could not be found',
  7: 'the server refused the connection',
  28: 'the server did not answer',
  35: 'the encrypted connection could not be set up',
  60: "the server's certificate could not be verified",
  67: 'the server refused the login',
}

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms))

/**
 * List the backup folder over a passive data connection.
 * `stage` says how far a failure got: 'login' (never got in) or 'transfer' (signed in,
 * but the data connection failed, which is what blocks uploads and backups alike).
 */
export async function probeUploadPath({
  dir = 'softaculous_backups',
  attempts = 3,
  waitMs = 30000,
  maxTime = 45,
  curl = runCurl,
  log = () => {},
  ...target
}) {
  const connection = { maxTime, ...target }
  let failure = null
  for (let attempt = 1; attempt <= attempts; attempt++) {
    const listing = await curl(curlConfig(connection, `${dir}/`, ['list-only']))
    if (listing.code === 0) {
      const files = listing.stdout
        .split(/\r?\n/)
        .map((line) => line.trim())
        .filter(Boolean)
      log(`Probe ${attempt}/${attempts}: listing worked (${files.length} entries).`)
      return { ok: true, files }
    }
    // `head` on a folder signs in and stops before any data connection.
    const login = await curl(curlConfig(connection, '', ['head']))
    failure =
      login.code === 0
        ? {
            ok: false,
            stage: 'transfer',
            reason:
              listing.code === 28
                ? 'sign-in works, but file listings time out (the passive FTP ports are not answering)'
                : `sign-in works, but file listings fail (curl code ${listing.code})`,
          }
        : {
            ok: false,
            stage: 'login',
            reason: LOGIN_REASONS[login.code] || `sign-in fails (curl code ${login.code})`,
          }
    log(`Probe ${attempt}/${attempts}: ${failure.reason}.`)
    if (attempt < attempts) await sleep(waitMs)
  }
  return failure
}

/** Newest archive per app, from the names in a listing. */
export function newestArchives(files) {
  const newest = {}
  for (const name of files) {
    const m = ARCHIVE_RE.exec(name)
    if (!m) continue
    const at = Date.UTC(+m[2], +m[3] - 1, +m[4], +m[5], +m[6], +m[7])
    if (!(newest[m[1]] >= at)) newest[m[1]] = at
  }
  return newest
}

// ---------------------------------------------------------------------------
// Run history
// ---------------------------------------------------------------------------

/** A dry run or a check copies nothing, so its success says nothing about the backups. */
const isDryRun = (run) => /\((dry run|check only)\)/i.test(run.display_title || '')

export function readSyncHistory(runs) {
  const good = runs.filter((r) => r.conclusion === 'success' && !isDryRun(r))
  return {
    lastSuccess: good.length ? Math.max(...good.map((r) => Date.parse(r.updated_at))) : null,
  }
}

/** The newest production deploy that reached a verdict, when that verdict was failure. */
export function readPendingDeploy(runs) {
  const decided = runs
    .filter((r) => r.conclusion === 'success' || r.conclusion === 'failure')
    .sort((a, b) => Date.parse(b.created_at) - Date.parse(a.created_at))[0]
  if (!decided || decided.conclusion === 'success') return null
  return { sha: decided.head_sha.slice(0, 8), url: decided.html_url }
}

/** For a job that copies or tests: its last success, and its newest run if that one failed. */
export function readJobHistory(runs) {
  const real = runs.filter((r) => !isDryRun(r))
  const newest = real
    .filter((r) => ['success', 'failure', 'timed_out', 'cancelled'].includes(r.conclusion))
    .sort((a, b) => Date.parse(b.created_at) - Date.parse(a.created_at))[0]
  return {
    ...readSyncHistory(real),
    failedRun: newest && newest.conclusion !== 'success' ? newest.html_url : null,
  }
}

// ---------------------------------------------------------------------------
// Verdict
// ---------------------------------------------------------------------------

/** `probe` is null when the credentials could not be loaded, so nothing was tested. */
export function evaluate({ now, probe, sync, pendingDeploy }) {
  const problems = []
  if (probe && !probe.ok) {
    problems.push({
      key: `upload-${probe.stage}`,
      title: 'uploads are failing',
      detail: `**Uploads:** ${probe.reason}. Site deploys and backups both use this path.`,
    })
  }
  if (probe && probe.ok) {
    const newest = newestArchives(probe.files)
    for (const [app, limit] of Object.entries(ARCHIVE_LIMIT_HOURS)) {
      if (newest[app] && now - newest[app] <= limit * HOUR) continue
      problems.push({
        key: `archive-${app}`,
        title: `no new ${APP_NAMES[app]} backup is being made`,
        detail: newest[app]
          ? `**${APP_NAMES[app]} backup:** the newest one on the server is from ${day(newest[app])}. Softaculous has stopped making them.`
          : `**${APP_NAMES[app]} backup:** the server holds none.`,
      })
    }
  }
  if (!sync.lastSuccess || now - sync.lastSuccess > MAX_SYNC_AGE_HOURS * HOUR) {
    problems.push({
      key: 'backup-copy',
      title: 'backups are not reaching OneDrive',
      detail: sync.lastSuccess
        ? `**Backup copies:** the last good copy to OneDrive was ${minute(sync.lastSuccess)}. The server deletes its own after about ${SERVER_KEEPS_DAYS} days, so the first missed one is lost around **${day(sync.lastSuccess + (SERVER_KEEPS_DAYS + 1) * DAY)}**.`
        : '**Backup copies:** no recent run has copied a backup to OneDrive.',
    })
  }
  return { problems, pendingDeploy, untested: !probe }
}

/** The weekly copy of sites and domains: did it work, is it recent, can it be restored? */
export function evaluateCopy({ now, copy, restore }) {
  const problems = []
  const last = (at) => (at ? `The last good one was ${minute(at)}.` : 'There is no good one yet.')
  const check = (key, name, { lastSuccess, failedRun }, maxDays, titles) => {
    if (failedRun) {
      problems.push({
        key: `${key}-failed`,
        title: titles.failed,
        detail: `**${name}:** the newest run failed: ${failedRun} ${last(lastSuccess)}`,
      })
    } else if (!lastSuccess || now - lastSuccess > maxDays * DAY) {
      problems.push({
        key: `${key}-missed`,
        title: titles.missed,
        detail: `**${name}:** no run in the last ${maxDays} days. ${last(lastSuccess)}`,
      })
    }
  }
  check('copy', 'Weekly copy', copy, MAX_COPY_AGE_DAYS, {
    failed: 'the weekly copy of sites and domains failed',
    missed: 'the weekly copy of sites and domains was missed',
  })
  check('restore', 'Restore test', restore, MAX_RESTORE_AGE_DAYS, {
    failed: 'the restore test of the weekly copy failed',
    missed: 'the restore test of the weekly copy was missed',
  })
  return { problems, pendingDeploy: null, untested: false }
}

// ---------------------------------------------------------------------------
// The issue
// ---------------------------------------------------------------------------

const stateOf = ({ problems, pendingDeploy }) =>
  [...problems.map((p) => p.key), ...(pendingDeploy ? [`deploy-${pendingDeploy.sha}`] : [])].join(
    ','
  )

const stamp = (state, now) =>
  `<!-- outage-state:${state} -->\n<!-- outage-noted:${new Date(now).toISOString()} -->`

const readStamp = (body) => ({
  state: /<!-- outage-state:(.*?) -->/.exec(body || '')?.[1] ?? '',
  notedAt: Date.parse(/<!-- outage-noted:(.*?) -->/.exec(body || '')?.[1] ?? '') || 0,
})

const restamp = (body, state, now) =>
  `${(body || '').replace(/<!-- outage-(state|noted):.*? -->\n?/g, '').trimEnd()}\n${stamp(state, now)}`

const bullets = (verdict) => {
  const lines = verdict.problems.map((p) => `- ${p.detail}`)
  if (verdict.pendingDeploy) {
    lines.push(
      `- **Not published:** the last production deploy failed, so \`${verdict.pendingDeploy.sha}\` is merged but may not be live: ${verdict.pendingDeploy.url}`
    )
  }
  return lines.join('\n')
}

export function renderIssue(verdict, { now, runUrl }) {
  return {
    title: `🚨 Hosting outage: ${verdict.problems[0].title} (found ${day(now)})`,
    body: [
      MARKER,
      '## The hosting server is not taking uploads or backups properly',
      '',
      bullets(verdict),
      '',
      `Found ${minute(now)} by this check: ${runUrl}`,
      '',
      '## What to do',
      '',
      '1. If sign-in works but listings time out, the host is blocking its passive FTP ports. Ask InterServer support to open them. Only they can fix that.',
      '2. Once uploads work, run **cPanel Softaculous backups -> OneDrive** to copy the missed backups while the server still has them.',
      '3. If a deploy is listed above, run **Deploy to InterServer cPanel (production)**.',
      '',
      'Changes are posted here as comments, and the issue closes itself once uploads, backups and the last deploy are all good.',
      '',
      '_Opened automatically by `.github/workflows/cpanel-backup-freshness.yml`._',
      stamp(stateOf(verdict), now),
    ].join('\n'),
  }
}

export function renderCopyIssue(verdict, { now, runUrl }) {
  return {
    title: `🚨 Backup: ${verdict.problems[0].title} (found ${day(now)})`,
    body: [
      COPY_MARKER,
      '## The weekly copy of sites and domains needs a look',
      '',
      bullets(verdict),
      '',
      `Found ${minute(now)} by this check: ${runUrl}`,
      '',
      '## What to do',
      '',
      '1. Open the failed run. Its last line says what went wrong. Names are never shown there: `copy.json` in the newest folder on OneDrive has them.',
      '2. Run **Weekly copy of sites and domains -> OneDrive** again with `run`, or **Restore test of the weekly copy**.',
      '',
      'Nothing live is affected, and older copies stay on OneDrive. This issue closes itself after the next good run. How it all works: `docs/WEEKLY-COPY.md`.',
      '',
      '_Opened automatically by `.github/workflows/cpanel-backup-freshness.yml`._',
      stamp(stateOf(verdict), now),
    ].join('\n'),
  }
}

/** The two issues this monitor keeps. Each has its own label, marker and words. */
export const HOSTING = {
  label: LABEL,
  labelText: 'Uploads to, or backups from, the hosting server are failing',
  marker: MARKER,
  render: renderIssue,
  recovered: 'uploads work, backups are current and nothing is waiting to publish',
}
export const WEEKLY_COPY = {
  label: COPY_LABEL,
  labelText: 'The weekly copy of sites and domains to OneDrive needs a look',
  marker: COPY_MARKER,
  render: renderCopyIssue,
  recovered: 'the weekly copy and its restore test are both good',
}

/** Create, update or close one issue. Returns what it did, for the run log. */
export async function syncIssue({
  github,
  owner,
  repo,
  verdict,
  now,
  runUrl,
  assignee,
  dryRun,
  kind = HOSTING,
}) {
  const target = { owner, repo }
  const { data } = await github.rest.issues.listForRepo({
    ...target,
    labels: kind.label,
    state: 'open',
    per_page: 100,
  })
  // The API returns pull requests too. Never comment on or close one of those.
  const open = data
    .filter((i) => !i.pull_request && (i.body || '').includes(kind.marker))
    .sort((a, b) => a.number - b.number)[0]
  const state = stateOf(verdict)

  if (!open) {
    // A failed deploy alone has its own incident issue, opened by deploy-cpanel.yml.
    if (verdict.problems.length === 0) return { action: 'none' }
    const issue = kind.render(verdict, { now, runUrl })
    if (dryRun) return { action: 'would-open', ...issue }
    try {
      await github.rest.issues.createLabel({
        ...target,
        name: kind.label,
        color: 'b60205',
        description: kind.labelText,
      })
    } catch (error) {
      if (error.status !== 422) throw error // 422 = the label already exists
    }
    const created = await github.rest.issues.create({
      ...target,
      ...issue,
      labels: [kind.label, 'incident'],
      assignees: [assignee],
    })
    return { action: 'opened', number: created.data.number, ...issue }
  }

  // Without a probe the picture is incomplete, so it cannot change what the issue says.
  if (verdict.untested) return { action: 'unchanged', number: open.number }

  const at = { ...target, issue_number: open.number }
  if (state === '') {
    const body = `✅ Recovered: ${kind.recovered}. Checked ${minute(now)}: ${runUrl}`
    if (dryRun) return { action: 'would-close', number: open.number, body }
    await github.rest.issues.createComment({ ...at, body })
    await github.rest.issues.update({ ...at, state: 'closed', state_reason: 'completed' })
    return { action: 'closed', number: open.number, body }
  }

  const previous = readStamp(open.body)
  const changed = previous.state !== state
  if (!changed && now - previous.notedAt < REMINDER_HOURS * HOUR) {
    return { action: 'unchanged', number: open.number }
  }
  const lead =
    verdict.problems.length === 0
      ? 'Uploads and backups are working again. One thing is left:'
      : changed
        ? 'This has changed. What is wrong now:'
        : `Still failing on ${day(now)}:`
  const body = `${lead}\n\n${bullets(verdict)}\n\nChecked ${minute(now)}: ${runUrl}`
  if (dryRun) return { action: 'would-comment', number: open.number, body }
  await github.rest.issues.createComment({ ...at, body })
  await github.rest.issues.update({ ...at, body: restamp(open.body, state, now) })
  return { action: 'commented', number: open.number, body }
}

// ---------------------------------------------------------------------------
// Entry point, called from actions/github-script
// ---------------------------------------------------------------------------

export async function run({ github, context, core, env = process.env, now = Date.now() }) {
  const { owner, repo } = context.repo
  const branch = 'main'
  const listRuns = async (workflow_id) =>
    (await github.rest.actions.listWorkflowRuns({ owner, repo, workflow_id, branch, per_page: 50 }))
      .data.workflow_runs

  const haveCreds = Boolean(env.FTP_HOST && env.FTP_USER && env.FTP_PASS)
  const probe = haveCreds
    ? await probeUploadPath({
        host: env.FTP_HOST,
        port: env.FTP_PORT || '21',
        user: env.FTP_USER,
        password: env.FTP_PASS,
        log: core.info,
      })
    : null

  const verdict = evaluate({
    now,
    probe,
    sync: readSyncHistory(await listRuns(SYNC_WORKFLOW)),
    pendingDeploy: readPendingDeploy(await listRuns(DEPLOY_WORKFLOW)),
  })
  const dryRun = env.DRY_RUN === 'true'

  const where = {
    github,
    owner,
    repo,
    now,
    runUrl: `${context.serverUrl}/${owner}/${repo}/actions/runs/${context.runId}`,
    assignee: env.OUTAGE_ASSIGNEE,
    dryRun,
  }
  const result = await syncIssue({ ...where, verdict })

  const copyVerdict = evaluateCopy({
    now,
    copy: readJobHistory(await listRuns(COPY_WORKFLOW)),
    restore: readJobHistory(await listRuns(RESTORE_WORKFLOW)),
  })
  const copyResult = await syncIssue({ ...where, verdict: copyVerdict, kind: WEEKLY_COPY })
  for (const problem of copyVerdict.problems) core.warning(problem.detail)
  core.info(
    `Weekly copy issue: ${copyResult.action}${copyResult.number ? ` #${copyResult.number}` : ''}`
  )
  if (dryRun && copyResult.body) {
    core.info(`--- ${copyResult.title || 'comment'} ---\n${copyResult.body}\n---`)
  }

  for (const problem of verdict.problems) core.warning(problem.detail)
  core.info(`Issue: ${result.action}${result.number ? ` #${result.number}` : ''}`)
  if (dryRun && result.body) {
    core.info(`--- ${result.title || 'comment'} ---\n${result.body}\n---`)
  }
  await core.summary
    .addRaw(
      [
        '## Upload and backup check',
        '',
        verdict.problems.length
          ? `⛔ ${verdict.problems.length} problem(s) found`
          : haveCreds
            ? '✅ Healthy'
            : '❓ Not tested',
        '',
        bullets(verdict),
        '',
        `Issue: ${result.action}${result.number ? ` #${result.number}` : ''}`,
        '',
        '## Weekly copy of sites and domains',
        '',
        copyVerdict.problems.length ? bullets(copyVerdict) : '✅ Healthy',
      ].join('\n')
    )
    .write()

  // An outage that is recorded in the issue leaves this run green. Red means the monitor
  // itself could not do its job, which the hub's workflow 740 watches for.
  if (!haveCreds) {
    core.setFailed('The FTP credentials could not be loaded, so uploads were not tested.')
  }
  return { verdict, result }
}
