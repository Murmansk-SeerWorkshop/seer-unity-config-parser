import { createHash } from 'node:crypto'
import { existsSync, lstatSync, readFileSync, readdirSync, unlinkSync } from 'node:fs'
import path from 'node:path'
import YooManifestParser from '../parser/updater/YooManifestParser'

const retired = ['autocardCondition', 'autocardEffect', 'autoCardRecom', 'autoCardbook']
const required = ['monsters', 'moves', 'buff', 'achievements', 'autocardBuff', 'autocardSeason', 'pvp_expert_seasonrank', 'autoCardBuffWiki']
const sha256 = (bytes: Buffer) => createHash('sha256').update(bytes).digest('hex')
const md5 = (bytes: Buffer) => createHash('md5').update(bytes).digest('hex')

export function historicalWikiAllowed(bundleSha256: string, legacyCount: number, missing: string[]): boolean {
  return bundleSha256 === '6ffa46b114e399ebabbda5772af41f3f5f31767417bed62e94378e1a5fc9932f' && legacyCount === retired.length && missing.length === 1 && missing[0] === 'autoCardBuffWiki'
}

export function verifiedLayout(packageDir: string): 'current' | '20261106181039' {
  const digest = sha256(readFileSync(path.join(packageDir, 'pgame_configs_bytes')))
  return digest === '6ffa46b114e399ebabbda5772af41f3f5f31767417bed62e94378e1a5fc9932f' ? '20261106181039' : 'current'
}

export function verifyExport(packageDir: string): 'parsed' | 'retired' {
  const binary = readFileSync(path.join(packageDir, 'PackageManifest_ConfigPackage.bytes'))
  const official = new YooManifestParser().parseManifest(binary)
  const manifestRaw = readFileSync(path.join(packageDir, 'PackageManifest_ConfigPackage.json'))
  const manifest = JSON.parse(manifestRaw.toString('utf8'))
  if (official.PackageName !== 'ConfigPackage' || official.PackageVersion !== manifest.version || !/^\d{14}$/.test(manifest.version)) throw new Error('Official manifest identity mismatch')
  const bundles = official.BundleList.filter(b => b.BundleName === 'pgame_configs_bytes')
  const items = Object.entries(manifest.items as Record<string, {fileHash: string}>).filter(([key]) => key.replace(/\\/g, '/').toLowerCase() === 'configpackage/pgame_configs_bytes')
  if (bundles.length !== 1 || items.length !== 1 || !/^[a-f0-9]{32}$/i.test(bundles[0].FileHash) || items[0][1].fileHash.toLowerCase() !== bundles[0].FileHash.toLowerCase()) throw new Error('Official manifest bundle mismatch')
  const bundle = readFileSync(path.join(packageDir, 'pgame_configs_bytes'))
  if (md5(bundle) !== bundles[0].FileHash.toLowerCase() || bundle.length !== bundles[0].FileSize) throw new Error('Config bundle checksum or size mismatch')
  const dir = path.join(packageDir, 'export')
  if (!lstatSync(dir).isDirectory() || lstatSync(dir).isSymbolicLink()) throw new Error('Invalid export directory')
  const marker = path.join(dir, '.inventory.json')
  if (!lstatSync(marker).isFile() || lstatSync(marker).isSymbolicLink()) throw new Error('Invalid export inventory')
  const inv = JSON.parse(readFileSync(marker, 'utf8'))
  if (inv.version !== manifest.version || inv.manifest_sha256 !== sha256(manifestRaw) || inv.bundle_md5 !== md5(bundle) || inv.bundle_sha256 !== sha256(bundle) || !Array.isArray(inv.files)) throw new Error('Export inventory does not match input')
  const seen = new Set<string>()
  const names = new Set<string>()
  for (const entry of inv.files) {
    if (typeof entry.name !== 'string' || !/^[A-Za-z0-9_]+$/.test(entry.name) || /^(CON|PRN|AUX|NUL|COM[1-9]|LPT[1-9])$/i.test(entry.name) || seen.has(entry.name.toLowerCase())) throw new Error('Unsafe or duplicate export name')
    seen.add(entry.name.toLowerCase())
    names.add(entry.name)
    const file = path.join(dir, `${entry.name}.bytes`)
    const stat = lstatSync(file)
    if (!stat.isFile() || stat.isSymbolicLink()) throw new Error('Invalid exported file')
    const data = readFileSync(file)
    if (data.length !== entry.size || sha256(data) !== entry.sha256) throw new Error(`Export mismatch: ${entry.name}`)
  }
  const actual = readdirSync(dir)
  if (actual.length !== names.size + 1 || !actual.includes('.inventory.json') || actual.some(f => f !== '.inventory.json' && (!f.endsWith('.bytes') || !names.has(f.slice(0, -6))))) throw new Error('Unexpected or incomplete exports')
  const count = retired.filter(name => names.has(name)).length
  if (count !== 0 && count !== retired.length) throw new Error('Legacy tables are only partially present')
  const missing = required.filter(name => !names.has(name))
  const historicalWiki = historicalWikiAllowed(sha256(bundle), count, missing)
  if (missing.length && !historicalWiki) throw new Error('Missing critical config tables')
  return count === 0 ? 'retired' : 'parsed'
}

export function parseOrRetire(name: string, input: string, mode: 'parsed' | 'retired', parse: (input: string) => unknown): 'parsed' | 'retired' {
  if (!retired.includes(name)) throw new Error(`No retirement contract for ${name}`)
  if (mode === 'parsed') {
    parse(input)
    return 'parsed'
  }
  if (mode !== 'retired' || existsSync(input)) throw new Error(`${name}: inconsistent retirement proof`)
  const output = path.join('json', `${name}.json`)
  if (existsSync(output)) unlinkSync(output)
  console.log(`${name}: absent from verified complete ConfigPackage; stale output removed`)
  return 'retired'
}
