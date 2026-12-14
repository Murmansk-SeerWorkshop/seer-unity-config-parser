import { createHash } from 'node:crypto'
import { existsSync, readFileSync, unlinkSync } from 'node:fs'
import path from 'node:path'

const verifiedBundle = '862945f409470a1cbb818311a61238810e73fda947fc25963f605b7504d40fa5'
const retired = new Set(['autocardCondition', 'autocardEffect', 'autoCardRecom', 'autoCardbook'])

export function retirementDecision(name: string, present: boolean, digest: string): 'parsed' | 'retired' {
  if (!retired.has(name)) throw new Error(`No retirement contract for ${name}`)
  if (digest !== verifiedBundle) {
    if (!present) throw new Error(`${name}: missing from an unverified bundle`)
    return 'parsed'
  }
  if (present) throw new Error(`${name}: unexpected input for verified retired table`)
  return 'retired'
}

export function parseOrRetire(name: string, input: string, bundle: string, parse: (input: string) => unknown): 'parsed' | 'retired' {
  const present = existsSync(input)
  const digest = createHash('sha256').update(readFileSync(bundle)).digest('hex')
  if (retirementDecision(name, present, digest) === 'parsed') {
    parse(input)
    return 'parsed'
  }
  const output = path.join('json', `${name}.json`)
  if (existsSync(output)) unlinkSync(output)
  console.log(`${name}: retired in verified ConfigPackage 20261211145553; stale output removed`)
  return 'retired'
}
