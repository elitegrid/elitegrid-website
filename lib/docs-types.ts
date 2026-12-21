export interface TocItem {
  depth: 2 | 3
  text: string
  id: string
  /** Set when the heading sits inside one framework's section. */
  fw?: string
}

export interface DocPage {
  num: string
  slug: string
  title: string
  blurb: string
  html: string
  toc: TocItem[]
}

export interface Framework {
  key: string
  label: string
}

export interface DocsContent {
  frameworks: Framework[]
  overview: DocPage
  chapters: DocPage[]
}
