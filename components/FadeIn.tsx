'use client'

import { ReactNode, useRef } from 'react'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(useGSAP, ScrollTrigger)

interface FadeInProps {
  children: ReactNode
  delay?: number
  className?: string
}

export default function FadeIn({ children, delay = 0, className }: FadeInProps) {
  const ref = useRef<HTMLDivElement>(null)

  useGSAP(
    () => {
      const el = ref.current
      if (!el) return

      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      if (reduced) {
        gsap.set(el, { opacity: 1, y: 0, clearProps: 'clipPath,transform' })
        return
      }

      gsap.fromTo(
        el,
        {
          opacity: 0,
          y: 34,
          clipPath: 'polygon(0% 100%, 32% 94%, 68% 100%, 100% 93%, 100% 100%, 0% 100%)',
        },
        {
          opacity: 1,
          y: 0,
          clipPath: 'polygon(0% 0%, 32% 0%, 68% 0%, 100% 0%, 100% 100%, 0% 100%)',
          duration: 0.9,
          delay,
          ease: 'power4.out',
          clearProps: 'clipPath,transform',
          scrollTrigger: {
            trigger: el,
            start: 'top 88%',
            once: true,
          },
        }
      )
    },
    { scope: ref, dependencies: [delay] }
  )

  return (
    <div ref={ref} className={`fade-in${className ? ` ${className}` : ''}`}>
      {children}
    </div>
  )
}
