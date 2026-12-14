import assert from 'node:assert/strict'
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import test from 'node:test'
import { parseOrRetire, retirementDecision } from '../main/retired-tables'

const digest = '862945f409470a1cbb818311a61238810e73fda947fc25963f605b7504d40fa5'
const names = ['autocardCondition', 'autocardEffect', 'autoCardRecom', 'autoCardbook']

test('retirement is limited to four absent tables in the verified bundle', () => {
  for (const name of names) {
    assert.equal(retirementDecision(name, false, digest), 'retired')
    assert.throws(() => retirementDecision(name, true, digest), /unexpected input/)
    assert.throws(() => retirementDecision(name, false, 'other'), /unverified bundle/)
    assert.equal(retirementDecision(name, true, 'other'), 'parsed')
  }
  assert.throws(() => retirementDecision('other', false, digest), /No retirement contract/)
})

test('missing bundle and parser errors are not suppressed or allowed to delete output', () => {
  const previous = process.cwd()
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'retired-contract-'))
  try {
    process.chdir(dir)
    fs.mkdirSync('json')
    fs.writeFileSync('json/autocardCondition.json', 'old')
    assert.throws(() => parseOrRetire('autocardCondition', 'input', 'missing', () => {}))
    fs.writeFileSync('bundle', 'unknown')
    assert.throws(() => parseOrRetire('autocardCondition', 'input', 'bundle', () => {}), /unverified bundle/)
    fs.writeFileSync('input', 'bad')
    assert.throws(() => parseOrRetire('autocardCondition', 'input', 'bundle', () => { throw new Error('invalid data') }), /invalid data/)
    assert.equal(fs.readFileSync('json/autocardCondition.json', 'utf8'), 'old')
    let called = false
    assert.equal(parseOrRetire('autocardCondition', 'input', 'bundle', () => { called = true }), 'parsed')
    assert.equal(called, true)
  } finally {
    process.chdir(previous)
    fs.rmSync(dir, { recursive: true, force: true })
  }
})
