import { parseAmount } from './money.js'

export function invoiceTotal(invoice) {
  return invoice.lines.reduce((sum, line) => sum + parseAmount(line.amount) * line.qty, 0)
}
