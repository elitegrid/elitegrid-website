'use client'

import { useEffect } from 'react'
import { usePathname } from 'next/navigation'

export const FW_STORAGE_KEY = 'eg-fw'

/**
 * Keeps the site-wide framework choice. The choice lives on <html data-fw>,
 * set before first paint by the inline script in app/layout.tsx, and CSS in
 * globals.css shows only the matching `[data-fw-only]` sections. This
 * component only handles clicks on any `[data-fw-tab]` button (the sidebar
 * and every tab row in the page) and keeps aria-pressed in step.
 */
function sync(keys: string[]) {
  const current = document.documentElement.dataset.fw ?? keys[0]
  document.querySelectorAll<HTMLElement>('[data-fw-tab]').forEach((b) => {
    b.setAttribute('aria-pressed', String(b.dataset.fwTab === current))
  })
}

export default function DocsFramework({ keys }: { keys: string[] }) {
  const pathname = usePathname()

  // A client navigation renders new tab rows; give them their state.
  useEffect(() => sync(keys), [keys, pathname])

  useEffect(() => {
    const html = document.documentElement

    const onClick = (e: MouseEvent) => {
      const btn = (e.target as Element | null)?.closest<HTMLElement>('[data-fw-tab]')
      const fw = btn?.dataset.fwTab
      if (!btn || !fw || !keys.includes(fw)) return
      // Keep the tab row the reader clicked at the same spot on screen:
      // switching changes the height of every section above it. The clicked
      // button lives in the section that is about to be hidden, so the anchor
      // afterwards is the matching tab row (same code block index) in the
      // section that is about to show.
      const top = btn.getBoundingClientRect().top
      const group = btn.closest('.fw-group')
      const section = btn.closest('[data-fw-only]')
      const rows = section ? [...section.querySelectorAll('.fw-tabs')] : []
      const index = rows.indexOf(btn.closest('.fw-tabs')!)

      html.dataset.fw = fw
      try {
        localStorage.setItem(FW_STORAGE_KEY, fw)
      } catch {
        // Private mode: the choice lasts for this page only.
      }
      sync(keys)

      let anchor: Element = btn
      if (group && index >= 0) {
        const next = group.querySelector(`:scope > [data-fw-only="${fw}"]`)
        const nextRows = next ? next.querySelectorAll('.fw-tabs') : []
        anchor = nextRows[Math.min(index, nextRows.length - 1)] ?? next ?? group
      }
      // Absolute, from a fresh measurement, so it stays right even if the
      // browser's own scroll anchoring already moved the page.
      window.scrollTo({ top: window.scrollY + anchor.getBoundingClientRect().top - top, behavior: 'instant' })
    }

    document.addEventListener('click', onClick)
    return () => document.removeEventListener('click', onClick)
  }, [keys])

  return null
}
