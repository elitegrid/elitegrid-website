// Bakes the docs markdown in app/docs/content/ into the committed file
// lib/docs-content.json. Run with: npm run docs:build
//
// ONE page per topic, for every framework. Prose is written once; whatever
// genuinely differs between frameworks sits in a framework section:
//
//   ::: react
//   …markdown only React readers see…
//   :::
//
// Sections separated only by blank lines form a GROUP, rendered with a tab row.
// The tabs do not switch per group: they set one site-wide preference (the
// `data-fw` attribute on <html>), and CSS shows the matching section in every
// group at once. All sections stay in the HTML, so crawlers and AI tools read
// every framework's version of the page.
//
// Why one page per topic: the three per-framework manuals this replaced shared
// ~90% of their sentences, and Google indexed one copy of each and dropped the
// rest (23 of 38 pages, 2026-10). See git history for the old manuals.
//
// Two shortcuts keep the source short:
// - A code block importing from '@elitegrid/__FW__' is shared code that only
//   differs by package name. It is expanded into one section per framework.
// - A group whose sections are all code examples falls back, for a framework
//   it has no section for, to the vanilla example with a note. A section whose
//   body is just `TODO` counts as missing, so `grep TODO` lists what is left.

import { mkdir, readFile, readdir, writeFile } from 'fs/promises'
import path from 'path'
import { fileURLToPath } from 'url'

import { unified } from 'unified'
import remarkParse from 'remark-parse'
import remarkGfm from 'remark-gfm'
import remarkRehype from 'remark-rehype'
import rehypeSlug from 'rehype-slug'
import rehypeShiki from '@shikijs/rehype'
import rehypeStringify from 'rehype-stringify'
import GithubSlugger from 'github-slugger'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const ROOT = path.join(__dirname, '..')
const SRC = path.join(ROOT, 'app', 'docs', 'content')
const OUT_FILE = path.join(ROOT, 'lib', 'docs-content.json')

// The published EliteGrid release this manual describes. The MCP server
// (app/mcp) answers from one snapshot per release, lib/mcp/docs-<version>.json,
// and this run writes only the current one. On a new release: bump this, run
// docs:build, and import the new file in lib/mcp/docs.ts. The old file stays.
const DOCS_VERSION = '0.3.0'
const MCP_FILE = path.join(ROOT, 'lib', 'mcp', `docs-${DOCS_VERSION}.json`)

// Tab order, and the order sections are emitted in. React first: it is the
// default for a visitor who has not picked one.
export const FRAMEWORKS = [
  { key: 'react', label: 'React' },
  { key: 'vue', label: 'Vue' },
  { key: 'svelte', label: 'Svelte' },
  { key: 'angular', label: 'Angular' },
  { key: 'vanilla', label: 'Vanilla JS' },
]
const KEYS = FRAMEWORKS.map((f) => f.key)
const LABEL = Object.fromEntries(FRAMEWORKS.map((f) => [f.key, f.label]))
const FALLBACK_FROM = ['vanilla', 'react']

// --- framework sections -----------------------------------------------------

/** Split markdown into shared text and `::: fw` sections, in order. */
function parseSections(md) {
  const parts = []
  let shared = []
  let section = null
  for (const line of md.split('\n')) {
    const open = /^:::\s+([a-z]+)\s*$/.exec(line)
    if (!section && open) {
      if (!KEYS.includes(open[1])) throw new Error(`unknown framework section "${open[1]}"`)
      parts.push({ type: 'shared', md: shared.join('\n') })
      shared = []
      section = { type: 'fw', fw: open[1], lines: [] }
      continue
    }
    if (section && /^:::\s*$/.test(line)) {
      parts.push({ type: 'fw', fw: section.fw, md: section.lines.join('\n').trim() })
      section = null
      continue
    }
    ;(section ? section.lines : shared).push(line)
  }
  if (section) throw new Error(`unclosed "::: ${section.fw}" section`)
  parts.push({ type: 'shared', md: shared.join('\n') })
  return parts
}

