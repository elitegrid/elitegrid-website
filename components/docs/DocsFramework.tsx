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
      // Keep the clicked tab row where it is: switching changes the height
      // of every section above it.
      const top = btn.getBoundingClientRect().top
      html.dataset.fw = fw
      try {
        localStorage.setItem(FW_STORAGE_KEY, fw)
      } catch {
        // Private mode: the choice lasts for this page only.
      }
      sync(keys)
      window.scrollBy(0, btn.getBoundingClientRect().top - top)
    }

    document.addEventListener('click', onClick)
    return () => document.removeEventListener('click', onClick)
  }, [keys])

  return null
}
