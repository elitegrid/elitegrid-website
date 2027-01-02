import { overview, chapters } from '@/lib/docs'
import { DEMOS } from '@/lib/demos/meta'
import { DEMO_SOURCES } from '@/lib/demos/sources'
import { FAQ } from '@/lib/faq'
import { SITE_URL } from '@/lib/seo'

/**
 * /llms.txt — a plain-text map of the site for language models.
 *
 * An honest note on what this is worth. The crawler documentation from
 * OpenAI, Anthropic and Google does not mention llms.txt, and Google has
 * said it ignores it; adoption across the top 1,000 sites sits under 10%.
 * No citation lift has been demonstrated. It is here because this site is
 * 25 documentation chapters deep and the file costs nothing to GENERATE —
 * it is built from the same index that renders the docs, so it
 * cannot drift the way a hand-written copy would. If it turns out to be
 * worthless, deleting it costs one file.
 *
 * Crawler ACCESS is governed by robots.txt, not by this file.
 */
export const dynamic = 'force-static'

export function GET() {
  const lines: string[] = [
    '# EliteGrid',
    '',
    '> A free-to-use TypeScript data grid library for React, Vue, Svelte, Angular',
    '> and plain JavaScript.',
    '> Row grouping with aggregation, column virtualization, cell editors,',
    '> filtering, clipboard copy, detail rows and localization — behind a',
    '> grouped config API, with zero runtime dependencies and WCAG 2.1 AA',
    '> accessibility.',
    '',
    'Key facts, each measured rather than asserted:',
    '',
    '- 110 kB gzipped with every module registered; 77 kB with none (React adapter).',
    '- Zero runtime dependencies.',
    '- Sorting 100,000 rows takes about 35 ms in benchmark conditions.',
    '- Rows and columns are both virtualized; scrolling holds 60 fps.',
    '- Everything on npm today is free to use, including in commercial apps: row',
    '  grouping with aggregation, the set filter, clipboard copy and row expansion.',
    '  EliteGrid Pro, coming soon, adds range selection with a fill handle,',
    '  clipboard paste, nested master/detail grids, tool panels and styled Excel',
    '  export. EliteGrid is free to use but not open source.',
    '- Five adapters on one engine: React 18 and 19, Vue 3, Svelte 5.57+, Angular 18+,',
    '  vanilla JS.',
    '',
    '## Questions and answers',
    '',
  ]

  for (const item of FAQ) {
    lines.push(`### ${item.q}`, '', item.a, '')
  }

  lines.push(
    '## Documentation',
    '',
    'One page per topic. Every page holds the React, Vue, Svelte, Angular and vanilla JS versions of its examples.',
    '',
    `- [Overview](${SITE_URL}/docs): ${overview.blurb}`
  )
  for (const chapter of chapters) {
    lines.push(`- [${chapter.title}](${SITE_URL}/docs/${chapter.slug}): ${chapter.blurb}`)
  }
  lines.push('')

  lines.push('## Live demos', '')
  for (const demo of DEMOS.filter((d) => DEMO_SOURCES[d.slug])) {
    lines.push(`- [${demo.title}](${SITE_URL}/demos/${demo.slug}): ${demo.blurb}`)
  }

  lines.push(
    '',
    '## Other',
    '',
    `- [Playground](${SITE_URL}/playground): edit React, Vue, Svelte, Angular or vanilla code and see the grid render live.`,
    '- [npm](https://npmjs.com/package/@elitegrid/react): @elitegrid/react, @elitegrid/vue, @elitegrid/svelte, @elitegrid/angular, @elitegrid/vanilla.',
    '- [GitHub](https://github.com/elitegrid)',
    ''
  )

  return new Response(lines.join('\n'), {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, max-age=3600',
    },
  })
}
