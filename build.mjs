// Build script: concatenates src/*.js (sorted by name) into the served client.js.
// Every part shares one factory scope, so the parts must declare unique names.
import { readdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = dirname(fileURLToPath(import.meta.url))
const src = join(root, 'src')
const parts = readdirSync(src).filter((f) => f.endsWith('.js')).sort()
const out = parts
  .map((f) => `// ───── ${f} ─────\n${readFileSync(join(src, f), 'utf8').trimEnd()}\n`)
  .join('\n')
writeFileSync(join(root, 'client.js'), out)
console.log(`client.js: ${parts.length} parts, ${out.length} chars`)
