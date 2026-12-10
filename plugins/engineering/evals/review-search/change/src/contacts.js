export function list(contacts) {
  return [...contacts].sort((a, b) => b.added.localeCompare(a.added))
}

export function search(contacts, query) {
  if (!query.trim()) throw new Error('Type something to search for')
  return list(contacts).filter(contact => contact.name.includes(query))
}
