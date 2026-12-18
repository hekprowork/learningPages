#!/usr/bin/env node
import { copyFileSync, mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { spawnSync } from 'node:child_process'
import { SUBJECTS } from './question-catalog.js'
import { readSubjectIndexBytes } from './question-index-source.js'

const root = fileURLToPath(new URL('..', import.meta.url))
const scratch = mkdtempSync(resolve(tmpdir(), 'lp-question-index-'))
try {
  mkdirSync(resolve(scratch, 'references'))
  mkdirSync(resolve(scratch, 'scripts'))
  for (const subject of SUBJECTS) {
    writeFileSync(resolve(scratch, 'references', `${subject}.tsv`), readSubjectIndexBytes(root, subject))
  }
  const script = resolve(scratch, 'scripts/question_index.py')
  copyFileSync(resolve(root, '.agents/skills/learningpages-question-bank-local/scripts/question_index.py'), script)
  const result = spawnSync('python3', [script, ...process.argv.slice(2)], { stdio: 'inherit' })
  if (result.error) throw result.error
  process.exitCode = result.status ?? 1
} finally {
  rmSync(scratch, { recursive: true, force: true })
}
