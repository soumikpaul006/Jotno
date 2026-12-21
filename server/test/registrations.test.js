import { test, before, after, beforeEach } from 'node:test'
import assert from 'node:assert/strict'
import { createApp } from '../src/app.js'

const valid = {
  name: ' Test Person ',
  email: 'Test@Example.com',
  phone: '+91 98765 43210',
  location: 'Kolkata, India',
  careFor: 'parent',
  contactBy: 'whatsapp',
  message: '',
  consent: true,
}
let server, url, saved, fail

before(async () => {
  const app = createApp({
    save: async (data) => {
      if (fail) throw new Error('test: database is down')
      saved.push(data)
    },
  })
  await new Promise((done) => (server = app.listen(0, done)))
  url = `http://127.0.0.1:${server.address().port}/api/registrations`
})
after(() => server.close())
beforeEach(() => {
  saved = []
  fail = false
})

const post = (body) =>
  fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: typeof body === 'string' ? body : JSON.stringify(body),
  })

test('saves a valid registration, cleaned up', async () => {
  const res = await post(valid)
  assert.equal(res.status, 201)
  assert.equal(saved.length, 1)
  assert.equal(saved[0].name, 'Test Person')
  assert.equal(saved[0].email, 'test@example.com')
})

test('names every missing field', async () => {
  const res = await post({})
  assert.equal(res.status, 400)
  const { errors } = await res.json()
  assert.deepEqual(Object.keys(errors).sort(), [
    'careFor', 'consent', 'contactBy', 'email', 'location', 'name', 'phone',
  ])
  assert.equal(saved.length, 0)
})

test('rejects objects sent in place of text', async () => {
  const res = await post({ ...valid, email: { $gt: '' } })
  assert.equal(res.status, 400)
  assert.equal(saved.length, 0)
})

test('ignores bots that fill the hidden field', async () => {
  const res = await post({ ...valid, website: 'http://spam.example' })
  assert.equal(res.status, 201)
  assert.equal(saved.length, 0)
})

test('reports unreadable requests and database failures as JSON', async () => {
  assert.equal((await post('{bad')).status, 400)
  fail = true
  const res = await post(valid)
  assert.equal(res.status, 500)
  assert.match((await res.json()).error, /not saved/)
})
