import raw from './docs-content.json'
import type { DocPage, DocsContent, Framework, TocItem } from './docs-types'

export type { DocPage, Framework, TocItem }

// One page per topic for every framework; see scripts/generate-docs.mjs.
const docs = raw as DocsContent

export const frameworks: Framework[] = docs.frameworks
export const overview: DocPage = docs.overview
export const chapters: DocPage[] = docs.chapters

export function getChapter(slug: string): DocPage | undefined {
  return chapters.find((c) => c.slug === slug)
}

/**
 * Previous/next chapters within a framework, for footer navigation.
 *
 * Ordered by `CHAPTER_GROUPS` — the same order the sidebar shows — not by the
 * generated `chapters` array, which follows the source filenames. The two used
 * to be the same sequence; they stopped being so once a chapter needed to sit
 * somewhere other than where its file number put it, and footer links that
 * disagree with the sidebar are worse than either order on its own.
 */
export function getChapterNeighbors(slug: string): { prev: DocPage | null; next: DocPage | null } {
  const ordered = getGroupedChapters().flatMap((g) => g.chapters)
  const i = ordered.findIndex((c) => c.slug === slug)
  if (i === -1) return { prev: null, next: null }
  return {
    prev: i > 0 ? ordered[i - 1] : null,
    next: i < ordered.length - 1 ? ordered[i + 1] : null,
  }
}

/**
 * Sidebar/breadcrumb grouping — purely presentational, mirrors the section
 * headers in the approved docs mock (`design docs/EliteGrid Docs.dc.html`).
 * Chapter slugs are shared across every framework manual.
 */
export const CHAPTER_GROUPS: { label: string; slugs: string[] }[] = [
  // `modules` sits second deliberately: nothing else in the manual works as
  // written until the reader knows which features are opt-in. Its source file
  // is numbered last (17-modules.md) so that adding it did not renumber the
  // other sixteen chapters and the ~145 "Chapter NN" cross-references in them.
  { label: 'Getting Started', slugs: ['getting-started', 'modules', 'columns'] },
  {
    label: 'Core Features',
    slugs: ['sorting', 'filtering', 'pagination', 'selection', 'editing', 'formatting-values'],
  },
  { label: 'Rows & Grouping', slugs: ['grouping', 'row-features'] },
  {
    label: 'Appearance & Data',
    slugs: ['appearance', 'export', 'printing', 'aligned-grids', 'menus-and-clipboard', 'live-data'],
  },
  {
    label: 'Advanced',
    slugs: [
      'events',
      'grid-api',
      'localization-and-state',
      'accessibility',
      'performance',
    ],
  },
  { label: 'Reference', slugs: ['full-example', 'glossary', 'ai-assistants'] },
]

/** Groups the chapters for the sidebar, in `CHAPTER_GROUPS` order. */
export function getGroupedChapters() {
  const bySlug = new Map(chapters.map((c) => [c.slug, c]))
  const used = new Set<string>()
  const groups = CHAPTER_GROUPS.map((g) => ({
    label: g.label,
    chapters: g.slugs
      .map((s) => {
        used.add(s)
        return bySlug.get(s)
      })
      .filter((c): c is DocPage => Boolean(c)),
  })).filter((g) => g.chapters.length > 0)

  const rest = chapters.filter((c) => !used.has(c.slug))
  if (rest.length > 0) groups.push({ label: 'More', chapters: rest })
  return groups
}

/** The group label a given chapter slug belongs to — used for breadcrumbs. */
export function getGroupLabel(slug: string): string {
  return CHAPTER_GROUPS.find((g) => g.slugs.includes(slug))?.label ?? 'Docs'
}
