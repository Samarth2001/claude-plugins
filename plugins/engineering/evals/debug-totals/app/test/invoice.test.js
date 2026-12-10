import assert from 'node:assert/strict'
import { test } from 'node:test'
import { invoiceTotal } from '../src/invoice.js'

test('adds each line times its quantity', () => {
  const invoice = { lines: [{ amount: '$49.00', qty: 3 }, { amount: '$12.50', qty: 2 }] }
  assert.equal(invoiceTotal(invoice), 17200)
})
