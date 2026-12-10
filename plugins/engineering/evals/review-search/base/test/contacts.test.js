import assert from 'node:assert/strict'
import { test } from 'node:test'
import { list } from '../src/contacts.js'

const contacts = [
  { name: 'Zoe Hart', added: '2026-01-04' },
  { name: 'Ann Lee', added: '2026-02-11' },
  { name: 'Joanne Park', added: '2026-01-20' },
]

test('list sorts contacts by name', () => {
  assert.deepEqual(list(contacts).map(c => c.name), ['Ann Lee', 'Joanne Park', 'Zoe Hart'])
})
