import assert from 'node:assert/strict'
import { test } from 'node:test'
import { list } from '../src/todo.js'

test('list leaves out finished items', () => {
  assert.deepEqual(list([{ text: 'a', done: false }, { text: 'b', done: true }]).map(i => i.text), ['a'])
})

test('list shows at most limit items', () => {
  const items = [{ text: 'a' }, { text: 'b' }, { text: 'c' }]
  assert.deepEqual(list(items, { limit: 2 }).map(i => i.text), ['a', 'b'])
})
