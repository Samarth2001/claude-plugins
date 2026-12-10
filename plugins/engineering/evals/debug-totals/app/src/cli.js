#!/usr/bin/env node
import { readFileSync } from 'node:fs'
import { invoiceTotal } from './invoice.js'
import { formatAmount } from './money.js'

const invoice = JSON.parse(readFileSync(process.argv[2], 'utf8'))
console.log(`${invoice.customer}: ${formatAmount(invoiceTotal(invoice))}`)
