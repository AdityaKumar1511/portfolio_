'use client'

import { useEffect, useRef } from 'react'
import { usePathname } from 'next/navigation'
import gsap from 'gsap'

/**
 * Plays a crisp Monument-style polygon curtain reveal when navigating between routes
 * (e.g. Home <-> /projects/[slug]) without blocking initial load or Next.js Link prefetching.
 */
export default function RouteTransition() {
  const pathname = usePathname()
  const firstRender = useRef(true)
  const curtainRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false
      return
    }

    const curtain = curtainRef.current
    if (!curtain) return

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduced) return

    gsap.killTweensOf(curtain)
    gsap.fromTo(
      curtain,
      {
        display: 'block',
        clipPath: 'polygon(0% 0%, 100% 0%, 100% 100%, 72% 96%, 35% 100%, 0% 94%)',
      },
      {
        clipPath: 'polygon(0% 0%, 100% 0%, 100% 0%, 72% 0%, 35% 0%, 0% 0%)',
        duration: 0.6,
        ease: 'power4.inOut',
        onComplete: () => {
          gsap.set(curtain, { display: 'none' })
        },
      }
    )
  }, [pathname])

  return (
    <div
      ref={curtainRef}
      aria-hidden="true"
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 8500,
        display: 'none',
        pointerEvents: 'none',
        background: 'var(--flamingo)',
        willChange: 'clip-path',
      }}
    />
  )
}
