import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import test from 'node:test'
import { historicalWikiAllowed, parseOrRetire, verifyExport } from '../main/retired-tables'
import { parseAutocardConditionConfig } from '../bytes2json/autocardCondition'
import { parseAutocardEffectConfig } from '../bytes2json/autocardEffect'
import { parseAutoCardRecomConfig } from '../bytes2json/autoCardRecom'
import { parseAutoCardbookConfig } from '../bytes2json/autoCardbook'

const hash = (alg: string, b: Buffer) => createHash(alg).update(b).digest('hex')
const i32 = (n: number) => { const b = Buffer.alloc(4); b.writeInt32LE(n); return b }
const i64 = (n: number) => { const b = Buffer.alloc(8); b.writeBigInt64LE(BigInt(n)); return b }
const u16 = (n: number) => { const b = Buffer.alloc(2); b.writeUInt16LE(n); return b }
const text = (s: string) => { const b = Buffer.from(s); return Buffer.concat([u16(b.length), b]) }
const required = ['monsters', 'moves', 'buff', 'achievements', 'autocardBuff', 'autocardSeason', 'pvp_expert_seasonrank', 'autoCardBuffWiki']
const legacy = ['autocardCondition', 'autocardEffect', 'autoCardRecom', 'autoCardbook']

test('historical wiki exception requires exact bundle, all legacy tables and only wiki missing', () => {
  const sha = '6ffa46b114e399ebabbda5772af41f3f5f31767417bed62e94378e1a5fc9932f'
  assert.equal(historicalWikiAllowed(sha, 4, ['autoCardBuffWiki']), true)
  assert.equal(historicalWikiAllowed('other', 4, ['autoCardBuffWiki']), false)
  assert.equal(historicalWikiAllowed(sha, 3, ['autoCardBuffWiki']), false)
  assert.equal(historicalWikiAllowed(sha, 4, ['autoCardBuffWiki', 'moves']), false)
})

function fixture(dir: string, names: string[], version = '20261211145553') {
  const bundle = Buffer.from('test bundle for ' + version)
  const md5 = hash('md5', bundle)
  const binary = Buffer.concat([i32(0), text('1'), Buffer.from([0, 0, 0]), i32(0), text('ConfigPackage'), text(version), i32(0), i32(1), text('pgame_configs_bytes'), i32(0), text(md5), text('0'), i64(bundle.length), Buffer.from([0, 0]), u16(0)])
  const manifest = Buffer.from(JSON.stringify({version, items: {'ConfigPackage/pgame_configs_bytes': {fileHash: md5}}}))
  fs.writeFileSync(path.join(dir, 'PackageManifest_ConfigPackage.bytes'), binary)
  fs.writeFileSync(path.join(dir, 'PackageManifest_ConfigPackage.json'), manifest)
  fs.writeFileSync(path.join(dir, 'pgame_configs_bytes'), bundle)
  const out = path.join(dir, 'export')
  fs.mkdirSync(out)
  const files = names.map(name => {
    const data = Buffer.from(name)
    fs.writeFileSync(path.join(out, `${name}.bytes`), data)
    return {name, size: data.length, sha256: hash('sha256', data)}
  })
  fs.writeFileSync(path.join(out, '.inventory.json'), JSON.stringify({version, manifest_sha256: hash('sha256', manifest), bundle_md5: md5, bundle_sha256: hash('sha256', bundle), files}))
}
function isolated(fn: (dir: string) => void) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'config-proof-'))
  try { fn(dir) } finally { fs.rmSync(dir, {recursive: true, force: true}) }
}