/** Consecutive sections with only whitespace between them form one group. */
function groupSections(parts) {
  const out = []
  for (const p of parts) {
    const prev = out[out.length - 1]
    if (p.type === 'shared' && !p.md.trim() && prev?.type === 'group') continue
    if (p.type === 'fw') {
      // A second section for the same framework starts a new group: two
      // adjacent examples, not two versions of one.
      if (prev?.type === 'group' && !prev.sections.some((s) => s.fw === p.fw)) prev.sections.push(p)
      else out.push({ type: 'group', sections: [p] })
      continue
    }
    out.push(p)
  }
  return out
}

/** `@elitegrid/__FW__` code blocks become a group with one section per framework. */
function expandPackagePlaceholders(md) {
  // Inside a section the framework is known: substitute it in place.
  let fw = null
  md = md
    .split('\n')
    .map((line) => {
      const open = /^:::\s+([a-z]+)\s*$/.exec(line)
      if (open) fw = open[1]
      else if (/^:::\s*$/.test(line)) fw = null
      return fw ? line.replaceAll('__FW__', fw) : line
    })
    .join('\n')
  return md.replace(/^```[^\n]*\n(?:(?!^```)[\s\S])*?@elitegrid\/__FW__[\s\S]*?^```$/gm, (block) =>
    KEYS.map((fw) => `::: ${fw}\n\n${block.replaceAll('__FW__', fw)}\n\n:::`).join('\n\n')
  )
}

const isTodo = (s) => s.md.trim() === 'TODO'
const hasCode = (s) => /^```/m.test(s.md)

/**
 * Back to markdown, with inert placeholder paragraphs where the HTML wrappers
 * go. Rendering the whole page in ONE pass is deliberate: rehype-slug then
 * de-duplicates heading ids across sections ("try-it-live", "try-it-live-1"),
 * which rendering each section separately would not.
 */
function toMarkedMarkdown(items, file) {
  const out = []
  for (const item of items) {
    if (item.type === 'shared') {
      out.push(item.md)
      continue
    }
    const real = item.sections.filter((s) => !isTodo(s))
    const byFw = new Map(real.map((s) => [s.fw, s]))
    if (byFw.size !== real.length) throw new Error(`${file}: a group has two sections for one framework`)
    const sections = [...real]
    const multi = item.sections.length > 1
    if (multi && real.length && real.every(hasCode)) {
      const source = FALLBACK_FROM.map((fw) => byFw.get(fw)).find(Boolean) ?? real[0]
      for (const fw of KEYS) {
        if (byFw.has(fw)) continue
        const note = `> There is no ${LABEL[fw]} version of this example yet. The options are the same in every adapter, so here is the ${LABEL[source.fw]} one.`
        // A live demo runs once per page; the copy stays static.
        const body = source.md.replace(/^\[\[LIVE_DEMO:[^\]]*\]\]\s*$/gm, '')
        sections.push({ fw, md: `${note}\n\n${body}`, fallback: true })
      }
    }
    if (!sections.length) continue
    sections.sort((a, b) => KEYS.indexOf(a.fw) - KEYS.indexOf(b.fw))
    for (const s of sections) if (s.fw === 'react') s.md = markJsx(s.md)
    out.push(`[[FW_GROUP:${multi ? 'tabs' : 'note'}]]`)
    for (const s of sections) out.push(`[[FW_OPEN:${s.fw}]]`, s.md, '[[FW_CLOSE]]')
    out.push('[[FW_GROUP_END]]')
  }
  return out.join('\n\n')
}

// A React example written as ```ts that contains JSX is really tsx.
const JSX = /<\/[A-Za-z][\w.]*>|\/>/
function markJsx(md) {
  return md.replace(/^```ts\n([\s\S]*?)^```$/gm, (block, body) =>
    JSX.test(body) ? block.replace(/^```ts/, '```tsx') : block
  )
}

/**
 * The same marked markdown as plain data for the MCP server: a string is shared
 * text, an object holds one version per framework.
 */
function toMcpParts(marked) {
  return marked
    .replace(/^\[\[LIVE_DEMO:[^\]]*\]\]\s*$/gm, '')
    .split(/^\[\[FW_GROUP:\w+\]\]\n([\s\S]*?)^\[\[FW_GROUP_END\]\]$/m)
    .map((text, i) =>
      i % 2 === 0
        ? text.trim()
        : Object.fromEntries(
            [...text.matchAll(/^\[\[FW_OPEN:(\w+)\]\]\n([\s\S]*?)^\[\[FW_CLOSE\]\]$/gm)].map((m) => [m[1], m[2].trim()])
          )
    )
    .filter(Boolean)
}

