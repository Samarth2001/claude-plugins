import assert from 'node:assert/strict'
import { test } from 'node:test'
import { subtotal, total } from '../src/cart.js'

const items = [{ cents: 1500, qty: 1 }, { cents: 499, qty: 1 }]

test('subtotal adds price times quantity', () => {
  assert.equal(subtotal([{ cents: 250, qty: 3 }]), 750)
})

test('total without a code is the subtotal', () => {
  assert.equal(total(items), 1999)
})
