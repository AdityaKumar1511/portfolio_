'use client'

import { useEffect, useRef } from 'react'

interface CursorDotsProps {
  color?: string
  radius?: number
  gap?: number
  dotSize?: number
  className?: string
}

export default function CursorDots({
  color = 'rgba(238, 227, 209, 0.9)',
  radius = 160,
  gap = 26,
  dotSize = 1.4,
  className = '',
}: CursorDotsProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    let width = 0
    let height = 0
    let rafId = 0
    let isInView = true

    const mouse = {
      x: -9999,
      y: -9999,
      tx: -9999,
      ty: -9999,
      active: false,
    }

    const resize = () => {
      const rect = canvas.getBoundingClientRect()
      width = rect.width
      height = rect.height
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = Math.floor(width * dpr)
      canvas.height = Math.floor(height * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    const draw = (time: number) => {
      ctx.clearRect(0, 0, width, height)
      if (!mouse.active) return

      const r = radius
      const r2 = r * r
      const startX = Math.max(0, Math.floor((mouse.x - r) / gap) * gap)
      const endX = Math.min(width, Math.ceil((mouse.x + r) / gap) * gap)
      const startY = Math.max(0, Math.floor((mouse.y - r) / gap) * gap)
      const endY = Math.min(height, Math.ceil((mouse.y + r) / gap) * gap)
      const pulse = reducedMotion ? 0 : Math.sin(time * 0.003) * 0.18

      for (let y = startY; y <= endY; y += gap) {
        for (let x = startX; x <= endX; x += gap) {
          const dx = x - mouse.x
          const dy = y - mouse.y
          const d2 = dx * dx + dy * dy
          if (d2 > r2) continue

          const t = 1 - Math.sqrt(d2) / r
          const alpha = t * t * (0.55 + pulse * t)
          if (alpha <= 0.01) continue

          ctx.beginPath()
          ctx.fillStyle = color
          ctx.globalAlpha = Math.min(0.9, alpha)
          ctx.arc(x, y, dotSize + t * 1.2, 0, Math.PI * 2)
          ctx.fill()
        }
      }
      ctx.globalAlpha = 1
    }

    const tick = (now: number) => {
      if (!isInView) {
        rafId = 0
        return
      }
      if (!reducedMotion) {
        mouse.x += (mouse.tx - mouse.x) * 0.22
        mouse.y += (mouse.ty - mouse.y) * 0.22
      } else {
        mouse.x = mouse.tx
        mouse.y = mouse.ty
      }
      draw(now)
      rafId = requestAnimationFrame(tick)
    }

    const onPointerMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect()
      const x = e.clientX - rect.left
      const y = e.clientY - rect.top
      const inside = x >= -40 && y >= -40 && x <= rect.width + 40 && y <= rect.height + 40
      if (!inside) {
        mouse.active = false
        return
      }
      mouse.tx = x
      mouse.ty = y
      if (!mouse.active) {
        mouse.x = x
        mouse.y = y
        mouse.active = true
      }
    }

    const onLeave = () => {
      mouse.active = false
      ctx.clearRect(0, 0, width, height)
    }

    let resizeTimer: ReturnType<typeof setTimeout> | null = null
    const onResize = () => {
      if (resizeTimer) clearTimeout(resizeTimer)
      resizeTimer = setTimeout(resize, 120)
    }

    resize()
    draw(0)

    let observer: IntersectionObserver | null = null
    if (typeof IntersectionObserver !== 'undefined') {
      observer = new IntersectionObserver(
        ([entry]) => {
          isInView = entry.isIntersecting
          if (!isInView) {
            ctx.clearRect(0, 0, width, height)
          } else if (!rafId) {
            rafId = requestAnimationFrame(tick)
          }
        },
        { threshold: 0 }
      )
      observer.observe(canvas)
    }

    rafId = requestAnimationFrame(tick)
    window.addEventListener('pointermove', onPointerMove, { passive: true })
    window.addEventListener('resize', onResize, { passive: true })
    document.addEventListener('mouseleave', onLeave)

    return () => {
      if (rafId) cancelAnimationFrame(rafId)
      if (resizeTimer) clearTimeout(resizeTimer)
      observer?.disconnect()
      window.removeEventListener('pointermove', onPointerMove)
      window.removeEventListener('resize', onResize)
      document.removeEventListener('mouseleave', onLeave)
    }
  }, [color, radius, gap, dotSize])

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={className}
      style={{
        position: 'absolute',
        inset: 0,
        width: '100%',
        height: '100%',
        pointerEvents: 'none',
        display: 'block',
      }}
    />
  )
}
