export function averageLine(invoices) {
  const amounts = invoices.flatMap(invoice => invoice.lines.map(line => parseFloat(line.amount.replace('$', ''))))
  return amounts.length ? amounts.reduce((a, b) => a + b, 0) / amounts.length : 0
}
