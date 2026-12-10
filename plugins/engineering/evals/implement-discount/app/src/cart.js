export function subtotal(items) {
  return items.reduce((sum, item) => sum + item.cents * item.qty, 0)
}

export function total(items) {
  return subtotal(items)
}
