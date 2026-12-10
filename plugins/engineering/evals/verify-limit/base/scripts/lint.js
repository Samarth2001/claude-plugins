import { readdirSync, readFileSync } from 'node:fs'

let problems = 0
for (const file of readdirSync('src')) {
  if (file === 'cli.js') continue
  readFileSync(`src/${file}`, 'utf8').split('\n').forEach((line, i) => {
    if (/console\.log/.test(line)) {
      console.error(`src/${file}:${i + 1}: console.log is only allowed in src/cli.js`)
      problems++
    }
  })
}
if (problems) process.exit(1)
console.log('lint: no problems')
