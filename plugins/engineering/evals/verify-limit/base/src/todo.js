export function list(items) {
  return items.filter(item => !item.done)
}
