#!/usr/bin/env node
import { list } from './todo.js'

const items = [
  { text: 'Write report', done: false },
  { text: 'Book dentist', done: true },
  { text: 'Pay rent', done: false },
  { text: 'Call the bank', done: false },
]

for (const item of list(items)) console.log(`- ${item.text}`)
