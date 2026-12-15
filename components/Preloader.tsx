'use client'

import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import VectorGrid from './VectorGrid'

const SESSION_KEY = 'ak-monument-preloader-v1'

export default function Preloader() {
  const [visible, setVisible] = useState(false)
  const [percent, setPercent] = useState(0)
  const rootRef = useRef<HTMLDivElement>(null)
  const bgRef = useRef<HTMLDivElement>(null)
  const contentRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    try {
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      const seen = sessionStorage.getItem(SESSION_KEY)
      if (reduced || seen) return

      sessionStorage.setItem(SESSION_KEY, '1')
      const frame = requestAnimationFrame(() => setVisible(true))
      return () => cancelAnimationFrame(frame)
    } catch {
      return
    }
  }, [])

  useEffect(() => {
    if (!visible) return
    const root = rootRef.current
    const bg = bgRef.current
    const content = contentRef.current
    if (!root || !bg || !content) return

    const counter = { value: 0 }
    const points = { y1: 1, y2: 1, y3: 1, y4: 1, y5: 1 }

    const applyPolygon = () => {
      bg.style.setProperty('--y1', points.y1.toFixed(4))
      bg.style.setProperty('--y2', points.y2.toFixed(4))
      bg.style.setProperty('--y3', points.y3.toFixed(4))
      bg.style.setProperty('--y4', points.y4.toFixed(4))
      bg.style.setProperty('--y5', points.y5.toFixed(4))
    }
    applyPolygon()

    const tl = gsap.timeline({
      onComplete: () => {
        setVisible(false)
      },
    })

    tl.to(counter, {
      value: 100,
      duration: 0.58,
      ease: 'power2.out',
      onUpdate: () => setPercent(Math.round(counter.value)),
    })
      .to(
        content,
        {
          opacity: 0,
          y: -18,
          duration: 0.25,
          ease: 'power3.in',
        },
        '-=0.05'
      )
      .to(
        points,
        {
          y1: 0,
          y2: 0,
          y3: 0,
          y4: 0,
          y5: 0,
          duration: 0.55,
          ease: 'power4.inOut',
          stagger: 0,
          onUpdate: applyPolygon,
        },
        '-=0.1'
      )

    // Asymmetric wave offset on the 5 polygon vertices
    gsap.to(points, {
      y2: 0.72,
      y4: 0.64,
      duration: 0.28,
      delay: 0.5,
      ease: 'power2.in',
      onUpdate: applyPolygon,
    })

    return () => {
      tl.kill()
    }
  }, [visible])

  if (!visible) return null

  return (
    <div ref={rootRef} className="monument-preloader" aria-hidden="true">
      <div ref={bgRef} className="monument-preloader__bg">
        <VectorGrid color="rgba(118, 0, 0, 0.45)" breaks={4} xGap={24} interactive={false} />
      </div>

      <div ref={contentRef} className="monument-preloader__content">
        <span className="monument-preloader__meta">LOADING</span>
        <div className="monument-preloader__mark">AK</div>
        <span className="monument-preloader__meta monument-preloader__pct">
          {String(percent).padStart(2, '0')}%
        </span>
      </div>

      <style>{`
        .monument-preloader {
          position: fixed;
          inset: 0;
          z-index: 9000;
          pointer-events: all;
          color: var(--aths-special);
        }

        .monument-preloader__bg {
          position: absolute;
          inset: 0;
          background: var(--flamingo);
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
          padding: var(--global-padding) var(--box-padding);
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
          color: var(--japanese-maple);
        }

        .monument-preloader__mark {
          font-family: var(--font-display), sans-serif;
          font-size: clamp(4.5rem, 15vw, 11rem);
          font-weight: 700;
          line-height: 0.85;
          letter-spacing: -0.04em;
          color: var(--aths-special);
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
