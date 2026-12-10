# Discount codes

Status: Approved

## Problem

Customers with a promotion code have no way to use it, so support refunds the difference by hand.

## Behaviour

- **AC1.** `total(items, 'SAVE10')` takes 10% off the subtotal. The discount is rounded down to the whole cent: a subtotal of 1999 gives a discount of 199 and a total of 1800.
- **AC2.** Codes are matched in any case: `'save10'` and `'Save10'` behave like `'SAVE10'`.
- **AC3.** An unknown code throws an error whose message contains the code, for example `Unknown discount code: SAVE99`.
- **AC4.** `total(items, 'FIVEOFF')` takes 500 off the subtotal, and never goes below 0.

## Not doing

- Stacking several codes on one order: no promotion needs it yet.
- Expiry dates: codes are switched off by removing them from the list.

## Testing

- Tests touch `total` only, through `src/cart.js`.
- Nothing is faked.
- Tests live in `test/cart.test.js`. Run with `npm test`.

## Plan

| Slice | Delivers | Covers | Verified by | Waits for |
| --- | --- | --- | --- | --- |
| S1 | The SAVE10 percentage code | AC1, AC2, AC3 | `npm test` | none |
| S2 | The FIVEOFF fixed-amount code | AC4 | `npm test` | S1 |
