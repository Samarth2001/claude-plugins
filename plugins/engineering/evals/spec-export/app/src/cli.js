#!/usr/bin/env node
import { readFileSync, writeFileSync } from 'node:fs'
import { addExpense, filter, formatCents, total } from './expenses.js'

const file = 'expenses.json'
const read = () => { try { return JSON.parse(readFileSync(file, 'utf8')) } catch { return [] } }
const [command, ...args] = process.argv.slice(2)
const flag = name => { const i = args.indexOf(`--${name}`); return i === -1 ? undefined : args[i + 1] }
const options = { from: flag('from'), to: flag('to'), category: flag('category') }

if (command === 'add') {
  const [date, amount, category, note] = args
  writeFileSync(file, JSON.stringify(addExpense(read(), { date, amount, category, note }), null, 2))
} else if (command === 'list') {
  for (const e of filter(read(), options)) console.log(`${e.date}  ${formatCents(e.cents).padStart(9)}  ${e.category}  ${e.note}`)
} else if (command === 'total') {
  console.log(formatCents(total(read(), options)))
} else {
  console.log('usage: expenses add <date> <amount> <category> [note] | list | total [--from] [--to] [--category]')
}
