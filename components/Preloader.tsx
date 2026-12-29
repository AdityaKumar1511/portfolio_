'use client'

import { useEffect, useRef, useState } from 'react'
import { usePathname } from 'next/navigation'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const MIN_DISPLAY_MS = 750
const MAX_WAIT_MS = 4500

declare global {
  interface Window {
    __akPreloaderDone?: boolean
  }
}

function waitForImages(): Promise<void> {
  if (typeof document === 'undefined') return Promise.resolve()

  const images = Array.from(document.querySelectorAll('img')).filter((img) => {
    // Wait for hero images and any non-lazy images needed for the initial view
    const inHero = Boolean(img.closest('#hero'))
    const isEager = img.loading !== 'lazy'
    return inHero || isEager
  })

  if (images.length === 0) return Promise.resolve()

  const pending = images.map((img) => {
    if (img.complete) {
      if (img.naturalWidth > 0 && typeof img.decode === 'function') {
        return img.decode().catch(() => undefined)
      }
      return Promise.resolve()
    }

    return new Promise<void>((resolve) => {
      const done = () => {
        img.removeEventListener('load', done)
        img.removeEventListener('error', done)
        resolve()
      }
      img.addEventListener('load', done, { once: true })
      img.addEventListener('error', done, { once: true })
    })
  })

  return Promise.all(pending).then(() => undefined)
}

function waitForStreamingSections(signal: { cancelled: boolean }): Promise<void> {
  if (typeof document === 'undefined') return Promise.resolve()

  const check = () => document.querySelectorAll('[data-streaming-section]').length === 0
  if (check()) return Promise.resolve()

  return new Promise<void>((resolve) => {
    const observer = new MutationObserver(() => {
      if (signal.cancelled || check()) {
        observer.disconnect()
        resolve()
      }
    })

    observer.observe(document.body, {
      childList: true,
      subtree: true,
    })

    const interval = window.setInterval(() => {
      if (signal.cancelled || check()) {
        window.clearInterval(interval)
        observer.disconnect()
        resolve()
      }
    }, 80)
  })
}

