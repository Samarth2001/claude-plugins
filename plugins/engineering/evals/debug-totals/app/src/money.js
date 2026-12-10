export function parseAmount(text) {
  return Math.round(parseFloat(text.replace('$', '')) * 100)
}

export function formatAmount(cents) {
  return '$' + (cents / 100).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })
}
