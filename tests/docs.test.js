import assert from 'node:assert/strict'
import { existsSync, readFileSync, readdirSync } from 'node:fs'
import test from 'node:test'
import { marked } from 'marked'

const root = new URL('../', import.meta.url)
const guides = readdirSync(new URL('docs/', root))
  .filter((name) => name.endsWith('.md'))
  .map((name) => 'docs/' + name)
const read = (url) => readFileSync(url, 'utf8')

test('the README matrix lists every guide and is linked from AGENTS.md', () => {
  const matrix = read(new URL('README.md', root)).split('### Documentation matrix')[1]?.split('\n## ')[0]
  assert(matrix)
  for (const file of ['AGENTS.md', ...guides]) assert(matrix.includes('](' + file + ')'), file)
  assert(read(new URL('AGENTS.md', root)).includes('](README.md#documentation-matrix)'))
})

test('local documentation links resolve to files and sections', () => {
  for (const file of ['AGENTS.md', 'README.md', ...guides]) {
    const url = new URL(file, root)
    marked.walkTokens(marked.lexer(read(url)), (token) => {
      if (!['link', 'image'].includes(token.type)) return
      const target = new URL(token.href, url)
      if (target.protocol !== 'file:') return
      const context = file + ' → ' + token.href
      assert(existsSync(target), context)
      if (!target.hash) return
      const headings = marked.lexer(read(target)).filter((t) => t.type === 'heading')
      const ids = headings.map((t) => t.text.toLowerCase().replace(/[^a-z0-9 -]/g, '').replaceAll(' ', '-'))
      assert(ids.includes(target.hash.slice(1)), context)
    })
  }
})
