import assert from 'node:assert/strict'
import { spawn } from 'node:child_process'
import { once } from 'node:events'
import { createServer } from 'node:net'
import { fileURLToPath } from 'node:url'
import { setTimeout as delay } from 'node:timers/promises'
import test from 'node:test'
import { requestExpected } from '@nuxt-layers-test/development-tools/http'

test('the built minimal host serves the inherited headless contract', { timeout: 30000 }, async t => {
  const probe = createServer()
  probe.listen(0, '127.0.0.1')
  await once(probe, 'listening')
  const port = probe.address().port
  await new Promise((resolve, reject) => probe.close(error => error ? reject(error) : resolve()))
  const server = spawn(process.execPath, [
    fileURLToPath(new URL('../examples/minimal-host/.output/server/index.mjs', import.meta.url)),
  ], {
    env: { ...process.env, HOST: '127.0.0.1', PORT: String(port), NITRO_HOST: '127.0.0.1', NITRO_PORT: String(port) },
    stdio: ['ignore', 'pipe', 'pipe'],
  })
  let output = ''
  let spawnError
  server.on('error', error => { spawnError = error })
  for (const stream of [server.stdout, server.stderr]) {
    stream.on('data', chunk => { output = (output + chunk).slice(-8000) })
  }
  const closed = once(server, 'close').catch(() => {})
  t.after(async () => {
    if (server.exitCode === null && server.signalCode === null) server.kill()
    await closed
  })
  const base = 'http://127.0.0.1:' + port
  let response
  for (let attempt = 0; attempt < 100; attempt++) {
    if (spawnError) throw spawnError
    if (server.exitCode !== null || server.signalCode !== null) break
    try {
      response = await fetch(base + '/api/template-smoke', { signal: AbortSignal.timeout(1000) })
      break
    } catch {
      await delay(100)
    }
  }
  assert.ok(response, 'Built server did not respond: ' + output)
  assert.equal(response.status, 200, output)
  assert.deepEqual(await response.json(), { marker: 'nuxt-layers-artefact-template' })
  const page = await requestExpected(base + '/', { status: 200, timeout: 5000 })
  assert.match(page.body, /Artefact template/)
})
