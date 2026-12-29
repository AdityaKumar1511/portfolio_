'use client'

import { useEffect, type ReactNode } from 'react'
import Link from 'next/link'
import { ArrowRight } from '@/components/ArrowIcon'

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}): ReactNode {
  useEffect(() => {
    console.error(error)
  }, [error])

  return (
    <main
      id="main-content"
      style={{
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        gap: '24px',
        padding: 'clamp(6rem, 12vw, 10rem) var(--box-padding)',
        maxWidth: '960px',
        margin: '0 auto',
      }}
    >
      <span
        style={{
          fontFamily: 'var(--font-mono), monospace',
          fontSize: '11px',
          fontWeight: 700,
          letterSpacing: '0.18em',
          textTransform: 'uppercase',
          color: 'var(--flamingo)',
        }}
      >
        500 // Runtime error
      </span>
      <h1
        style={{
          fontFamily: 'var(--font-display), sans-serif',
          fontSize: 'clamp(3.5rem, 10vw, 8rem)',
          fontWeight: 700,
          textTransform: 'uppercase',
          lineHeight: 0.88,
          letterSpacing: '-0.025em',
          margin: 0,
          color: 'var(--aths-special)',
        }}
      >
        Something
        <br />
        went wrong.
      </h1>
      <p style={{ maxWidth: '520px', color: 'rgba(238, 227, 209, 0.8)', lineHeight: 1.7 }}>
        The page hit an unexpected error. Try reloading this view, or head back to the
        homepage.
      </p>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px' }}>
        <button
          type="button"
          onClick={reset}
          className="rect-btn"
          style={{ cursor: 'pointer' }}
        >
          <span>Try again</span>
          <ArrowRight size={14} />
        </button>
        <Link href="/" className="rect-btn rect-btn--cream">
          <span>Back home</span>
        </Link>
      </div>
    </main>
  )
}
