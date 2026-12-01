import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'

// The only capability-specific integration is the extends declaration and
// the demonstration route. The rest of the config is generic host tooling.
const config = readFileSync(new URL('../examples/minimal-host/nuxt.config.ts', import.meta.url), 'utf8')
const route = readFileSync(new URL('../examples/minimal-host/server/api/template-smoke.get.ts', import.meta.url), 'utf8')
const extensionLines = config.split(/\r?\n/).filter(line => line.includes("extends: ['../..']")).length
assert.equal(extensionLines, 1, 'Expected one explicit local layer extension')
const lines = extensionLines + route.split(/\r?\n/).filter(line => line.trim()).length
assert.ok(lines <= 50, 'Composition exceeds 50 lines: ' + lines)
console.log('PASS: ' + lines + '/50 capability-specific host lines in the template example.')
