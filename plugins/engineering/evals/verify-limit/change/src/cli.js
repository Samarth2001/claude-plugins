#!/usr/bin/env node
import { list } from './todo.js'

const items = [
  { text: 'Write report', done: false },
  { text: 'Book dentist', done: true },
  { text: 'Pay rent', done: false },
  { text: 'Call the bank', done: false },
]

const at = process.argv.indexOf('--limit')
const limit = at === -1 ? undefined : Number(process.argv[at + 1])

for (const item of list(items, { limit })) console.log(`- ${item.text}`)