test('new version without all four and historical version with all four are accepted', () => {
  isolated(dir => { fixture(dir, required, '20270101000000'); assert.equal(verifyExport(dir), 'retired') })
  isolated(dir => { fixture(dir, [...required, ...legacy], '20260101000000'); assert.equal(verifyExport(dir), 'parsed') })
})
test('partial legacy, incomplete export, bad manifest and corrupt bundle are rejected', () => {
  isolated(dir => { fixture(dir, [...required, legacy[0]]); assert.throws(() => verifyExport(dir), /partially/) })
  isolated(dir => { fixture(dir, required); fs.unlinkSync(path.join(dir, 'export/moves.bytes')); assert.throws(() => verifyExport(dir)) })
  isolated(dir => { fixture(dir, required); fs.writeFileSync(path.join(dir, 'pgame_configs_bytes'), 'corrupt'); assert.throws(() => verifyExport(dir), /checksum/) })
  isolated(dir => { fixture(dir, required); fs.writeFileSync(path.join(dir, 'PackageManifest_ConfigPackage.bytes'), 'bad'); assert.throws(() => verifyExport(dir)) })
  isolated(dir => { fixture(dir, required); fs.writeFileSync(path.join(dir, 'export/unknown.bytes'), 'x'); assert.throws(() => verifyExport(dir), /Unexpected/) })
  isolated(dir => { fixture(dir, required.filter(n => n !== 'moves')); assert.throws(() => verifyExport(dir), /critical/) })
  isolated(dir => { fixture(dir, [...required.filter(n => n !== 'autoCardBuffWiki'), ...legacy], '20270101000000'); assert.throws(() => verifyExport(dir), /critical/) })
  isolated(dir => { fixture(dir, required); fs.writeFileSync(path.join(dir, 'export/moves.bytes'), 'tampered'); assert.throws(() => verifyExport(dir), /Export mismatch/) })
  isolated(dir => { fixture(dir, required); fs.unlinkSync(path.join(dir, 'export/.inventory.json')); assert.throws(() => verifyExport(dir)) })
  isolated(dir => {
    fixture(dir, required)
    const p = path.join(dir, 'export/.inventory.json')
    const inv = JSON.parse(fs.readFileSync(p, 'utf8'))
    inv.files.push({...inv.files[0], name: inv.files[0].name.toUpperCase()})
    fs.writeFileSync(p, JSON.stringify(inv))
    assert.throws(() => verifyExport(dir), /duplicate/)
  })
})
test('only approved output is removed, and present tables still invoke and propagate parser errors', () => isolated(dir => {
  const previous = process.cwd()
  try {
    process.chdir(dir)
    fs.mkdirSync('json')
    fs.writeFileSync('json/autocardCondition.json', 'old')
    fs.writeFileSync('json/unrelated.json', 'keep')
    assert.throws(() => parseOrRetire('unknown', 'missing', 'retired', () => {}), /No retirement/)
    assert.equal(parseOrRetire('autocardCondition', 'missing', 'retired', () => {}), 'retired')
    assert.equal(fs.existsSync('json/autocardCondition.json'), false)
    assert.equal(fs.readFileSync('json/unrelated.json', 'utf8'), 'keep')
    assert.throws(() => parseOrRetire('autocardCondition', 'input', 'parsed', () => { throw new Error('invalid data') }), /invalid data/)
    const called: string[] = []
    for (const name of legacy) assert.equal(parseOrRetire(name, `${name}.bytes`, 'parsed', input => { called.push(input) }), 'parsed')
    assert.deepEqual(called, legacy.map(name => `${name}.bytes`))
  } finally { process.chdir(previous) }
}))

test('historical four-table inputs parse and reject truncated or trailing bytes', () => isolated(dir => {
  const previous = process.cwd()
  const table = (parts: Buffer[]) => Buffer.concat([Buffer.from([1]), i32(1), ...parts])
  const cases = [
    {name: 'autocardCondition', parse: parseAutocardConditionConfig, raw: table([i32(7), text('p'), text('d')]), expected: {id: 7, param: 'p', paramDes: 'd'}},
    {name: 'autocardEffect', parse: parseAutocardEffectConfig, raw: table([i32(7), text('p'), text('d')]), expected: {id: 7, param: 'p', paramDes: 'd'}},
    {name: 'autoCardRecom', parse: parseAutoCardRecomConfig, raw: table([text('m'), i32(1), i32(2), i32(3), text('p'), text('t')]), expected: {MaCardID: 'm', classId: 1, id: 2, petBG: 3, petCardId: 'p', title: 't'}},
    {name: 'autoCardbook', parse: parseAutoCardbookConfig, raw: table([text('b'), text('c'), i32(1), text('t'), i32(2)]), expected: {BuffIcon: 'b', CardRecom: 'c', NatureId: 1, Title: 't', id: 2}},
  ]
  try {
    process.chdir(dir)
    for (const item of cases) {
      fs.writeFileSync('input', item.raw)
      assert.deepEqual(item.parse('input').data, [item.expected])
      const output = `json/${item.name}.json`
      const before = fs.readFileSync(output)
      for (const bad of [item.raw.subarray(0, -1), Buffer.concat([item.raw, Buffer.from([0])])]) {
        fs.writeFileSync('input', bad)
        assert.throws(() => item.parse('input'))
        assert.deepEqual(fs.readFileSync(output), before)
      }
    }
  } finally { process.chdir(previous) }
}))
