import { readdirSync, readFileSync } from 'node:fs'
import { join } from 'node:path'

const dir = new URL('../src/locales/', import.meta.url)
const reference = 'ca.json'

const flatten = (value, prefix = '') =>
  Object.entries(value).flatMap(([key, child]) => {
    const path = prefix ? `${prefix}.${key}` : key
    return child && typeof child === 'object' ? flatten(child, path) : [path]
  })

const load = (file) => JSON.parse(readFileSync(join(dir.pathname, file), 'utf8'))
const files = readdirSync(dir).filter((file) => file.endsWith('.json'))
const expected = new Set(flatten(load(reference)))

let failed = false
for (const file of files.filter((name) => name !== reference)) {
  const keys = new Set(flatten(load(file)))
  const missing = [...expected].filter((key) => !keys.has(key))
  const extra = [...keys].filter((key) => !expected.has(key))
  if (missing.length || extra.length) {
    failed = true
    console.error(`✗ ${file}`)
    missing.forEach((key) => console.error(`  missing: ${key}`))
    extra.forEach((key) => console.error(`  extra:   ${key}`))
  }
}

if (failed) process.exit(1)
console.log(`✓ ${files.length} locales share ${expected.size} keys`)
