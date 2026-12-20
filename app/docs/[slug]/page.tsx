import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import Link from 'next/link'
import { chapters, getChapter, getChapterNeighbors, getGroupLabel } from '@/lib/docs'
import DocsToc from '@/components/docs/DocsToc'
import DocsProse from '@/components/docs/DocsProse'
import DocsHelpful from '@/components/docs/DocsHelpful'
import { pageMetadata } from '@/lib/seo'
import BreadcrumbJsonLd from '@/components/BreadcrumbJsonLd'

export async function generateStaticParams() {
  return chapters.map((c) => ({ slug: c.slug }))
}

// A slug that is not a chapter is a 404, not an on-demand render.
export const dynamicParams = false

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const chapter = getChapter(slug)
  if (!chapter) return {}
  return pageMetadata({
    title: `${chapter.title} | EliteGrid Data Grid Docs`,
    description: `${chapter.blurb}. Examples in React, Vue, Svelte, Angular and vanilla JavaScript.`,
    path: `/docs/${slug}`,
  })
}

export default async function DocsChapterPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const chapter = getChapter(slug)
  if (!chapter) notFound()

  const { prev, next } = getChapterNeighbors(slug)

  return (
    <div className="flex min-w-0">
      <BreadcrumbJsonLd
        items={[
          { name: 'Docs', path: '/docs' },
          { name: chapter.title, path: `/docs/${slug}` },
        ]}
      />
      <main className="flex-1 min-w-0 max-w-[740px] px-5 md:px-10 pt-8 md:pt-12 pb-[60px] md:pb-20 mx-auto xl:mx-0">
        {/* Breadcrumb */}
        <div className="flex items-center gap-1.5 text-[12.5px] text-[#a3a3a3] dark:text-[#374151] mb-6 flex-wrap">
          <Link href="/docs" className="hover:text-[#7c3aed] transition-colors">
            Docs
          </Link>
          <span className="opacity-40 text-[11px]">›</span>
          <span>{getGroupLabel(slug)}</span>
          <span className="opacity-40 text-[11px]">›</span>
          <span className="text-[#525252] dark:text-[#7a8399]">{chapter.title}</span>
        </div>

        {chapter.num && (
          <div className="font-code text-[12.5px] font-semibold text-[#7c3aed] mb-2">
            Chapter {chapter.num}
          </div>
        )}
        <h1 className="font-heading font-extrabold text-[38px] tracking-[-0.03em] leading-[1.1] text-[#18181b] dark:text-[#edf0fa] mb-3.5">
          {chapter.title}
        </h1>
        {chapter.blurb && (
          <p className="text-[17px] text-[#525252] dark:text-[#7a8399] leading-[1.7] mb-10 pb-8 border-b border-black/[0.08] dark:border-white/[0.07]">
            {chapter.blurb}
          </p>
        )}

        <DocsProse html={chapter.html} />

        {/* Prev / Next */}
        <nav className="mt-14 flex justify-between gap-4 border-t border-black/[0.08] dark:border-white/[0.07] pt-7">
          {prev ? (
            <Link
              href={`/docs/${prev.slug}`}
              className="flex-1 max-w-[48%] px-5 py-4 rounded-[10px] bg-black/[0.025] dark:bg-white/[0.025] border border-black/[0.07] dark:border-white/[0.065] transition-[border-color,background] duration-200 hover:border-[rgba(91,33,182,0.3)] hover:bg-[rgba(91,33,182,0.04)]"
            >
              <div className="text-[11px] font-semibold uppercase tracking-[0.05em] text-[#a3a3a3] dark:text-[#374151] mb-1.5">
                ← Previous
              </div>
              <div className="text-[14px] font-semibold text-[#18181b] dark:text-[#edf0fa] leading-snug">
                {prev.title}
              </div>
            </Link>
          ) : (
            <span />
          )}
          {next && (
            <Link
              href={`/docs/${next.slug}`}
              className="flex-1 max-w-[48%] text-right px-5 py-4 rounded-[10px] bg-black/[0.025] dark:bg-white/[0.025] border border-black/[0.07] dark:border-white/[0.065] transition-[border-color,background] duration-200 hover:border-[rgba(91,33,182,0.3)] hover:bg-[rgba(91,33,182,0.04)]"
            >
              <div className="text-[11px] font-semibold uppercase tracking-[0.05em] text-[#a3a3a3] dark:text-[#374151] mb-1.5">
                Next →
              </div>
              <div className="text-[14px] font-semibold text-[#18181b] dark:text-[#edf0fa] leading-snug">
                {next.title}
              </div>
            </Link>
          )}
        </nav>

        <DocsHelpful />
      </main>

      <DocsToc items={chapter.toc} editHref="https://github.com/elitegrid" />
    </div>
  )
}
