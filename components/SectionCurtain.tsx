'use client'

import { useRef, type CSSProperties } from 'react'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(useGSAP, ScrollTrigger)

interface SectionCurtainProps {
  /** Background of the section above the divider (supports CSS colors or gradients). */
  fromBg: string
  /** Optional override for viewports <= 1024px (e.g. when a split section stacks). */
  fromBgMobile?: string
  /** Solid background color of the section below that pours/peels upward. */
  toBg: string
  /** Alternate the asymmetric crest positions so consecutive seams feel distinct. */
  flip?: boolean
}

export default function SectionCurtain({
  fromBg,
  fromBgMobile,
  toBg,
  flip = false,
}: SectionCurtainProps) {
  const wrapRef = useRef<HTMLDivElement>(null)
  const waveRef = useRef<HTMLDivElement>(null)

  useGSAP(
    () => {
      const wrap = wrapRef.current
      const wave = waveRef.current
      if (!wrap || !wave) return

      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      if (reduced) {
        wave.style.setProperty('--y1', flip ? '0.78' : '0.84')
        wave.style.setProperty('--y2', flip ? '0.32' : '0.24')
        wave.style.setProperty('--y3', flip ? '0.58' : '0.62')
        wave.style.setProperty('--y4', flip ? '0.22' : '0.36')
        wave.style.setProperty('--y5', flip ? '0.84' : '0.76')
        return
      }

      const points = { y1: 1, y2: 1, y3: 1, y4: 1, y5: 1 }

      const applyPolygon = () => {
        wave.style.setProperty('--y1', points.y1.toFixed(4))
        wave.style.setProperty('--y2', points.y2.toFixed(4))
        wave.style.setProperty('--y3', points.y3.toFixed(4))
        wave.style.setProperty('--y4', points.y4.toFixed(4))
        wave.style.setProperty('--y5', points.y5.toFixed(4))
      }
      applyPolygon()

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: wrap,
          start: 'top 96%',
          end: 'top 26%',
          scrub: true,
          invalidateOnRefresh: true,
        },
      })

      // Match the Preloader's asymmetric 5-point wave: peaks lead first, then flatten flush.
      tl.to(points, {
        y1: flip ? 0.58 : 0.78,
        y2: flip ? 0.34 : 0.14,
        y3: flip ? 0.54 : 0.5,
        y4: flip ? 0.12 : 0.28,
        y5: flip ? 0.76 : 0.58,
        duration: 0.55,
        ease: 'none',
        onUpdate: applyPolygon,
      }).to(points, {
        y1: 0,
        y2: 0,
        y3: 0,
        y4: 0,
        y5: 0,
        duration: 0.45,
        ease: 'power2.inOut',
        onUpdate: applyPolygon,
      })
    },
    { scope: wrapRef, dependencies: [flip] }
  )

  const style = {
    '--curtain-from': fromBg,
    '--curtain-from-mobile': fromBgMobile ?? fromBg,
    '--curtain-to': toBg,
  } as CSSProperties

  return (
    <div ref={wrapRef} className="section-curtain" style={style} aria-hidden="true">
      <div ref={waveRef} className="section-curtain__wave" />
    </div>
  )
}
