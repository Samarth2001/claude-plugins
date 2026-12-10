export function list(items, { limit } = {}) {
  const open = items.filter(item => !item.done)
  console.log('limit', limit)
  return limit === undefined ? open : open.slice(0, limit)
}
