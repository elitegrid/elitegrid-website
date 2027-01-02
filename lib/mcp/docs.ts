import v0_3_0 from './docs-0.3.0.json'
import v0_4_0 from './docs-0.4.0.json'
import { SITE_URL } from '../seo'

/**
 * Lookup over the docs snapshots, for the MCP server in app/mcp/route.ts.
 * The snapshots are written by `npm run docs:build`, one per release.
 */

export const FRAMEWORKS = ['react', 'vue', 'svelte', 'angular', 'vanilla'] as const
export type Framework = (typeof FRAMEWORKS)[number]

interface Snapshot {
  version: string
  pages: { slug: string; title: string; blurb: string; parts: (string | Partial<Record<Framework, string>>)[] }[]
}

interface Section {
  slug: string
  pageTitle: string
  heading: string
  /** 1 for the text above the first heading, then 2 to 4. */
  depth: number
  body: string
  /** The page's one-line summary, on the text above the first heading only. */
  blurb?: string
}

/** Newest first: the first one answers when no version matches. */
const SNAPSHOTS = [v0_4_0, v0_3_0] as Snapshot[]
const LATEST = SNAPSHOTS[0]

// --- version ----------------------------------------------------------------

const UPGRADE_FROM_0_1 =
  'Upgrade from 0.1.x: features became opt-in modules in 0.2.0. Import `AllModules` from the adapter package and add ' +
  '`modules: [AllModules]` to `createGrid`; without it the grid renders rows but does not sort, filter, page, select, edit or export.'

/** The snapshot for an installed version, and a line saying what it covers. */
function pickSnapshot(version: string | undefined, fw: Framework): { snapshot: Snapshot; note: string } {
  const pkg = `node_modules/@elitegrid/${fw}/package.json`
  const m = /(\d+)\.(\d+)/.exec(version ?? '')
  if (!m) {
    const why = version ? `"${version}" is not a version number` : 'No version was given'
    return {
      snapshot: LATEST,
      note: `These docs are for EliteGrid ${LATEST.version}, the latest release. ${why}; the installed one is in ${pkg}.`,
    }
  }
  const [major, minor] = [Number(m[1]), Number(m[2])]
  const same = SNAPSHOTS.find((s) => s.version.startsWith(`${major}.${minor}.`))
  if (same) return { snapshot: same, note: `These docs are for EliteGrid ${same.version}.` }

  const [latestMajor, latestMinor] = LATEST.version.split('.').map(Number)
  const newer = major > latestMajor || (major === latestMajor && minor > latestMinor)
  const lines = [
    `WARNING: the project has EliteGrid ${version}, but these docs are for ${LATEST.version}. Some options may differ.`,
  ]
  if (!newer) lines.push(`Upgrading @elitegrid/${fw} to ${LATEST.version} is recommended.`)
  if (major === 0 && minor < 2) lines.push(UPGRADE_FROM_0_1)
  return { snapshot: LATEST, note: lines.join(' ') }
}

// --- sections ---------------------------------------------------------------

const cache = new Map<string, Section[]>()

/** Every section of the manual as one framework's reader sees it. */
function sectionsFor(snapshot: Snapshot, fw: Framework): Section[] {
  const key = `${snapshot.version}:${fw}`
  const hit = cache.get(key)
  if (hit) return hit

  const out: Section[] = []
  for (const page of snapshot.pages) {
    const md = page.parts
      .map((p) => (typeof p === 'string' ? p : (p[fw] ?? '')))
      .filter(Boolean)
      .join('\n\n')
      .replaceAll('](/', `](${SITE_URL}/`)
    let current: Section = { slug: page.slug, pageTitle: page.title, heading: page.title, depth: 1, body: '', blurb: page.blurb }
    out.push(current)
    let inFence = false
    for (const line of md.split('\n')) {
      if (/^\s*```/.test(line)) inFence = !inFence
      const h = inFence ? null : /^(#{2,4})\s+(.*)$/.exec(line)
      if (h) {
        current = {
          slug: page.slug,
          pageTitle: page.title,
          heading: h[2].replace(/[`*]/g, '').trim(),
          depth: h[1].length,
          body: '',
        }
        out.push(current)
      } else if (line !== '---') {
        current.body += line + '\n'
      }
    }
  }
  for (const s of out) s.body = s.body.trim()
  cache.set(key, out)
  return out
}

const render = (s: Section) => `${'#'.repeat(s.depth)} ${s.heading}\n\n${s.body}`.trim()

// --- search -----------------------------------------------------------------

const STOP = new Set(
  'a an and are be can do does for from how i in is it my of on or the to use using what when where with elitegrid grid'.split(' ')
)

/** Lowercase words, camelCase split, with plural, -ing, -ed and final -e removed. */
function words(text: string): string[] {
  return text
    .replace(/([a-z])([A-Z])/g, '$1 $2')
    .toLowerCase()
    .split(/[^a-z0-9]+/)
    .filter((w) => w && !STOP.has(w))
    .map((w) => (w.length > 4 ? w.replace(/(ing|ed|es|s|e)$/, '') : w.replace(/s$/, '')))
}