export default function Preloader() {
  const pathname = usePathname()
  // Render immediately on SSR for the home page only so the orange curtain
  // is the very first painted frame. Case study routes open directly.
  const [visible, setVisible] = useState(() => pathname === '/')
  const [percent, setPercent] = useState(0)
  const rootRef = useRef<HTMLDivElement>(null)
  const bgRef = useRef<HTMLDivElement>(null)
  const contentRef = useRef<HTMLDivElement>(null)
  const startedRef = useRef(false)
  const revealTriggeredRef = useRef(false)

  useEffect(() => {
    if (!visible || startedRef.current) return
    startedRef.current = true

    const root = rootRef.current
    const bg = bgRef.current
    const content = contentRef.current
    if (!root || !bg || !content) return

    const finishRevealEvent = () => {
      if (revealTriggeredRef.current) return
      revealTriggeredRef.current = true
      window.__akPreloaderDone = true
      document.documentElement.dataset.preloader = 'revealing'
      window.dispatchEvent(new CustomEvent('ak:preloader-reveal'))
    }

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduced) {
      finishRevealEvent()
      document.documentElement.dataset.preloader = 'done'
      const frame = requestAnimationFrame(() => setVisible(false))
      return () => {
        cancelAnimationFrame(frame)
        startedRef.current = false
      }
    }

    document.documentElement.dataset.preloader = 'loading'

    const hasHash = Boolean(window.location.hash)
    const prevHtmlOverflow = document.documentElement.style.overflow
    if (!hasHash) {
      document.documentElement.style.overflow = 'hidden'
    }

    const restoreScroll = () => {
      if (!hasHash) {
        document.documentElement.style.overflow = prevHtmlOverflow
      }
    }

    const points = { y1: 1, y2: 1, y3: 1, y4: 1, y5: 1 }
    const applyPolygon = () => {
      bg.style.setProperty('--y1', points.y1.toFixed(4))
      bg.style.setProperty('--y2', points.y2.toFixed(4))
      bg.style.setProperty('--y3', points.y3.toFixed(4))
      bg.style.setProperty('--y4', points.y4.toFixed(4))
      bg.style.setProperty('--y5', points.y5.toFixed(4))
    }
    applyPolygon()

    const signal = { cancelled: false }
    const startTime = performance.now()
    let rafId = 0
    let maxTimerId = 0
    let tl: gsap.core.Timeline | null = null
    let displayValue = 0
    let lastShown = -1
    let isReady = false
    let opening = false

    const milestones = {
      dom: false,
      fonts: false,
      images: false,
      streams: false,
      load: false,
    }

    const computeTarget = () => {
      if (isReady) return 100
      let score = 14
      if (milestones.dom) score += 18
      if (milestones.fonts) score += 20
      if (milestones.images) score += 20
      if (milestones.streams) score += 12
      if (milestones.load) score += 8
      // Never hit 100% until all tracked checks finish (or max timeout fires)
      return Math.min(score, 92)
    }

    const checkAllReady = () => {
      if (
        milestones.dom &&
        milestones.fonts &&
        milestones.images &&
        milestones.streams &&
        milestones.load
      ) {
        isReady = true
      }
    }

    const startCurtainOpen = () => {
      if (opening || signal.cancelled) return
      opening = true

      // Ensure 100% is clearly displayed for a crisp beat before lifting
      setPercent(100)

      tl = gsap.timeline({
        onComplete: () => {
          if (signal.cancelled) return
          restoreScroll()
          document.documentElement.dataset.preloader = 'done'
          ScrollTrigger.refresh()
          setVisible(false)
        },
      })

      tl.to({}, { duration: 0.14 })
        .to(content, {
          opacity: 0,
          y: -20,
          duration: 0.28,
          ease: 'power3.in',
        })
        .add(() => {
          if (signal.cancelled) return
          root.style.pointerEvents = 'none'
          finishRevealEvent()
        }, '-=0.06')
        .to(
          points,
          {
            y2: 0.72,
            y4: 0.64,
            duration: 0.24,
            ease: 'power2.in',
            onUpdate: applyPolygon,
          },
          '<+=0.02'
        )
        .to(
          points,
          {
            y1: 0,
            y2: 0,
            y3: 0,
            y4: 0,
            y5: 0,
            duration: 0.62,
            ease: 'power4.inOut',
            onUpdate: applyPolygon,
          },
          '-=0.14'
        )
    }

    const tick = (now: number) => {
      if (signal.cancelled) return

      const elapsed = now - startTime
      const target = computeTarget()

      // Smoothly approach target; move a bit faster once fully ready
      const easeFactor = isReady ? 0.18 : 0.08
      displayValue += (target - displayValue) * easeFactor

      // Keep progress moving perceptibly during the minimum display window
      if (isReady && elapsed >= MIN_DISPLAY_MS && displayValue > 99.1) {
        displayValue = 100
      }

      const rounded = Math.min(100, Math.round(displayValue))
      if (rounded !== lastShown) {
        lastShown = rounded
        setPercent(rounded)
      }

      if (isReady && elapsed >= MIN_DISPLAY_MS && rounded >= 100) {
        startCurtainOpen()
        return
      }

      rafId = requestAnimationFrame(tick)
    }

    // Track DOM ready
    const onDomReady = () => {
      milestones.dom = true
      checkAllReady()
    }
    if (document.readyState === 'interactive' || document.readyState === 'complete') {
      milestones.dom = true
    } else {
      document.addEventListener('DOMContentLoaded', onDomReady, { once: true })
    }

    // Track window load
    const onLoad = () => {
      milestones.load = true
      checkAllReady()
    }
    if (document.readyState === 'complete') {
      milestones.load = true
    } else {
      window.addEventListener('load', onLoad, { once: true })
    }

    // Track fonts
    if (document.fonts?.ready) {
      document.fonts.ready.then(
        () => {
          milestones.fonts = true
          checkAllReady()
        },
        () => {
          milestones.fonts = true
          checkAllReady()
        }
      )
    } else {
      milestones.fonts = true
    }

    // Track critical/eager images (after a microtask so SSR nodes are settled)
    waitForImages().then(() => {
      milestones.images = true
      checkAllReady()
    })

    // Track streamed server sections (GitHub, CP)
    waitForStreamingSections(signal).then(() => {
      milestones.streams = true
      checkAllReady()
    })

    checkAllReady()

    // Safety cap so a stalled external API or slow asset never traps the user
    maxTimerId = window.setTimeout(() => {
      milestones.dom = true
      milestones.fonts = true
      milestones.images = true
      milestones.streams = true
      milestones.load = true
      isReady = true
    }, MAX_WAIT_MS)

    rafId = requestAnimationFrame(tick)

    return () => {
      signal.cancelled = true
      cancelAnimationFrame(rafId)
      window.clearTimeout(maxTimerId)
      document.removeEventListener('DOMContentLoaded', onDomReady)
      window.removeEventListener('load', onLoad)
      tl?.kill()
      restoreScroll()
      startedRef.current = false
    }
  }, [visible])

  if (!visible) return null

  return (
    <div
      ref={rootRef}
      className="monument-preloader"
      aria-hidden="true"
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 9000,
        pointerEvents: 'all',
        color: 'var(--aths-special, #eee3d1)',
      }}
    >
      <div
        ref={bgRef}
        className="monument-preloader__bg"
        style={{
          position: 'absolute',
          inset: 0,
          background: 'var(--flamingo, #f85e34)',
        }}
      />

      <div ref={contentRef} className="monument-preloader__content">
        <span className="monument-preloader__meta">LOADING</span>
        <div className="monument-preloader__mark">AK</div>
        <span className="monument-preloader__meta monument-preloader__pct">
          {String(percent).padStart(2, '0')}%
        </span>
      </div>

      <style>{`
        .monument-preloader__bg {
          --y1: 1;
          --y2: 1;
          --y3: 1;
          --y4: 1;
          --y5: 1;
          clip-path: polygon(
            0% 0%,
            100% 0%,
            100% calc(var(--y5) * 100%),
            75% calc(var(--y4) * 100%),
            55% calc(var(--y3) * 100%),
            25% calc(var(--y2) * 100%),
            0% calc(var(--y1) * 100%)
          );
          will-change: clip-path;
        }

        .monument-preloader__content {
          position: relative;
          z-index: 2;
          height: 100%;
          padding: var(--global-padding, 1rem) var(--box-padding, 2.5rem);
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 1rem;
        }

        .monument-preloader__meta {
          font-family: var(--font-mono), monospace;
          font-size: 11px;
          font-weight: 700;
          letter-spacing: 0.16em;
          text-transform: uppercase;
          color: var(--japanese-maple, #760000);
        }

        .monument-preloader__mark {
          font-family: var(--font-display), sans-serif;
          font-size: clamp(4.5rem, 15vw, 11rem);
          font-weight: 700;
          line-height: 0.85;
          letter-spacing: -0.04em;
          color: var(--aths-special, #eee3d1);
          user-select: none;
        }

        .monument-preloader__pct {
          font-variant-numeric: tabular-nums;
          min-width: 4ch;
          text-align: right;
        }

        @media (max-width: 640px) {
          .monument-preloader__content {
            flex-direction: column;
            padding-block: 2.5rem;
          }
        }
      `}</style>
    </div>
  )
}
