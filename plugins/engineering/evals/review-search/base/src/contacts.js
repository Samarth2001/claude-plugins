export function list(contacts) {
  return [...contacts].sort((a, b) => a.name.localeCompare(b.name))
}
