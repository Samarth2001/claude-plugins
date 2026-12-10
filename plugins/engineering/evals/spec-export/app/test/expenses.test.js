import assert from 'node:assert/strict'
import { test } from 'node:test'
import { addExpense, total } from '../src/expenses.js'

test('stores amounts in cents', () => {
  assert.equal(addExpense([], { date: '2026-03-02', amount: '12.50', category: 'food' })[0].cents, 1250)
})

test('totals only the dates in range', () => {
  let list = addExpense([], { date: '2026-02-28', amount: '5', category: 'food' })
  list = addExpense(list, { date: '2026-03-02', amount: '7', category: 'food' })
  assert.equal(total(list, { from: '2026-03-01' }), 700)
})
