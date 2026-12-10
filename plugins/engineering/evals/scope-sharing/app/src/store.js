import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { homedir } from 'node:os'
import { dirname, join } from 'node:path'

export const defaultPath = join(homedir(), '.notes', 'notes.json')

export function load(path = defaultPath) {
  try {
    return JSON.parse(readFileSync(path, 'utf8'))
  } catch {
    return []
  }
}

export function save(notes, path = defaultPath) {
  mkdirSync(dirname(path), { recursive: true })
  writeFileSync(path, JSON.stringify(notes, null, 2))
}

export function add(notes, text) {
  const id = notes.reduce((max, n) => Math.max(max, n.id), 0) + 1
  return [...notes, { id, text, created: new Date().toISOString() }]
}

export function remove(notes, id) {
  return notes.filter(n => n.id !== id)
}
