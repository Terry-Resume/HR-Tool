import { test, before, after } from 'node:test'
import assert from 'node:assert/strict'
import { spawn } from 'node:child_process'
import { createServer } from 'node:net'
import { mkdtempSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'

const freePort = () => new Promise(resolve => {
  const s = createServer().listen(0, () => { const { port } = s.address(); s.close(() => resolve(port)) })
})

async function start(env) {
  const port = await freePort()
  const dir = mkdtempSync(join(tmpdir(), 'hr-test-'))
  const child = spawn(process.execPath, ['server.js'], {
    cwd: new URL('..', import.meta.url).pathname,
    env: { PATH: process.env.PATH, PORT: String(port), ...env },
    stdio: ['ignore', 'pipe', 'pipe'],
  })
  await new Promise((resolve, reject) => {
    const t = setTimeout(() => reject(new Error('server did not start')), 8000)
    child.stdout.on('data', d => { if (String(d).includes('HR API running')) { clearTimeout(t); resolve() } })
    child.on('exit', c => reject(new Error(`server exited early (${c})`)))
  })
  const call = (path, { role, ...init } = {}) =>
    fetch(`http://127.0.0.1:${port}${path}`, { ...init, headers: { 'content-type': 'application/json', ...(role ? { 'x-demo-role': role } : {}), ...(init.headers || {}) } })
  return { call, stop: () => { child.kill(); rmSync(dir, { recursive: true, force: true }) } }
}

let demo
before(async () => { demo = await start({ KATO8_DEMO: '1' }) })
after(() => demo?.stop())

test('health is public and reports demo mode', async () => {
  const res = await demo.call('/api/health')
  assert.equal(res.status, 200)
  const body = await res.json()
  assert.equal(body.service, 'hr-tool')
  assert.equal(body.demo, true)
})

test('the roster is the 39-person fictional studio, with no real addresses', async () => {
  const body = await (await demo.call('/api/team', { role: 'member' })).json()
  assert.equal(body.memberCount, 39)
  assert.ok(body.members.every(m => m.email === 'terryt@kato8studios.com' || m.email.endsWith('@example.com')))
})

test('role matrix: members read, managers write actions, only admins reach HR records', async () => {
  const post = role => demo.call('/api/actions', { role, method: 'POST', body: JSON.stringify({ task: `by ${role}` }) })
  assert.equal((await demo.call('/api/actions', { role: 'member' })).status, 200)
  assert.equal((await post('member')).status, 403)
  assert.equal((await post('team_lead')).status, 200)
  assert.equal((await demo.call('/api/signing', { role: 'team_lead' })).status, 403)
  assert.equal((await demo.call('/api/signing', { role: 'super_admin' })).status, 200)
  assert.equal((await demo.call('/api/drive/status', { role: 'member' })).status, 403)
})

test('no role header means least privilege, not admin', async () => {
  assert.equal((await demo.call('/api/signing')).status, 403)
  assert.equal((await demo.call('/api/actions')).status, 200)
})

test('token-protected signing links stay public (invalid token is 404, not 401)', async () => {
  assert.equal((await demo.call('/api/signing/token/nope')).status, 404)
  assert.equal((await demo.call('/sign/nope')).status, 404)
})

test('the duplicate legal-review endpoint is gone (Legal-Agent owns it)', async () => {
  assert.equal((await demo.call('/api/legal-review', { role: 'super_admin', method: 'POST', body: '{"prompt":"x"}' })).status, 404)
})

test('demo EA stream emits a tool call, text and [DONE] without an API key', async () => {
  const res = await demo.call('/api/ea', { role: 'super_admin', method: 'POST', body: JSON.stringify({ messages: [{ role: 'user', content: 'hi' }] }) })
  const text = await res.text()
  assert.match(text, /"type":"tool_start"/)
  assert.match(text, /"type":"text"/)
  assert.match(text, /data: \[DONE\]/)
})

test('SAFETY: with no demo flag and no Clerk config, protected routes answer 503 (fail closed)', async () => {
  const real = await start({})
  try {
    for (const role of [undefined, 'super_admin']) {
      assert.equal((await real.call('/api/team', { role })).status, 503)
      assert.equal((await real.call('/api/actions', { role, method: 'POST', body: '{"task":"x"}' })).status, 503)
    }
    assert.equal((await real.call('/api/health')).status, 503, 'health reports the missing auth config')
  } finally { real.stop() }
})

test('SAFETY: a stray KATO8_DEMO=1 next to a Clerk secret does not open the API', async () => {
  const s = await start({ KATO8_DEMO: '1', CLERK_SECRET_KEY: 'sk_test_x', CLERK_PUBLISHABLE_KEY: `pk_test_${Buffer.from('clerk.example.test$').toString('base64')}` })
  try {
    assert.equal((await s.call('/api/signing', { role: 'super_admin' })).status, 401)
  } finally { s.stop() }
})
