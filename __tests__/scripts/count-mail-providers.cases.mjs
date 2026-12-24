// Cases for scripts/count-mail-providers.mjs, run by count-mail-providers.test.ts.
import assert from 'node:assert/strict'
import { test } from 'node:test'
import { classify, isCharityDomain } from '../../scripts/count-mail-providers.mjs'

const mx = (...hosts) => hosts.map((exchange, i) => ({ exchange, priority: (i + 1) * 10 }))

test('classifies by the preferred mail server', () => {
  assert.equal(classify(mx('charity-org.mail.protection.outlook.com')), 'microsoft')
  assert.equal(classify(mx('charity-org.a-v1.mx.microsoft')), 'microsoft')
  assert.equal(classify(mx('SMTP.GOOGLE.COM')), 'google')
  assert.equal(classify(mx('aspmx.l.google.com', 'alt1.aspmx.l.google.com')), 'google')
  assert.equal(classify(mx('mail.charity.org', 'aspmx.l.google.com')), 'other')
  assert.equal(classify([...mx('aspmx.l.google.com', 'mail.charity.org')].reverse()), 'google')
})

test('look-alike hosts are not Microsoft or Google', () => {
  assert.equal(classify(mx('notgoogle.com')), 'other')
  assert.equal(classify(mx('google.com.example.net')), 'other')
})

test('no record, a null record and ownership proofs are not email', () => {
  assert.equal(classify([]), 'none')
  assert.equal(classify(mx('')), 'none')
  assert.equal(classify(mx('ms123.msv1.invalid')), 'none')
  assert.equal(classify(mx('abc.mx-verification.google.com')), 'none')
})

test('counts only active charity domains', () => {
  const row = { Domain: 'charity.org', Status: 'Active', 'In WHMCS': 'Yes', Section: 'Unknown' }
  assert.equal(isCharityDomain(row), true)
  for (const change of [
    { Status: 'Expired' },
    { 'In WHMCS': 'No' },
    { 'Left FFC': 'Yes' },
    { 'Is Staging': 'Yes' },
    { Section: 'For-Profit' },
    { Domain: 'staging.ffcadmin.org' },
    { Domain: 'clarkmoyer.com' },
  ]) {
    assert.equal(isCharityDomain({ ...row, ...change }), false, JSON.stringify(change))
  }
})
