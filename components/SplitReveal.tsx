'use client'

import React, { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(useGSAP, ScrollTrigger)

interface SplitRevealProps {
  lines: string[]
  as?: 'h1' | 'h2' | 'h3' | 'p' | 'div'
  className?: string
  lineClassName?: string
  delay?: number
  stagger?: number
  triggerOnMount?: boolean
}

/**
 * Monument-style masked line reveal: each line rises from an overflow-clipped mask
 * with Quart/Power4 deceleration instead of fading opacity.
 */
export function SplitReveal({
  lines,
  as: Tag = 'div',
  className = '',
  lineClassName = '',
  delay = 0,
  stagger = 0.06,
  triggerOnMount = false,
}: SplitRevealProps) {
  const containerRef = useRef<HTMLDivElement>(null)

  useGSAP(
    () => {
      const container = containerRef.current
      if (!container) return
      const innerLines = container.querySelectorAll<HTMLElement>('.split-line-inner')
      if (!innerLines.length) return

      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      if (reduced) {
        gsap.set(innerLines, { yPercent: 0, opacity: 1 })
        return
      }

      const animVars: gsap.TweenVars = {
        yPercent: 0,
        duration: 0.95,
        ease: 'power4.out',
        stagger,
        delay,
      }

      if (!triggerOnMount) {
        animVars.scrollTrigger = {
          trigger: container,
          start: 'top 86%',
          once: true,
        }
      }

      gsap.fromTo(innerLines, { yPercent: 112 }, animVars)
    },
    { scope: containerRef, dependencies: [delay, stagger, triggerOnMount, lines.length] }
  )

  return (
    <div ref={containerRef} className="split-reveal-scope">
      <Tag className={className}>
        {lines.map((line, i) => (
          <span key={i} className="split-line-mask">
            <span className={`split-line-inner${lineClassName ? ` ${lineClassName}` : ''}`}>
              {line}
            </span>
          </span>
        ))}
      </Tag>
    </div>
  )
}

interface ClipRevealProps {
  children: React.ReactNode
  delay?: number
  className?: string
  variant?: 'polygon' | 'wipe-up'
}

/**
 * Multi-vertex Monument polygon clip-path reveal on scroll.
 */
export function ClipReveal({
  children,
  delay = 0,
  className = '',
  variant = 'polygon',
}: ClipRevealProps) {
  const ref = useRef<HTMLDivElement>(null)

  useGSAP(
    () => {
      const el = ref.current
      if (!el) return
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      if (reduced) {
        gsap.set(el, { clearProps: 'clipPath,transform,opacity' })
        return
      }

      const fromClip =
        variant === 'polygon'
          ? 'polygon(0% 100%, 28% 96%, 62% 100%, 100% 94%, 100% 100%, 0% 100%)'
          : 'polygon(0% 100%, 100% 100%, 100% 100%, 0% 100%)'

      gsap.fromTo(
        el,
        {
          clipPath: fromClip,
          y: 28,
        },
        {
          clipPath: 'polygon(0% 0%, 28% 0%, 62% 0%, 100% 0%, 100% 100%, 0% 100%)',
          y: 0,
          duration: 0.95,
          delay,
          ease: 'power4.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 86%',
            once: true,
          },
          clearProps: 'clipPath',
        }
      )
    },
    { scope: ref, dependencies: [delay, variant] }
  )

  return (
    <div ref={ref} className={`clip-reveal${className ? ` ${className}` : ''}`}>
      {children}
    </div>
  )
}
