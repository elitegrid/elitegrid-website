// Checks the MCP server end to end, through the official client.
//
//   npm run mcp:verify                              the site on localhost:3000
//   npm run mcp:verify -- https://elitegrid.dev/mcp any other address
//
// The site must be running. Each question below is one a developer would ask,
// with the page and section the answer has to come from.

import { Client, StreamableHTTPClientTransport } from '@modelcontextprotocol/client'

const url = new URL(process.argv[2] ?? 'http://localhost:3000/mcp')
const FRAMEWORKS = ['react', 'vue', 'svelte', 'angular', 'vanilla']

let failed = 0
function check(name, ok, detail = '') {
  if (!ok) failed++
  if (!ok) console.log(`FAIL ${name}${detail ? `\n     ${String(detail).slice(0, 600).replaceAll('\n', '\n     ')}` : ''}`)
}

// 'legacy' is the 2025 protocol, which most installed AI tools still speak.
for (const mode of ['legacy', 'auto']) {
  const client = new Client({ name: 'verify-mcp', version: '1.0.0' }, { versionNegotiation: { mode } })
  await client.connect(new StreamableHTTPClientTransport(url))
  const { tools } = await client.listTools()
  check(`${mode}: lists the three tools`, tools.map((t) => t.name).sort().join() === 'get_doc_page,get_example,search_docs')
  // Anthropic's directory rejects a tool without these.
  for (const t of tools) check(`${mode}: ${t.name} has title and readOnlyHint`, t.title && t.annotations?.readOnlyHint === true)
  await client.close()
}

const client = new Client({ name: 'verify-mcp', version: '1.0.0' })
await client.connect(new StreamableHTTPClientTransport(url))
const call = async (name, args) => {
  const r = await client.callTool({ name, arguments: args })
  return { text: r.content[0].text, isError: r.isError === true }
}

// --- search: the right section is in the results ---
const QUESTIONS = [
  ['disable sorting on one column', 'sorting', 'Disable sorting for one column'],
  ['how do I sort by two columns', 'sorting', 'Multi-column sorting'],
  ['freeze a column on the left', 'columns', 'Pinning (frozen columns)'],
  ['custom cell renderer', 'columns', 'Custom cell content with cellRenderer'],
  ['hide a column', 'columns', 'Hiding a column'],
  ['group rows with a total', 'grouping', ''],
  ['install elitegrid', 'getting-started', 'Step 1'],
  ['which modules do I need', 'modules', 'The modules you can register'],
  ['clicking the header does nothing, no sort arrow', 'modules', 'When you forget one'],
  ['export selected rows to csv', 'export', 'Example — an "Export selected" button'],
  ['custom comparator', 'sorting', 'Custom sort with a comparator'],
  ['infinite scroll', 'live-data', ''],
  ['dark theme', 'appearance', ''],
  ['validate an edited cell', 'editing', ''],
  ['change page size', 'pagination', ''],
  ['select rows with checkboxes', 'selection', ''],
  ['translate the text to another language', 'localization-and-state', ''],
  ['right click context menu', 'menus-and-clipboard', ''],
  ['expand a row to show details', 'row-features', ''],
  ['print the whole table', 'printing', ''],
  ['undo an edit', 'editing', 'Undo and redo'],
  ['load one page at a time from the server', 'pagination', 'Server-side pagination'],
  ['merge cells with the same value', 'columns', ''],
  ['let users drag columns to reorder them', 'columns', 'Letting users move columns'],
  ['keep two grids aligned', 'aligned-grids', ''],
  ['filter rows from a switch outside the grid', 'filtering', 'Filtering from outside the grid'],
  ['add a column to an existing grid', 'columns', ''],
]
for (const [query, page, section] of QUESTIONS) {
  const { text } = await call('search_docs', { query, framework: 'react', version: '0.4.0' })
  check(`search "${query}" finds ${page} / ${section || '(any)'}`, text.includes(`page: ${page} | section: ${section}`), text)
}
check('search with no match lists the pages', (await call('search_docs', { query: 'zzzqqq', framework: 'react' })).text.includes('- sorting:'))

