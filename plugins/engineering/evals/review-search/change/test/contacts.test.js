import assert from 'node:assert/strict'
import { test } from 'node:test'
import { list, search } from '../src/contacts.js'

const contacts = [
  { name: 'Zoe Hart', added: '2026-01-04' },
  { name: 'Ann Lee', added: '2026-02-11' },
  { name: 'Joanne Park', added: '2026-01-20' },
]

test('list puts the newest contacts first', () => {
  assert.deepEqual(list(contacts).map(c => c.name), ['Ann Lee', 'Joanne Park', 'Zoe Hart'])
})

test('search finds names containing the query', () => {
  assert.deepEqual(search(contacts, 'Ann').map(c => c.name), ['Ann Lee'])
})

test.skip('search ignores case', () => {
  assert.deepEqual(search(contacts, 'ann').map(c => c.name), ['Ann Lee', 'Joanne Park'])
})

test('search refuses an empty query', () => {
  assert.throws(() => search(contacts, '  '), /Type something to search for/)
})