// ponytail: scans ~400 sections per query, a few ms. Build an index if the manual grows tenfold.
function rank(sections: Section[], query: string): { hits: Section[]; missing: string[] } {
  // Stem to the word as typed, so a miss can be reported in the caller's words.
  const terms = new Map(query.split(/[^A-Za-z0-9]+/).flatMap((w) => words(w).map((stem) => [stem, w] as const)))
  const missing: string[] = []
  const docs = sections.map((s) => ({
    s,
    heading: new Set(words(`${s.heading} ${s.blurb ?? ''}`)),
    page: new Set(words(`${s.pageTitle} ${s.slug}`)),
    body: words(s.body),
  }))
  const scores = docs.map(() => 0)
  for (const [t, typed] of terms) {
    const counts = docs.map((d) => d.body.filter((w) => w === t).length)
    const found = docs.filter((d, i) => counts[i] || d.heading.has(t) || d.page.has(t)).length
    if (!found) {
      missing.push(typed)
      continue
    }
    const rarity = Math.log(1 + docs.length / found)
    docs.forEach((d, i) => {
      // Repeats count for less, and a long section must repeat a word more to score the same.
      const inBody = counts[i] / (counts[i] + 1 + d.body.length / 200)
      scores[i] += rarity * (inBody + (d.heading.has(t) ? 2 : 0) + (d.page.has(t) ? 1 : 0))
    })
  }
  const hits = docs
    .map((d, i) => ({ s: d.s, score: scores[i] }))
    .filter((x) => x.score > 0)
    .sort((a, b) => b.score - a.score)
    .map((x) => x.s)
  return { hits, missing }
}

// --- the three tools --------------------------------------------------------

export interface Answer {
  text: string
  isError?: boolean
}

const MODULE_RULE =
  'Every feature needs its module in `modules: [...]`; without it the feature silently does nothing. ' +
  '`AllModules` covers every feature except infinite scroll.'

const answer = (note: string, body: string): Answer => ({ text: `${note}\n${MODULE_RULE}\n\n${body}` })

const pageUrl = (slug: string) => `${SITE_URL}/docs${slug === 'overview' ? '' : `/${slug}`}`

function pageList(snapshot: Snapshot): string {
  return snapshot.pages.map((p) => `- ${p.slug}: ${p.blurb || p.title}`).join('\n')
}

export function searchDocs(query: string, fw: Framework, version?: string): Answer {
  const { snapshot, note } = pickSnapshot(version, fw)
  const { hits: all, missing } = rank(sectionsFor(snapshot, fw), query)
  const hits = all.slice(0, 6)
  if (!hits.length) return answer(note, `Nothing in the docs matches "${query}". Pages:\n${pageList(snapshot)}`)
  const list = hits.map((s) => {
    const prose = s.body.replace(/```[\s\S]*?```/g, '').trim()
    const start = (prose || s.body.replace(/^```.*$/gm, '')).replace(/\s+/g, ' ').trim()
    return `- page: ${s.slug} | section: ${s.heading}\n  ${start.length > 220 ? start.slice(0, 220) + '…' : start}`
  })
  // Without this, a feature this release does not have looks like a poor search.
  const gap = missing.length
    ? `\n\nNot in the ${snapshot.version} docs at all: ${missing.join(', ')}. If that is the feature you need, this release may not have it.`
    : ''
  return answer(note, list.join('\n') + gap)
}

export function getDocPage(page: string, section: string | undefined, fw: Framework, version?: string): Answer {
  const { snapshot, note } = pickSnapshot(version, fw)
  const slug = page.trim().toLowerCase()
  const all = sectionsFor(snapshot, fw).filter((s) => s.slug === slug)
  if (!all.length) return { text: `There is no page "${page}". Pages:\n${pageList(snapshot)}`, isError: true }

  const outline = all.slice(1).map((s) => `${'  '.repeat(s.depth - 2)}- ${s.heading}`).join('\n')
  if (!section) {
    return answer(note, `${render(all[0])}\n\nSections on this page:\n${outline}\n\nSource: ${pageUrl(slug)}`)
  }

  const want = words(section).join(' ')
  let at = all.findIndex((s) => words(s.heading).join(' ') === want)
  if (at < 0 && want) at = all.findIndex((s) => words(s.heading).join(' ').includes(want))
  if (at < 0) return { text: `"${slug}" has no section "${section}". Sections:\n${outline}`, isError: true }

  // The section and everything nested under it. The text above the first
  // heading is depth 1 but owns only itself.
  let end = at + 1
  if (at > 0) while (end < all.length && all[end].depth > all[at].depth) end++
  return answer(note, `${all.slice(at, end).map(render).join('\n\n')}\n\nSource: ${pageUrl(slug)}`)
}

/** The longest code block that builds a grid with a module list, one with its imports first. */
function longestExample(sections: Section[]): { section: Section; code: string } | undefined {
  let best: { section: Section; code: string } | undefined
  const size = (code: string) => code.length + (/^\s*import /m.test(code) ? 1e6 : 0)
  for (const section of sections) {
    for (const [code] of section.body.matchAll(/^```[\s\S]*?^```$/gm)) {
      if (/\bmodules:/.test(code) && /\bcolumns\b/.test(code) && (!best || size(code) > size(best.code))) best = { section, code }
    }
  }
  return best
}

export function getExample(topic: string, fw: Framework, version?: string): Answer {
  const { snapshot, note } = pickSnapshot(version, fw)
  const all = sectionsFor(snapshot, fw)
  const named = topic.trim().toLowerCase()
  const slugs = [...new Set([named, ...rank(all, topic).hits.slice(0, 6).map((s) => s.slug)])]
  for (const slug of slugs) {
    const best = longestExample(all.filter((s) => s.slug === slug))
    if (!best) continue
    const partial = /^\s*import /m.test(best.code)
      ? ''
      : `\n\nThis example leaves out the setup. Import \`createGrid\`, the modules and the stylesheet from @elitegrid/${fw}; the getting-started example shows a whole file.`
    return answer(note, `${render(best.section)}${partial}\n\nSource: ${pageUrl(slug)}`)
  }
  return { text: `There is no example for "${topic}". Pages to try:\n${pageList(snapshot)}`, isError: true }
}
