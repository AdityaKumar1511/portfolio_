'use client'

import { useEffect, useRef, useState } from 'react'

export default function CustomCursor() {
  const cursorRef = useRef<HTMLDivElement>(null)
  const [label, setLabel] = useState<string | null>(null)
  const [hidden, setHidden] = useState(false)
  const [hovered, setHovered] = useState(false)

  useEffect(() => {
    const hasPointer = window.matchMedia('(pointer: fine)').matches
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (!hasPointer || reduced) return

    document.body.classList.add('has-custom-cursor')

    const pos = { x: -120, y: -120, tx: -120, ty: -120 }
    let visible = false
    let rafId = 0

    const tick = () => {
      pos.x += (pos.tx - pos.x) * 0.24
      pos.y += (pos.ty - pos.y) * 0.24

      if (cursorRef.current) {
        cursorRef.current.style.transform = `translate3d(${pos.x.toFixed(1)}px, ${pos.y.toFixed(1)}px, 0) translate(-50%, -50%)`
        cursorRef.current.style.opacity = visible ? '1' : '0'
      }
      rafId = requestAnimationFrame(tick)
    }

    const onMove = (e: MouseEvent) => {
      pos.tx = e.clientX
      pos.ty = e.clientY
      if (!visible) {
        pos.x = e.clientX
        pos.y = e.clientY
        visible = true
      }
    }

    const onOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null
      if (!target) return

      const cursorZone = target.closest<HTMLElement>('[data-cursor]')
      const zoneValue = cursorZone?.getAttribute('data-cursor')

      if (zoneValue === 'none') {
        setHidden(true)
        setLabel(null)
        setHovered(false)
        return
      }

      setHidden(false)

      if (zoneValue) {
        setLabel(zoneValue.toUpperCase())
        setHovered(true)
        return
      }

      const linkOrBtn = target.closest<HTMLElement>('a, button, [role="button"]')
      if (linkOrBtn) {
        const customText = linkOrBtn.getAttribute('data-cursor-label')
        if (customText) {
          setLabel(customText.toUpperCase())
        } else if (linkOrBtn.tagName === 'A') {
          const href = linkOrBtn.getAttribute('href') || ''
          if (href.startsWith('mailto:')) setLabel('MAIL')
          else if (href.includes('/projects/') || href.includes('/case-study/')) setLabel('STUDY')
          else if (href.startsWith('http')) setLabel('OPEN')
          else setLabel(null)
        } else {
          setLabel(null)
        }
        setHovered(true)
        return
      }

      const isText = !!target.closest('h1, h2, h3')
      setLabel(null)
      setHovered(isText)
    }

    const onLeave = () => {
      visible = false
    }

    const onEnter = () => {
      visible = true
    }

    rafId = requestAnimationFrame(tick)
    window.addEventListener('mousemove', onMove, { passive: true })
    document.addEventListener('mouseover', onOver)
    document.addEventListener('mouseleave', onLeave)
    document.addEventListener('mouseenter', onEnter)

    return () => {
      cancelAnimationFrame(rafId)
      document.body.classList.remove('has-custom-cursor')
      window.removeEventListener('mousemove', onMove)
      document.removeEventListener('mouseover', onOver)
      document.removeEventListener('mouseleave', onLeave)
      document.removeEventListener('mouseenter', onEnter)
    }
  }, [])

  return (
    <div
      ref={cursorRef}
      aria-hidden="true"
      className={`custom-cursor${hovered ? ' cursor-hovered' : ''}${label ? ' cursor-badge' : ''}${hidden ? ' cursor-hidden' : ''}`}
    >
      {label ? <span className="custom-cursor__label">{label}</span> : null}
    </div>
  )
}
