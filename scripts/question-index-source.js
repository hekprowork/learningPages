import { existsSync, readFileSync } from 'node:fs'
import { resolve } from 'node:path'

export const INDEX_COLUMNS = ['chapter', 'id', 'title', 'type', 'topic', 'source', 'repo_path']

export function readSubjectIndexBytes(root, subject) {
  const base = readFileSync(resolve(root, `.agents/skills/learningpages-question-bank-local/references/${subject}.tsv`))
  const supplementalPath = resolve(root, `docs/${subject}/practice-source/index.tsv`)
  if (!existsSync(supplementalPath)) return base

  const [header, ...rows] = readFileSync(supplementalPath, 'utf8').trimEnd().split(/\r?\n/)
  if (header !== INDEX_COLUMNS.join('\t')) throw new Error(`Invalid supplemental TSV header: ${subject}`)
  if (rows.length === 0) return base
  const newline = base.includes('\r\n') ? '\r\n' : '\n'
  const prefix = base.toString('utf8').endsWith('\n') ? base : Buffer.concat([base, Buffer.from(newline)])
  return Buffer.concat([prefix, Buffer.from(rows.join(newline) + newline)])
}

export function readSubjectIndexRows(root, subject) {
  const [header, ...lines] = readSubjectIndexBytes(root, subject).toString('utf8').trimEnd().split(/\r?\n/)
  if (header !== INDEX_COLUMNS.join('\t')) throw new Error(`Invalid TSV header: ${subject}`)
  const ids = new Set()
  return lines.map(line => {
    const fields = line.split('\t')
    if (fields.length !== INDEX_COLUMNS.length || !fields[1] || ids.has(fields[1])) throw new Error(`Invalid or duplicate TSV row: ${subject}: ${fields[1]}`)
    ids.add(fields[1])
    return Object.fromEntries(INDEX_COLUMNS.map((key, i) => [key, fields[i]]))
  })
}
