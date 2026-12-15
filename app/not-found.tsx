import Link from 'next/link'
import meta from '@/data/meta.json'
import { ArrowRight } from '@/components/ArrowIcon'

export default function NotFound() {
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
          color: 'var(--tan-hide)',
        }}
      >
        404 // Route not found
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
        This page
        <br />
        doesn&apos;t exist.
      </h1>
      <p style={{ maxWidth: '520px', color: 'rgba(238, 227, 209, 0.8)', lineHeight: 1.7 }}>
        The link may be outdated, or the project may have moved. Head back to the
        portfolio and pick up where you left off.
      </p>
      <Link href="/" className="rect-btn rect-btn--cream" style={{ alignSelf: 'flex-start' }}>
        <span>Back to {meta.name.split(' ')[0]}</span>
        <ArrowRight size={14} />
      </Link>
    </main>
  )
}