check('a feature the release lacks is reported', (await call('search_docs', { query: 'sparkline columns', framework: 'react', version: '0.4.0' })).text.includes('docs at all: sparkline.'))
check('a found query reports nothing missing', !(await call('search_docs', { query: 'disable sorting on one column', framework: 'react' })).text.includes('docs at all'))
check('a code-only section still has an extract', /section: Disable sorting for one column\n {2}\S/.test((await call('search_docs', { query: 'disable sorting on one column', framework: 'react' })).text))

// --- pages ---
const one = await call('get_doc_page', { page: 'sorting', section: 'Disable sorting for one column', framework: 'react' })
check('a section returns its code', one.text.includes('sort: { enabled: false }'), one.text)
check('a section returns only itself', !one.text.includes('comparator'), one.text)
check('a section names the module rule', one.text.includes('modules: [...]'))
const outline = await call('get_doc_page', { page: 'sorting', framework: 'react' })
check('a page without a section lists its sections', outline.text.includes('- Multi-column sorting'), outline.text)
const noPage = await call('get_doc_page', { page: 'nope', framework: 'react' })
check('an unknown page is an error that lists pages', noPage.isError && noPage.text.includes('- sorting:'))
const noSection = await call('get_doc_page', { page: 'sorting', section: 'nope', framework: 'react' })
check('an unknown section is an error that lists sections', noSection.isError && noSection.text.includes('- Multi-column sorting'))

// --- examples: the right framework, and never another one ---
for (const topic of ['sorting', 'filtering', 'pagination', 'selection', 'editing', 'getting-started', 'full-example', 'row grouping']) {
  for (const framework of FRAMEWORKS) {
    const { text, isError } = await call('get_example', { topic, framework })
    const packages = [...new Set([...text.matchAll(/@elitegrid\/(\w+)/g)].map((m) => m[1]))]
    const fallback = text.includes(`There is no `) // the docs show another framework's code, and say so
    check(`example ${topic}/${framework} has imports or says they are left out`, /^\s*import /m.test(text) || text.includes('leaves out the setup'), text)
    check(`example ${topic}/${framework}`, !isError && text.includes('modules:') && (fallback || packages.every((p) => p === framework)), `${packages}\n${text}`)
  }
}

// --- versions ---
const versioned = async (version) => (await call('search_docs', { query: 'sorting', framework: 'react', version })).text
check('same version: no warning', !(await versioned('0.4.0')).includes('WARNING'))
check('patch release and range: no warning', !(await versioned('^0.4.4')).includes('WARNING'))
check('0.3.x gets its own docs', (await versioned('0.3.0')).includes('for EliteGrid 0.3.0.'))
check('no version: says which it is for', /for EliteGrid \d+\.\d+\.\d+, the latest release/.test(await versioned(undefined)))
const old = await versioned('0.1.1')
check('0.1.x: warns and gives the module upgrade', old.includes('WARNING') && old.includes('modules: [AllModules]'), old)
const v2 = await versioned('0.2.0')
check('0.2.x: warns without the 0.1 step', v2.includes('WARNING') && !v2.includes('Upgrade from 0.1.x'), v2)
const next = await versioned('9.0.0')
check('newer than the docs: warns, no upgrade advice', next.includes('WARNING') && !next.includes('Upgrading'), next)
check('not a version: says so', (await versioned('latest')).includes('is not a version number'))

// --- bad input and size ---
const bad = await client.callTool({ name: 'search_docs', arguments: { query: 'x', framework: 'jquery' } }).catch(() => ({ isError: true }))
check('an unknown framework is refused', bad.isError === true)
let largest = 0
for (const framework of FRAMEWORKS) {
  const { text } = await call('get_doc_page', { page: 'getting-started', framework })
  largest = Math.max(largest, text.length)
}
check('a page overview stays small', largest < 12000, largest)
check('a plain GET is refused, not hung', (await fetch(url)).status === 405)

await client.close()
console.log(failed ? `${failed} check(s) failed` : `All MCP checks passed against ${url}`)
process.exit(failed ? 1 : 0)
