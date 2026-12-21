'use client'

import { usePathname } from 'next/navigation'
import dynamic from 'next/dynamic'
import { useEffect, useState } from 'react'

// Loaded on first visit only. A static import put the playground and the
// Monaco editor (~850 kB from jsdelivr) into every page of the site, because
// this component sits in the root layout.
const PlaygroundPage = dynamic(() => import('./page').then((m) => m.PlaygroundPage))

export default function KeepAlivePlayground() {
  const pathname = usePathname()
  const isPlayground = pathname === '/playground'
  // Track whether we've ever mounted — don't render at all until the user
  // first visits /playground, so the home page stays lightweight.
  const [hasVisited, setHasVisited] = useState(isPlayground)

  useEffect(() => {
    if (isPlayground) setHasVisited(true)
  }, [isPlayground])

  if (!hasVisited) return null

  return (
    <div
      style={{
        position: 'fixed', inset: 0, zIndex: 50,
        display: 'flex', flexDirection: 'column',
        background: 'var(--pg-bg)',
        // visibility:hidden keeps Monaco's DOM layout intact (it retains its
        // calculated dimensions). display:none removes the element from layout —
        // Monaco measures a 0-size container and re-triggers loading on re-show.
        visibility: isPlayground ? 'visible' : 'hidden',
        // Children with `transition: all` animate the inherited visibility
        // change, so they stay visible for their whole duration. Opacity is
        // not inherited and hides the whole subtree on the same frame.
        opacity: isPlayground ? 1 : 0,
        pointerEvents: isPlayground ? 'auto' : 'none',
      }}
      aria-hidden={!isPlayground}
    >
      <PlaygroundPage />
    </div>
  )
}
