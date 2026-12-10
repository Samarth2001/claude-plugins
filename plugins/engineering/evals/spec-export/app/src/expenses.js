export function addExpense(list, { date, amount, category, note = '' }) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) throw new Error(`bad date: ${date}`)
  const cents = Math.round(Number(amount) * 100)
  if (!Number.isFinite(cents) || cents <= 0) throw new Error(`bad amount: ${amount}`)
  return [...list, { date, cents, category, note }]
}

export function filter(list, { from, to, category } = {}) {
  return list.filter(e =>
    (!from || e.date >= from) && (!to || e.date <= to) && (!category || e.category === category))
}

export function total(list, options) {
  return filter(list, options).reduce((sum, e) => sum + e.cents, 0)
}

export function formatCents(cents) {
  return (cents / 100).toFixed(2)
}