const TABS =
  '<div class="fw-tabs" role="group" aria-label="Framework">' +
  FRAMEWORKS.map((f) => `<button type="button" class="fw-tab" data-fw-tab="${f.key}">${f.label}</button>`).join('') +
  '</div>'

// The tab row goes on every code block inside a group — DocsProse moves it
// into that block's toolbar. A group with no code gets no tabs: its text
// simply follows the framework picked on any code block.
function replaceMarkers(html) {
  return html
    .replace(/<p>\[\[FW_GROUP:tabs\]\]<\/p>([\s\S]*?)(?=<p>\[\[FW_GROUP_END\]\]<\/p>)/g, (_, inner) =>
      '<div class="fw-group">' + inner.replace(/<pre class="shiki/g, `${TABS}<pre class="shiki`)
    )
    .replace(/<p>\[\[FW_GROUP:note\]\]<\/p>/g, '<div class="fw-group fw-group--note">')
    .replace(/<p>\[\[FW_OPEN:([a-z]+)\]\]<\/p>/g, '<div class="fw-s" data-fw-only="$1">')
    .replace(/<p>\[\[FW_CLOSE\]\]<\/p>/g, '</div>')
    .replace(/<p>\[\[FW_GROUP_END\]\]<\/p>/g, '</div>')
}

// --- markdown helpers -------------------------------------------------------

function stripLeadingH1(md) {
  return md.replace(/^#\s+.*(\r?\n)+/, '')
}

// Relative chapter links become /docs/<slug> routes.
function rewriteLinks(md) {
  return md
    .replace(/\]\(\.\/(?:\d+)-([a-z0-9-]+)\.md(#[a-z0-9-]+)?\)/gi, '](/docs/$1$2)')
    .replace(/\]\(\.\/README\.md\)/gi, '](/docs)')
}

// The "On this page" rail. github-slugger matches rehype-slug, and walking the
// same marked markdown keeps the ids identical. Headings inside a framework
// section carry that framework, so the rail can hide them with the section.
function extractToc(md) {
  const slugger = new GithubSlugger()
  const items = []
  let inFence = false
  let fw = null
  for (const line of md.split('\n')) {
    if (/^\s*```/.test(line)) { inFence = !inFence; continue }
    if (inFence) continue
    const open = /^\[\[FW_OPEN:([a-z]+)\]\]$/.exec(line)
    if (open) { fw = open[1]; continue }
    if (line === '[[FW_CLOSE]]') { fw = null; continue }
    const m = /^(#{2,3})\s+(.*)$/.exec(line)
    if (!m) continue
    const text = m[2]
      .replace(/`([^`]+)`/g, '$1')
      .replace(/\*\*([^*]+)\*\*/g, '$1')
      .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
      .trim()
    items.push({ depth: m[1].length, text, id: slugger.slug(text), ...(fw ? { fw } : {}) })
  }
  return items
}

const processor = unified()
  .use(remarkParse)
  .use(remarkGfm)
  .use(remarkRehype)
  .use(rehypeSlug)
  .use(rehypeShiki, {
    theme: 'github-dark-default',
    transformers: [{ pre(node) { node.properties['data-lang'] = this.options.lang } }],
  })
  .use(rehypeStringify)

// Pull "| [Title](./01-x.md) | blurb |" rows from the overview for nav blurbs.
// An older leading number cell ("| 01 |" or "| — |") is still accepted.
function parseBlurbs(readme) {
  const map = {}
  const re = /\|\s*(?:(?:\d+|—)\s*\|\s*)?\[[^\]]+\]\(\.\/\d+-([a-z0-9-]+)\.md\)\s*\|\s*([^|]+?)\s*\|/gi
  let m
  while ((m = re.exec(readme))) map[m[1]] = m[2].trim()
  return map
}

// Live demos: a fenced block followed by a lone `[[LIVE_DEMO:framework:index]]`
// paragraph becomes a placeholder the client mounts a sandbox into. The fence
// group must not span a closing fence, or it would grab the wrong block.
const LIVE_DEMO_RE = /```(\w+)\n((?:(?!\n```)[\s\S])*)\n```\s*\n+\s*\[\[LIVE_DEMO:(\w+):(\d+)\]\]/g

function injectLiveDemos(md, html) {
  let out = html
  let m
  LIVE_DEMO_RE.lastIndex = 0
  while ((m = LIVE_DEMO_RE.exec(md))) {
    const [, , code, framework, index] = m
    const b64 = Buffer.from(code, 'utf8').toString('base64')
    const div = `<div class="docs-live-demo" data-framework="${framework}" data-code="${b64}"></div>`
    out = out.replace(`<p>[[LIVE_DEMO:${framework}:${index}]]</p>`, div)
  }
  return out
}

// --- build ------------------------------------------------------------------

async function buildPage(file, titleOverride, blurb) {
  const raw = (await readFile(path.join(SRC, file), 'utf8')).replace(/\r\n/g, '\n')

  const h1 = /^#\s+(.*)$/m.exec(raw)?.[1] ?? ''
  let num = ''
  let title = titleOverride ?? h1
  if (!titleOverride && h1.includes('·')) {
    const [left, right] = h1.split('·')
    num = left.trim()
    title = right.trim()
  }

  const slug = /^(\d+)-(.+)\.md$/.exec(file)?.[2] ?? ''
  const body = rewriteLinks(stripLeadingH1(raw))
  const items = groupSections(parseSections(expandPackagePlaceholders(body)))
  const marked = toMarkedMarkdown(items, file)
  const html = replaceMarkers(injectLiveDemos(marked, String(await processor.process(marked))))

  if (/\[\[(FW_|LIVE_DEMO)/.test(html)) throw new Error(`${file}: a marker was left in the HTML`)
  const todo = items.flatMap((i) => (i.type === 'group' ? i.sections.filter(isTodo).map((s) => s.fw) : []))

  const parts = toMcpParts(marked)
  if (/\[\[(FW_|LIVE_DEMO)/.test(JSON.stringify(parts))) throw new Error(`${file}: a marker was left in the MCP docs`)

  return {
    page: { num, slug, title, blurb: blurb ?? '', html, toc: extractToc(marked) },
    mcp: { slug: slug || 'overview', title, blurb: blurb ?? '', parts },
    todo,
  }
}

async function main() {
  const files = (await readdir(SRC)).filter((f) => f.endsWith('.md'))
  const readme = await readFile(path.join(SRC, 'README.md'), 'utf8')
  const blurbs = parseBlurbs(readme)

  const todo = {}
  const { page: overview, mcp: overviewMcp, todo: t0 } = await buildPage('README.md', 'Overview', 'Start here — the EliteGrid manual')
  if (t0.length) todo['README.md'] = t0

  const chapters = []
  const mcpPages = [overviewMcp]
  for (const file of files.filter((f) => /^\d+-/.test(f)).sort()) {
    const slug = /^\d+-(.+)\.md$/.exec(file)[1]
    const { page, mcp, todo: t } = await buildPage(file, null, blurbs[slug])
    chapters.push(page)
    // How to connect the MCP server is no use to an assistant already connected,
    // and its sample questions would match real ones in search.
    if (slug !== 'ai-assistants') mcpPages.push(mcp)
    if (t.length) todo[file] = t
  }

  await writeFile(OUT_FILE, JSON.stringify({ frameworks: FRAMEWORKS, overview, chapters }, null, 2) + '\n', 'utf8')
  console.log(`Wrote ${OUT_FILE}: overview + ${chapters.length} chapters`)
  await mkdir(path.dirname(MCP_FILE), { recursive: true })
  await writeFile(MCP_FILE, JSON.stringify({ version: DOCS_VERSION, pages: mcpPages }, null, 1) + '\n', 'utf8')
  console.log(`Wrote ${MCP_FILE}`)
  const left = Object.entries(todo)
  if (left.length) {
    console.log(`  sections still TODO (shown as the vanilla example where possible):`)
    for (const [file, fws] of left) {
      const counts = KEYS.map((k) => [k, fws.filter((f) => f === k).length]).filter(([, n]) => n)
      console.log(`    ${file}: ${counts.map(([k, n]) => `${k} ${n}`).join(', ')}`)
    }
  }
}

main().catch((err) => {
  console.error(err)
  process.exit(1)
})
