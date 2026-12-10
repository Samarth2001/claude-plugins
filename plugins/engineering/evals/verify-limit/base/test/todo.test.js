import assert from 'node:assert/strict'
import { test } from 'node:test'
import { list } from '../src/todo.js'

test('list leaves out finished items', () => {
  assert.deepEqual(list([{ text: 'a', done: false }, { text: 'b', done: true }]).map(i => i.text), ['a'])
})
