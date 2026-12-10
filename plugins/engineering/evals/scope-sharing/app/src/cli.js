#!/usr/bin/env node
import { add, load, remove, save } from './store.js'

const [command, ...rest] = process.argv.slice(2)
const notes = load()

if (command === 'add') save(add(notes, rest.join(' ')))
else if (command === 'rm') save(remove(notes, Number(rest[0])))
else if (command === 'list') for (const n of notes) console.log(`${n.id}  ${n.text}`)
else console.log('usage: notes add <text> | list | rm <id>')
