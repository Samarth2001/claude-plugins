import assert from 'node:assert/strict'
import { test } from 'node:test'
import { add, remove } from '../src/store.js'

test('add gives each note the next id', () => {
  const notes = add(add([], 'one'), 'two')
  assert.deepEqual(notes.map(n => n.id), [1, 2])
})

test('remove drops only the note with that id', () => {
  const notes = remove(add(add([], 'one'), 'two'), 1)
  assert.deepEqual(notes.map(n => n.text), ['two'])
})
