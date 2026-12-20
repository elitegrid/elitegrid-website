import { frameworks, overview, chapters, getGroupedChapters } from '@/lib/docs'
import DocsHeader from '@/components/docs/DocsHeader'
import DocsSidebar from '@/components/docs/DocsSidebar'
import DocsFramework from '@/components/docs/DocsFramework'

export default function DocsLayout({ children }: { children: React.ReactNode }) {
  const groups = getGroupedChapters().map((g) => ({
    label: g.label,
    chapters: g.chapters.map((c) => ({ num: c.num, slug: c.slug, title: c.title })),
  }))

  const searchEntries = [
    { slug: '', title: overview.title, blurb: overview.blurb },
    ...chapters.map((c) => ({ slug: c.slug, title: c.title, blurb: c.blurb })),
  ]

  return (
    <div className="min-h-screen bg-[#f5f4ef] dark:bg-[#09090e] text-[#18181b] dark:text-[#edf0fa] transition-colors duration-300">
      <DocsHeader entries={searchEntries} />
      <DocsFramework keys={frameworks.map((f) => f.key)} />

      <div className="flex flex-col md:flex-row pt-[60px] min-h-screen">
        {/* Sidebar — sticky rail on desktop, inline dropdown on mobile */}
        <aside className="md:w-[260px] md:shrink-0 md:sticky md:top-[60px] md:h-[calc(100vh-60px)] md:bg-white md:dark:bg-[#0c0c14] md:border-r md:border-black/[0.08] md:dark:border-white/[0.07]">
          <DocsSidebar frameworks={frameworks} groups={groups} />
        </aside>

        {/* Page content (article + right TOC rail) */}
        <div className="flex-1 min-w-0">{children}</div>
      </div>
    </div>
  )
}
