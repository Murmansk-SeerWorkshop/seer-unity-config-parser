import assert from 'node:assert/strict'
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import test from 'node:test'
import { parseAutocardBuffConfig } from '../bytes2json/autocardBuff'
import { parseAutocardSeasonConfig } from '../bytes2json/autocardSeason'
import { parsePvpExpertSeasonrankConfig } from '../bytes2json/pvpExpertSeasonrank'

const int = (n: number) => { const b = Buffer.alloc(4); b.writeInt32LE(n); return b }
const text = (s: string) => { const b = Buffer.from(s); const n = Buffer.alloc(2); n.writeUInt16LE(b.length); return Buffer.concat([n, b]) }
const table = (fields: Buffer[]) => Buffer.concat([Buffer.from([1]), int(1), ...fields])

const cases = [
  { name: 'autocardBuff', parse: parseAutocardBuffConfig, raw: table([...Array.from({length: 7}, (_, i) => int(i)), ...['desc', 'target', 'param', 'icon'].map(text), int(42)]), expected: {IsBfBattleEffect: 0, IsColdWaveEffect: 1, IsDeathEffect: 2, IsGrowthEffect: 3, IsManifestEffect: 4, IsPlaceEffect: 5, IsSelect: 6, buffDes: 'desc', buffObject: 'target', buffParam: 'param', effectIcon: 'icon', id: 42} },
  { name: 'autocardSeason', parse: parseAutocardSeasonConfig, raw: table([text('draw'), text('battle'), text('score'), int(42), ...['max', 'name', 'rank', 'reward', 's1', 's2', 's3', 's4', 's5', 's6', 'coin', 'icon', 'r1', 'r2', 'r3', 'r4', 'r5', 'r6'].map(text)]), expected: {Drawing_times: 'draw', battletimes_userinfo: 'battle', currscores_userinfo: 'score', id: 42, maxscores_userinfo: 'max', name: 'name', rankgroup: 'rank', reward_useinfo: 'reward', scorereward1: 's1', scorereward2: 's2', scorereward3: 's3', scorereward4: 's4', scorereward5: 's5', scorereward6: 's6', seasoncoin: 'coin', seasonicon: 'icon', seasonreward1: 'r1', seasonreward2: 'r2', seasonreward3: 'r3', seasonreward4: 'r4', seasonreward5: 'r5', seasonreward6: 'r6'} },
  { name: 'pvp_expert_seasonrank', parse: parsePvpExpertSeasonrankConfig, raw: table([...Array.from({length: 8}, (_, i) => int(i + 1)), text('time'), ...[9, 10, 11, 12].map(int)]), expected: {account1: 1, account2: 2, account3: 3, id: 4, score1: 5, score2: 6, score3: 7, sort: 8, time: 'time', type: 9, winrate1: 10, winrate2: 11, winrate3: 12} },
]

for (const fixture of cases) {
  test(`${fixture.name}: IL layout and incomplete input`, () => {
    const previous = process.cwd()
    const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'parser-seven-'))
    try {
      process.chdir(dir)
      fs.writeFileSync('input', fixture.raw)
      assert.deepEqual(fixture.parse('input').data, [fixture.expected])
      const output = path.join('json', `${fixture.name}.json`)
      const before = fs.readFileSync(output)
      for (const bad of [fixture.raw.subarray(0, fixture.raw.length - 1), Buffer.concat([fixture.raw, Buffer.from([0])])]) {
        fs.writeFileSync('input', bad)
        assert.throws(() => fixture.parse('input'))
        assert.deepEqual(fs.readFileSync(output), before)
      }
    } finally {
      process.chdir(previous)
      fs.rmSync(dir, {recursive: true, force: true})
    }
  })
}

const historical = [
  { name: 'autocardBuff', parse: parseAutocardBuffConfig, raw: table([...Array.from({length: 5}, (_, i) => int(i)), ...['desc', 'target', 'param', 'icon'].map(text), int(42)]) },
  { name: 'autocardSeason', parse: parseAutocardSeasonConfig, raw: table([text('draw'), text('battle'), text('score'), int(42), ...['max', 'name', 'rank', 'reward', 's1', 's2', 's3', 's4', 's5', 's6', 'r1', 'r2', 'r3', 'r4', 'r5', 'r6'].map(text)]) },
  { name: 'pvp_expert_seasonrank', parse: parsePvpExpertSeasonrankConfig, raw: table([...Array.from({length: 7}, (_, i) => int(i + 1)), text('time'), ...[9, 10, 11].map(int)]) },
]
for (const fixture of historical) test(`${fixture.name}: explicitly selected historical layout is strict`, () => {
  const previous = process.cwd()
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'parser-history-'))
  try {
    process.chdir(dir)
    fs.writeFileSync('input', fixture.raw)
    assert.equal(fixture.parse('input', '20261106181039').data?.length, 1)
    const before = fs.readFileSync(path.join('json', `${fixture.name}.json`))
    for (const bad of [fixture.raw.subarray(0, -1), Buffer.concat([fixture.raw, Buffer.from([0])])]) {
      fs.writeFileSync('input', bad)
      assert.throws(() => fixture.parse('input', '20261106181039'))
      assert.deepEqual(fs.readFileSync(path.join('json', `${fixture.name}.json`)), before)
    }
    assert.throws(() => fixture.parse('input', 'unknown' as 'current'), /Unsupported/)
  } finally { process.chdir(previous); fs.rmSync(dir, {recursive: true, force: true}) }
})
