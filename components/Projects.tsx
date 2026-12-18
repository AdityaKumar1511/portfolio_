'use client'

import React, { useCallback, useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { SplitReveal } from './SplitReveal'

type Project = {
  slug: string
  title: string
  category: string
  year: string
  description: string
  tags: string[]
  url: string
  github: string
  caseStudyUrl: string
  desktopImg: string
  mobileImg: string
}

const projects: Project[] = [
  {
    slug: 'dispatchr',
    title: 'Dispatchr',
    category: 'Open Source & API',
    year: '2026',
    description:
      'A free, self-hostable transactional email platform. Send email through a simple REST API and track delivery in a dashboard, on plain SMTP or Amazon SES.',
    tags: ['TypeScript', 'Hono', 'Next.js', 'PostgreSQL', 'pg-boss'],
    url: '',
    github: 'https://github.com/AdityaKumar1511/dispatcher',
    caseStudyUrl: '/projects/dispatchr',
    desktopImg: '/projects/dispatchr-desktop.png',
    mobileImg: '/projects/dispatchr-mobile.png',
  },
  {
    slug: 'dwell',
    title: 'Dwell',
    category: 'Web & Analytics',
    year: '2026',
    description:
      'A document-tracking app. Share a PDF through a trackable link and see who opened it, which pages they read and how long they spent on each, live on a dashboard.',
    tags: ['Next.js', 'React', 'Tailwind', 'Supabase', 'Realtime'],
    url: '',
    github: 'https://github.com/AdityaKumar1511/Dwell',
    caseStudyUrl: '/projects/dwell',
    desktopImg: '/projects/dwell-desktop.png',
    mobileImg: '/projects/dwell-mobile.png',
  },
  {
    slug: 'arbitrage',
    title: 'Arbitrage',
    category: 'Concept & Web',
    year: '2025',
    description:
      'Real-time crypto price intelligence that scans 50+ assets across exchanges, detects anomalies, and fires automated alerts with sub-second latency.',
    tags: ['Next.js', 'Supabase', 'Resend'],
    url: 'https://arbitrage-henna.vercel.app',
    github: 'https://github.com/AdityaKumar1511/arbitrage',
    caseStudyUrl: '/projects/arbitrage',
    desktopImg: '/projects/arbitrage-desktop.png',
    mobileImg: '/projects/arbitrage-mobile.png',
  },
  {
    slug: 'nexusforce',
    title: 'NexusForce',
    category: 'Blockchain & Web3',
    year: '2024',
    description:
      'A trustless decentralized escrow where disputes are resolved by an on-chain DAO tribunal with verifiable randomness and IPFS-anchored evidence.',
    tags: ['Wagmi', 'Chainlink VRF', 'Solidity'],
    url: 'https://nexusforce.vercel.app',
    github: 'https://github.com/AdityaKumar1511/nexusforce',
    caseStudyUrl: '/projects/nexusforce',
    desktopImg: '/projects/nexusforce-desktop.png',
    mobileImg: '/projects/nexusforce-mobile.png',
  },
]

const total = String(projects.length).padStart(2, '0')

function displayUrl(url: string, slug: string) {
  if (!url) return `github.com/adityakumar1511/${slug}`
  return url.replace(/^https?:\/\//, '').replace(/\/$/, '')
}

function GithubIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 2C6.477 2 2 6.59 2 12.253c0 4.515 2.865 8.342 6.839 9.693.5.095.682-.221.682-.492 0-.242-.009-.885-.014-1.737-2.782.62-3.369-1.37-3.369-1.37-.454-1.184-1.11-1.5-1.11-1.5-.908-.637.069-.624.069-.624 1.003.072 1.531 1.056 1.531 1.056.892 1.565 2.341 1.113 2.91.851.091-.662.35-1.113.636-1.369-2.22-.259-4.555-1.139-4.555-5.07 0-1.12.389-2.035 1.029-2.753-.103-.26-.446-1.303.098-2.716 0 0 .84-.275 2.75 1.052A9.38 9.38 0 0 1 12 7.96c.85.004 1.705.118 2.504.346 1.909-1.327 2.748-1.052 2.748-1.052.546 1.413.202 2.456.1 2.716.64.718 1.028 1.633 1.028 2.753 0 3.941-2.339 4.809-4.566 5.063.359.317.678.943.678 1.901 0 1.372-.012 2.479-.012 2.816 0 .273.18.591.688.491C19.138 20.592 22 16.767 22 12.253 22 6.59 17.523 2 12 2Z" />
    </svg>
  )
}

function ArrowIcon() {
  return (
    <svg width="12" height="12" viewBox="0 0 14 14" fill="none" aria-hidden="true" className="ps-arrow">
      <path d="M1 13L13 1M13 1H3M13 1V11" stroke="currentColor" strokeWidth="1.2" />
    </svg>
  )
}

type PreviewConfig = {
  brand: string
  nav: string[]
  navCta: string
  badge: string
  headline: [string, string]
  accentLine: 0 | 1
  sub: string
  primaryCta: string
  secondaryCta: string
  bg: string
  glow: string
  accent: string
  accentInk: string
  metrics: { value: string; label: string }[]
}

const previews: Record<string, PreviewConfig> = {
  dispatchr: {
    brand: 'Dispatchr',
    nav: ['Docs', 'API', 'Pricing', 'Changelog'],
    navCta: 'Get started',
    badge: 'OPEN SOURCE · SELF-HOSTED',
    headline: ['Email API you can', 'run yourself'],
    accentLine: 1,
    sub: 'Send transactional email with one POST request. Postgres queue, retries, logs and a dashboard.',
    primaryCta: 'Start sending',
    secondaryCta: 'View GitHub',
    bg: '#08080a',
    glow: 'rgba(248, 94, 52, 0.34)',
    accent: '#ff5a2e',
    accentInk: '#0b0b0e',
    metrics: [
      { value: '0', label: 'Per-email pricing' },
      { value: 'SMTP + SES', label: 'Delivery providers' },
      { value: '1 DB', label: 'Data and queue' },
      { value: 'MIT', label: 'Open source' },
    ],
  },
  dwell: {
    brand: 'Dwell',
    nav: ['Documents', 'Links', 'Analytics', 'Pricing'],
    navCta: 'Open app',
    badge: 'PDF READING ANALYTICS',
    headline: ['Know who reads', 'your documents'],
    accentLine: 1,
    sub: 'Share a PDF with a trackable link. See opens, pages reached and time spent on each page, live.',
    primaryCta: 'Create a link',
    secondaryCta: 'See live demo',
    bg: '#070a09',
    glow: 'rgba(110, 231, 183, 0.24)',
    accent: '#6ee7b7',
    accentInk: '#052e22',
    metrics: [
      { value: '0', label: 'Recipient logins' },
      { value: 'Per-page', label: 'Reading time' },
      { value: 'Live', label: 'Dashboard feed' },
      { value: 'RLS', label: 'Data isolation' },
    ],
  },
  arbitrage: {
    brand: 'Arbitrage',
    nav: ['Markets', 'Alerts', 'Pricing', 'Docs'],
    navCta: 'Open app',
    badge: 'REAL-TIME PRICE MONITOR',
    headline: ['Catch spreads', 'before they close'],
    accentLine: 1,
    sub: 'Scans 50+ digital assets across exchanges and sends alerts in under a second.',
    primaryCta: 'View live spreads',
    secondaryCta: 'View GitHub',
    bg: '#0a0908',
    glow: 'rgba(251, 191, 36, 0.24)',
    accent: '#fbbf24',
    accentInk: '#1c1403',
    metrics: [
      { value: '50+', label: 'Assets monitored' },
      { value: '<1s', label: 'Alert latency' },
      { value: '24/7', label: 'Continuous uptime' },
      { value: '0', label: 'Cost to start' },
    ],
  },
  nexusforce: {
    brand: 'NexusForce',
    nav: ['Escrow', 'Tribunal', 'Docs', 'Launch app'],
    navCta: 'Launch app',
    badge: 'TRUSTLESS ESCROW PROTOCOL',
    headline: ['Escrow that settles', 'by consensus'],
    accentLine: 1,
    sub: 'Funds stay in a smart contract. Disputes go to a random on-chain jury with IPFS evidence.',
    primaryCta: 'Launch app',
    secondaryCta: 'Read docs',
    bg: '#09080f',
    glow: 'rgba(167, 139, 250, 0.3)',
    accent: '#a78bfa',
    accentInk: '#140b2e',
    metrics: [
      { value: '0', label: 'Central authority' },
      { value: 'VRF', label: 'Juror selection' },
      { value: 'IPFS', label: 'Evidence storage' },
      { value: '100%', label: 'On-chain verdict' },
    ],
  },
}

function PreviewPanel({ slug }: { slug: string }) {
  if (slug === 'dispatchr') {
    return (
      <div className="ps-pv-block">
        <div className="ps-pv-code-bar">
          <i /><i /><i />
          <span>POST /emails</span>
        </div>
        <div className="ps-pv-code-line">
          <em>Authorization</em>: Bearer {'••••••••••••'}
        </div>
        <div className="ps-pv-code-line">
          {'{ "to": "user@acme.com", "subject": "Welcome" }'}
        </div>
        <div className="ps-pv-code-ok">200 OK · queued · id em_1042</div>
      </div>
    )
  }
  if (slug === 'dwell') {
    return (
      <div className="ps-pv-block">
        <div className="ps-pv-row-head">
          <span>Proposal.pdf</span>
          <span className="ps-pv-pill">LIVE</span>
        </div>
        <div className="ps-pv-doc-row">
          <span className="ps-pv-doc-name">Recruiter · 4 of 6 pages</span>
          <span className="ps-pv-doc-time">2m 14s</span>
          <span className="ps-pv-bar"><i style={{ width: '72%' }} /></span>
        </div>
        <div className="ps-pv-doc-row">
          <span className="ps-pv-doc-name">CTO · page 3 opened</span>
          <span className="ps-pv-doc-time">48s</span>
          <span className="ps-pv-bar"><i style={{ width: '41%' }} /></span>
        </div>
        <div className="ps-pv-doc-row">
          <span className="ps-pv-doc-name">Founder · link opened</span>
          <span className="ps-pv-doc-time">12s</span>
          <span className="ps-pv-bar"><i style={{ width: '18%' }} /></span>
        </div>
      </div>
    )
  }
  if (slug === 'arbitrage') {
    return (
      <div className="ps-pv-block">
        <div className="ps-pv-row-head">
          <span>Live spreads</span>
          <span className="ps-pv-pill">SCANNING</span>
        </div>
        <div className="ps-pv-tick">
          <span>BTC/USDT</span><span>Binance → Kraken</span><span className="ps-pv-up">+0.14%</span>
        </div>
        <div className="ps-pv-tick">
          <span>ETH/USDT</span><span>OKX → Bybit</span><span className="ps-pv-up">+0.09%</span>
        </div>
        <div className="ps-pv-tick">
          <span>SOL/USDT</span><span>Coinbase → Bitget</span><span className="ps-pv-up">+0.21%</span>
        </div>
      </div>
    )
  }
  if (slug === 'nexusforce') {
    return (
      <div className="ps-pv-block">
        <div className="ps-pv-row-head">
          <span>Deal #1042 · 2.4 ETH locked</span>
          <span className="ps-pv-pill">VOTING</span>
        </div>
        <div className="ps-pv-jurors">
          <i /><i /><i /><i /><i />
          <span>3 / 5 votes in</span>
        </div>
        <div className="ps-pv-code-line">Evidence pinned to IPFS · Qm7x…9fA2</div>
      </div>
    )
  }
  return null
}

function SitePreview({ project, device }: { project: Project; device: 'desktop' | 'mobile' }) {
  const cfg = previews[project.slug]
  if (!cfg) return <div className="ps-screen-black" aria-hidden="true" />

  const style = {
    '--pv-bg': cfg.bg,
    '--pv-glow': cfg.glow,
    '--pv-accent': cfg.accent,
    '--pv-accent-ink': cfg.accentInk,
  } as React.CSSProperties

  return (
    <div className={`ps-site ps-site--${device}`} style={style} aria-hidden="true">
      <span className="ps-site-glow" />
      {device === 'mobile' ? (
        <div className="ps-site-status">
          <span>9:41</span>
          <span>5G ▮▮▮</span>
        </div>
      ) : null}

      <div className="ps-site-nav">
        <span className="ps-site-brand">
          <i className="ps-site-mark" />
          {cfg.brand}
        </span>
        {device === 'desktop' ? (
          <span className="ps-site-links">
            {cfg.nav.map((item) => (
              <span key={item}>{item}</span>
            ))}
          </span>
        ) : null}
        {device === 'desktop' ? (
          <span className="ps-site-navcta">{cfg.navCta}</span>
        ) : (
          <span className="ps-site-burger"><i /><i /><i /></span>
        )}
      </div>

      <div className="ps-site-hero">
        <span className="ps-site-badge">{cfg.badge}</span>
        <h3 className="ps-site-title">
          <span>{cfg.headline[0]}</span>
          <span className={cfg.accentLine === 1 ? 'ps-site-accent' : undefined}>{cfg.headline[1]}</span>
        </h3>
        <p className="ps-site-sub">{cfg.sub}</p>
        <div className="ps-site-actions">
          <span className="ps-site-btn ps-site-btn--primary">{cfg.primaryCta}</span>
          <span className="ps-site-btn">{cfg.secondaryCta}</span>
        </div>
      </div>

      <div className="ps-site-panel">
        <PreviewPanel slug={project.slug} />
        <div className="ps-pv-metrics">
          {cfg.metrics.map((m) => (
            <div key={m.label} className="ps-pv-metric">
              <strong>{m.value}</strong>
              <span>{m.label}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

function Mockups({ project, index }: { project: Project; index: number }) {
  const groupRef = useRef<HTMLDivElement>(null)

  const onMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    const el = groupRef.current
    if (!el) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const r = el.getBoundingClientRect()
    const x = (e.clientX - r.left) / r.width - 0.5
    const y = (e.clientY - r.top) / r.height - 0.5
    el.style.setProperty('--tilt-y', `${(x * 8).toFixed(2)}deg`)
    el.style.setProperty('--tilt-x', `${(-y * 8).toFixed(2)}deg`)
  }, [])

  const onLeave = useCallback(() => {
    const el = groupRef.current
    if (!el) return
    el.style.setProperty('--tilt-y', '0deg')
    el.style.setProperty('--tilt-x', '0deg')
  }, [])

  const even = index % 2 === 1
  const num = String(index + 1).padStart(2, '0')

  return (
    <div
      className={`ps-mockups ${even ? 'ps-mockups--even' : 'ps-mockups--odd'}`}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      data-cursor="VIEW"
    >
      <div className="ps-mockup-group" ref={groupRef}>
        {/* Laptop */}
        <figure className="ps-laptop ps-reveal-laptop">
          <div className="ps-laptop-screen">
            <div className="ps-browser-chrome">
              <span className="ps-dots" aria-hidden="true">
                <i className="ps-dot ps-dot--r" />
                <i className="ps-dot ps-dot--y" />
                <i className="ps-dot ps-dot--g" />
              </span>
              <span className="ps-url-pill">{displayUrl(project.url, project.slug)}</span>
            </div>
            <div className="ps-screen-area">
              <SitePreview project={project} device="desktop" />
            </div>
          </div>
          <div className="ps-laptop-base" aria-hidden="true">
            <span className="ps-laptop-notch" />
          </div>
        </figure>

        {/* Phone */}
        <figure className="ps-phone ps-reveal-phone">
          <div className="ps-phone-frame">
            <span className="ps-island" aria-hidden="true" />
            <div className="ps-phone-screen">
              <SitePreview project={project} device="mobile" />
            </div>
            <span className="ps-home-indicator" aria-hidden="true" />
          </div>
        </figure>

        <span className="ps-ghost" aria-hidden="true">
          {num}
        </span>
      </div>
    </div>
  )
}

export default function Projects() {
  const sectionRef = useRef<HTMLElement>(null)
  const [active, setActive] = useState(0)
  const [sectionInView, setSectionInView] = useState(false)

  useEffect(() => {
    const root = sectionRef.current
    if (!root) return

    const slides = Array.from(root.querySelectorAll<HTMLElement>('.ps-slide'))

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const idx = Number((entry.target as HTMLElement).dataset.index)
            if (!Number.isNaN(idx)) setActive(idx)
            entry.target.classList.add('is-inview')
          }
        })
      },
      { threshold: 0.55 }
    )

    slides.forEach((s) => io.observe(s))

    const sectionIo = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => setSectionInView(entry.isIntersecting))
      },
      { threshold: 0.05 }
    )
    sectionIo.observe(root)

    // reveal first slide immediately
    slides[0]?.classList.add('is-inview')

    return () => {
      io.disconnect()
      sectionIo.disconnect()
    }
  }, [])

  const scrollToSlide = (i: number) => {
    const root = sectionRef.current
    if (!root) return
    const slide = root.querySelector<HTMLElement>(`.ps-slide[data-index="${i}"]`)
    slide?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <section className={`ps-section ${sectionInView ? 'ps-section--inview' : ''}`} id="projects" ref={sectionRef} aria-label="Selected projects">
      {/* Left rail (desktop) */}
      <nav className="ps-rail" aria-label="Project index">
        {projects.map((p, i) => (
          <button
            key={p.slug}
            type="button"
            className={`ps-rail-item ${i === active ? 'is-active' : ''}`}
            onClick={() => scrollToSlide(i)}
            aria-label={`Go to project ${i + 1}: ${p.title}`}
            aria-current={i === active ? 'true' : undefined}
          >
            <span className="ps-rail-num">{String(i + 1).padStart(2, '0')}</span>
          </button>
        ))}
        <span className="ps-rail-line" aria-hidden="true" />
      </nav>

      {/* Section header (matches other sections) */}
      <div className="ps-header">
        <div className="ps-label">
          <span className="ps-label-line" aria-hidden="true" />
          <span className="ps-label-text">02 // Selected Projects</span>
        </div>
        <SplitReveal
          as="h2"
          lines={['SHIPPED', 'SYSTEMS.']}
          className="ps-heading"
          stagger={0.07}
        />
      </div>

      {/* Slides */}
      <div className="ps-slides">
        {projects.map((project, index) => {
          const even = index % 2 === 1
          const num = String(index + 1).padStart(2, '0')
          return (
            <article
              key={project.slug}
              className={`ps-slide ${even ? 'ps-slide--even' : 'ps-slide--odd'}`}
              data-index={index}
              id={`project-${project.slug}`}
              aria-label={`${project.title} project`}
            >
              <div className="ps-slide-inner">
                <Mockups project={project} index={index} />

                <div className="ps-caption">
                  <div className="ps-caption-text">
                    <p className="ps-eyebrow">
                      {num} / {total} — {project.category.toUpperCase()} · {project.year}
                    </p>
                    <p className="ps-desc">{project.description}</p>
                    <p className="ps-tags">
                      {project.tags.map((t, ti) => (
                        <span key={t} className="ps-tag">
                          {t}
                          {ti < project.tags.length - 1 ? <span className="ps-tag-dot"> · </span> : null}
                        </span>
                      ))}
                    </p>
                  </div>

                  <div className="ps-actions">
                    {project.caseStudyUrl ? (
                      <Link href={project.caseStudyUrl} className="ps-btn ps-btn--outline" data-cursor="STUDY">
                        <span>CASE STUDY</span>
                        <span className="ps-btn-arrow" aria-hidden="true">→</span>
                      </Link>
                    ) : null}
                    {project.url ? (
                      <a
                        href={project.url}
                        target="_blank"
                        rel="noreferrer noopener"
                        className="ps-btn ps-btn--fill"
                        data-cursor="LIVE"
                      >
                        <span>VISIT</span>
                        <ArrowIcon />
                      </a>
                    ) : null}
                    {project.github ? (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noreferrer noopener"
                        className="ps-btn ps-btn--icon"
                        aria-label={`${project.title} on GitHub`}
                        data-cursor="GITHUB"
                      >
                        <GithubIcon />
                      </a>
                    ) : null}
                  </div>
                </div>
              </div>
            </article>
          )
        })}
      </div>

      <style>{`
        .ps-section {
          /* Theme vars (dark default to match site; flip to light by swapping these) */
          --bg: #0b0b0e;
          --ink: #eee3d1;
          --muted: rgba(238, 227, 209, 0.62);
          --accent: #c4482b;
          --line: rgba(238, 227, 209, 0.14);
          --chrome: #1a1a1c;
          --chrome-2: #111113;
          --screen: #000000;

          position: relative;
          background: var(--bg);
          color: var(--ink);
          width: 100%;
        }

        /* Section header (matches other sections) */
        .ps-header {
          max-width: 1640px;
          margin: 0 auto;
          padding: clamp(3.5rem, 7vh, 5.5rem) var(--box-padding) clamp(0.75rem, 1.5vh, 1.25rem);
          padding-left: clamp(92px, 9vw, 160px);
          display: flex;
          flex-wrap: wrap;
          align-items: flex-end;
          justify-content: space-between;
          gap: 1.25rem;
        }

        .ps-label {
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .ps-label-line {
          width: 28px;
          height: 2px;
          background: var(--accent);
          flex-shrink: 0;
        }

        .ps-label-text {
          font-family: var(--font-mono), monospace;
          font-size: 10.5px;
          text-transform: uppercase;
          letter-spacing: 0.16em;
          color: var(--accent);
          font-weight: 700;
        }

        .ps-heading {
          margin: 0;
          font-family: var(--font-display), sans-serif;
          font-size: clamp(2.75rem, 6.2vw, 5.75rem);
          font-weight: 700;
          line-height: 0.88;
          letter-spacing: -0.025em;
          text-align: right;
          color: var(--ink);
        }

        /* Left rail */
        .ps-rail {
          position: fixed;
          left: clamp(16px, 2.8vw, 40px);
          top: 50%;
          transform: translateY(-50%);
          z-index: 40;
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          gap: 14px;
          pointer-events: none;
          opacity: 0;
          transition: opacity 320ms ease;
        }
        .ps-section--inview .ps-rail {
          opacity: 1;
        }
        .ps-rail-item {
          pointer-events: auto;
          appearance: none;
          background: none;
          border: 0;
          padding: 4px 0;
          margin: 0;
          font-family: var(--font-mono), monospace;
          font-size: 10px;
          font-weight: 600;
          letter-spacing: 0.18em;
          color: rgba(238, 227, 209, 0.28);
          cursor: pointer;
          transition: color 280ms ease, transform 280ms ease;
          position: relative;
        }
        .ps-rail-item:hover {
          color: rgba(238, 227, 209, 0.7);
        }
        .ps-rail-item.is-active {
          color: var(--accent);
          transform: translateX(2px);
        }
        .ps-rail-item.is-active::before {
          content: '';
          position: absolute;
          left: -14px;
          top: 50%;
          width: 8px;
          height: 1px;
          background: var(--accent);
        }
        .ps-rail-line {
          width: 1px;
          height: 28px;
          background: var(--line);
          margin-left: 6px;
        }

        /* Slides */
        .ps-slides {
          position: relative;
        }
        .ps-slide {
          height: 100vh;
          height: 100svh;
          min-height: 620px;
          display: flex;
          align-items: stretch;
          scroll-margin-top: 24px;
          border-bottom: 1px solid var(--line);
          position: relative;
          overflow: clip;
        }
        .ps-slide-inner {
          width: 100%;
          max-width: 1680px;
          margin: 0 auto;
          padding: clamp(18px, 2.4vh, 32px) clamp(20px, 4vw, 72px) clamp(18px, 2.4vh, 30px)
            clamp(92px, 9vw, 160px);
          display: flex;
          flex-direction: column;
          justify-content: center;
          gap: clamp(14px, 2vh, 24px);
          box-sizing: border-box;
        }

        /* Mockups area (sized to fit within 100vh) */
        .ps-mockups {
          position: relative;
          width: 100%;
          min-height: clamp(210px, 34vh, 380px);
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 6px 20px 6px 8px;
          box-sizing: border-box;
        }
        .ps-mockup-group {
          --tilt-x: 0deg;
          --tilt-y: 0deg;
          position: relative;
          width: min(640px, 52vw);
          transform: perspective(1400px) rotateX(var(--tilt-x)) rotateY(var(--tilt-y));
          transform-style: preserve-3d;
          transition: transform 280ms cubic-bezier(0.25, 1, 0.5, 1);
          will-change: transform;
        }

        /* Ghost number */
        .ps-ghost {
          position: absolute;
          top: -0.4em;
          left: -0.08em;
          font-family: var(--font-display), sans-serif;
          font-size: clamp(9rem, 24vw, 32vw);
          font-weight: 700;
          line-height: 0.8;
          letter-spacing: -0.04em;
          color: var(--ink);
          opacity: 0.045;
          pointer-events: none;
          z-index: 0;
          transform: translateY(-6%);
          transition: opacity 600ms ease, transform 700ms cubic-bezier(0.25, 1, 0.5, 1);
        }
        .ps-slide.is-inview .ps-ghost {
          opacity: 0.055;
          transform: translateY(0);
        }
        .ps-mockups--even .ps-ghost {
          left: auto;
          right: -0.04em;
        }

        /* Laptop */
        .ps-laptop {
          position: relative;
          width: min(560px, 48vw);
          margin: 0;
          z-index: 2;
          filter: drop-shadow(0 24px 48px rgba(0, 0, 0, 0.42));
        }
        .ps-mockups--even .ps-laptop {
          margin-left: auto;
          margin-right: 6%;
        }
        .ps-mockups--odd .ps-laptop {
          margin-left: 2%;
        }
        .ps-laptop-screen {
          background: #141416;
          border: 1px solid rgba(238, 227, 209, 0.18);
          border-radius: 10px 10px 0 0;
          padding: 8px 8px 0;
          overflow: hidden;
        }
        .ps-browser-chrome {
          height: 30px;
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 0 10px;
          background: #1c1c1f;
          border: 1px solid rgba(238, 227, 209, 0.08);
          border-bottom: 0;
          border-radius: 6px 6px 0 0;
        }
        .ps-dots {
          display: inline-flex;
          gap: 6px;
          flex-shrink: 0;
        }
        .ps-dot {
          width: 7px;
          height: 7px;
          border-radius: 50%;
          display: block;
        }
        .ps-dot--r { background: #ff5f57; }
        .ps-dot--y { background: #febc2e; }
        .ps-dot--g { background: #28c840; }
        .ps-url-pill {
          font-family: var(--font-mono), monospace;
          font-size: 8px;
          letter-spacing: 0.06em;
          color: rgba(238, 227, 209, 0.58);
          background: rgba(0, 0, 0, 0.35);
          padding: 4px 10px;
          border-radius: 999px;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
          max-width: min(320px, 36vw);
        }
        .ps-screen-area {
          position: relative;
          width: 100%;
          aspect-ratio: 16 / 10;
          background: var(--screen);
          border: 1px solid rgba(238, 227, 209, 0.08);
          border-bottom: 0;
          overflow: hidden;
        }
        .ps-screen-black {
          position: absolute;
          inset: 0;
          background: #000;
        }
        .ps-screen-img {
          object-fit: cover;
        }
        .ps-laptop-base {
          height: 12px;
          background: linear-gradient(180deg, #2a2a2d 0%, #141416 100%);
          border: 1px solid rgba(238, 227, 209, 0.14);
          border-top: 1px solid rgba(238, 227, 209, 0.22);
          border-radius: 0 0 10px 10px;
          position: relative;
          margin: 0 -3%;
        }
        .ps-laptop-notch {
          position: absolute;
          top: 0;
          left: 50%;
          transform: translateX(-50%);
          width: 14%;
          height: 4px;
          background: #0e0e10;
          border-radius: 0 0 6px 6px;
        }

        /* Phone */
        .ps-phone {
          position: absolute;
          bottom: -5%;
          width: clamp(100px, 10vw, 160px);
          margin: 0;
          z-index: 5;
          filter: drop-shadow(0 20px 40px rgba(0, 0, 0, 0.5));
        }
        .ps-mockups--odd .ps-phone {
          right: 8%;
          transform: rotate(-4deg) translateZ(30px);
        }
        .ps-mockups--even .ps-phone {
          left: 8%;
          transform: rotate(4deg) translateZ(30px);
        }
        .ps-phone-frame {
          background: #141416;
          border: 2px solid rgba(238, 227, 209, 0.2);
          border-radius: 30px;
          padding: 8px;
          position: relative;
        }
        .ps-island {
          position: absolute;
          top: 14px;
          left: 50%;
          transform: translateX(-50%);
          width: 34%;
          height: 14px;
          background: #000;
          border-radius: 999px;
          z-index: 3;
        }
        .ps-phone-screen {
          position: relative;
          width: 100%;
          aspect-ratio: 430 / 932;
          background: var(--screen);
          border-radius: 22px;
          overflow: hidden;
          border: 1px solid rgba(238, 227, 209, 0.06);
        }
        .ps-home-indicator {
          display: block;
          width: 36%;
          height: 4px;
          background: rgba(238, 227, 209, 0.28);
          border-radius: 999px;
          margin: 8px auto 2px;
        }


        /* ── MINI SITE PREVIEW (INSIDE SCREENS) ── */
        .ps-site {
          position: absolute;
          inset: 0;
          container-type: inline-size;
          display: flex;
          flex-direction: column;
          overflow: hidden;
          background: var(--pv-bg);
          color: #f5f3ef;
          font-family: var(--font-sans), sans-serif;
          text-align: left;
          user-select: none;
          pointer-events: none;
        }
        .ps-site-glow {
          position: absolute;
          inset: -30% -10% auto -10%;
          height: 95%;
          background: radial-gradient(ellipse at 50% 0%, var(--pv-glow) 0%, transparent 62%);
          pointer-events: none;
        }
        .ps-site-status,
        .ps-site-nav,
        .ps-site-hero,
        .ps-site-panel {
          position: relative;
          z-index: 1;
        }
        .ps-site-nav {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 2cqw;
        }
        .ps-site-brand {
          display: inline-flex;
          align-items: center;
          gap: 1cqw;
          font-weight: 700;
          letter-spacing: -0.01em;
          color: #ffffff;
          white-space: nowrap;
        }
        .ps-site-mark {
          display: inline-block;
          width: 2.4cqw;
          height: 2.4cqw;
          border-radius: 0.6cqw;
          background: var(--pv-accent);
        }
        .ps-site-links {
          display: inline-flex;
          align-items: center;
          gap: 2.6cqw;
          color: rgba(255, 255, 255, 0.62);
          white-space: nowrap;
        }
        .ps-site-navcta {
          padding: 0.9cqw 2cqw;
          border-radius: 99cqw;
          background: #f5f3ef;
          color: #0b0b0e;
          font-weight: 600;
          white-space: nowrap;
        }
        .ps-site-burger {
          display: inline-flex;
          flex-direction: column;
          gap: 0.8cqw;
        }
        .ps-site-burger i {
          display: block;
          width: 4.4cqw;
          height: 0.5cqw;
          border-radius: 99cqw;
          background: rgba(255, 255, 255, 0.85);
        }
        .ps-site-badge {
          display: inline-flex;
          align-items: center;
          align-self: flex-start;
          border: 1px solid color-mix(in srgb, var(--pv-accent) 45%, transparent);
          border-radius: 99cqw;
          color: var(--pv-accent);
          letter-spacing: 0.12em;
          text-transform: uppercase;
          font-family: var(--font-mono), monospace;
          font-weight: 600;
          white-space: nowrap;
          background: color-mix(in srgb, var(--pv-accent) 10%, transparent);
        }
        .ps-site-title {
          margin: 0;
          display: flex;
          flex-direction: column;
          font-weight: 700;
          letter-spacing: -0.035em;
          line-height: 1.02;
          color: #ffffff;
        }
        .ps-site-accent {
          color: var(--pv-accent);
        }
        .ps-site-sub {
          margin: 0;
          color: rgba(255, 255, 255, 0.64);
        }
        .ps-site-actions {
          display: flex;
          flex-wrap: wrap;
          align-items: center;
        }
        .ps-site-btn {
          border-radius: 99cqw;
          border: 1px solid rgba(255, 255, 255, 0.22);
          color: #f5f3ef;
          font-weight: 600;
          white-space: nowrap;
        }
        .ps-site-btn--primary {
          background: var(--pv-accent);
          border-color: var(--pv-accent);
          color: var(--pv-accent-ink);
        }
        .ps-site-panel {
          background: rgba(12, 12, 15, 0.82);
          border: 1px solid rgba(255, 255, 255, 0.12);
          border-bottom: 0;
          backdrop-filter: blur(4px);
        }

        /* Panel content */
        .ps-pv-block {
          display: flex;
          flex-direction: column;
        }
        .ps-pv-row-head,
        .ps-pv-tick {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 1.4cqw;
        }
        .ps-pv-row-head {
          padding-bottom: 1.2cqw;
          margin-bottom: 1.2cqw;
          border-bottom: 1px solid rgba(255, 255, 255, 0.1);
          color: rgba(255, 255, 255, 0.9);
          font-weight: 600;
        }
        .ps-pv-pill {
          padding: 0.4cqw 1.2cqw;
          border-radius: 99cqw;
          border: 1px solid color-mix(in srgb, var(--pv-accent) 50%, transparent);
          color: var(--pv-accent);
          font-family: var(--font-mono), monospace;
          font-size: 0.82em;
          font-weight: 600;
          letter-spacing: 0.1em;
        }
        .ps-pv-code-bar {
          display: flex;
          align-items: center;
          gap: 0.7cqw;
          padding-bottom: 1.1cqw;
          margin-bottom: 1.1cqw;
          border-bottom: 1px solid rgba(255, 255, 255, 0.1);
          color: var(--pv-accent);
          font-family: var(--font-mono), monospace;
          letter-spacing: 0.06em;
        }
        .ps-pv-code-bar i {
          display: inline-block;
          width: 0.9cqw;
          height: 0.9cqw;
          border-radius: 50%;
          background: rgba(255, 255, 255, 0.22);
        }
        .ps-pv-code-bar span {
          margin-left: auto;
        }
        .ps-pv-code-line {
          color: rgba(255, 255, 255, 0.72);
          font-family: var(--font-mono), monospace;
          line-height: 1.75;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }
        .ps-pv-code-line em {
          color: var(--pv-accent);
          font-style: normal;
        }
        .ps-pv-code-ok {
          margin-top: 1.1cqw;
          align-self: flex-start;
          padding: 0.7cqw 1.4cqw;
          border-radius: 99cqw;
          background: color-mix(in srgb, var(--pv-accent) 14%, transparent);
          color: var(--pv-accent);
          font-family: var(--font-mono), monospace;
          white-space: nowrap;
        }
        .ps-pv-doc-row {
          display: grid;
          grid-template-columns: minmax(0, 1fr) auto;
          align-items: center;
          gap: 0.7cqw 1.2cqw;
          padding: 0.9cqw 0;
        }
        .ps-pv-doc-name {
          color: rgba(255, 255, 255, 0.86);
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }
        .ps-pv-doc-time {
          color: var(--pv-accent);
          font-family: var(--font-mono), monospace;
          white-space: nowrap;
        }
        .ps-pv-bar {
          grid-column: 1 / -1;
          height: 0.8cqw;
          border-radius: 99cqw;
          background: rgba(255, 255, 255, 0.1);
          overflow: hidden;
        }
        .ps-pv-bar i {
          display: block;
          height: 100%;
          border-radius: 99cqw;
          background: var(--pv-accent);
        }
        .ps-pv-tick {
          padding: 0.95cqw 0;
          border-bottom: 1px solid rgba(255, 255, 255, 0.07);
          color: rgba(255, 255, 255, 0.82);
          font-family: var(--font-mono), monospace;
          white-space: nowrap;
        }
        .ps-pv-tick:last-child {
          border-bottom: 0;
        }
        .ps-pv-tick span:nth-child(2) {
          color: rgba(255, 255, 255, 0.45);
          margin-right: auto;
        }
        .ps-pv-up {
          color: var(--pv-accent);
        }
        .ps-pv-jurors {
          display: flex;
          align-items: center;
          gap: 1.2cqw;
          padding: 0.9cqw 0;
          color: rgba(255, 255, 255, 0.74);
        }
        .ps-pv-jurors i {
          display: inline-block;
          width: 2.2cqw;
          height: 2.2cqw;
          border-radius: 50%;
          border: 1px solid var(--pv-accent);
          background: color-mix(in srgb, var(--pv-accent) 22%, transparent);
        }
        .ps-pv-jurors span {
          margin-left: 1cqw;
          font-family: var(--font-mono), monospace;
        }
        .ps-pv-metrics {
          display: none;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 2.6cqw;
          margin-top: 3.4cqw;
          padding-top: 3.4cqw;
          border-top: 1px solid rgba(255, 255, 255, 0.1);
        }
        .ps-pv-metric {
          display: flex;
          flex-direction: column;
          gap: 0.6cqw;
        }
        .ps-pv-metric strong {
          font-size: 6cqw;
          font-weight: 700;
          line-height: 1;
          letter-spacing: -0.02em;
          color: #ffffff;
        }
        .ps-pv-metric span {
          font-family: var(--font-mono), monospace;
          font-size: 2.1cqw;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          color: rgba(255, 255, 255, 0.5);
        }

        /* Desktop sizing */
        .ps-site--desktop .ps-site-nav {
          padding: 2.2cqw 3.4cqw 1.6cqw;
          font-size: 1.3cqw;
        }
        .ps-site--desktop .ps-site-brand {
          font-size: 1.7cqw;
        }
        .ps-site--desktop .ps-site-hero {
          padding: 3cqw 3.4cqw 0;
          display: flex;
          flex-direction: column;
          align-items: center;
          text-align: center;
        }
        .ps-site--desktop .ps-site-badge {
          font-size: 1.02cqw;
          padding: 0.8cqw 1.8cqw;
          margin-bottom: 2.6cqw;
        }
        .ps-site--desktop .ps-site-title {
          font-size: 5cqw;
          align-items: center;
          margin-bottom: 1.8cqw;
        }
        .ps-site--desktop .ps-site-sub {
          font-size: 1.5cqw;
          line-height: 1.55;
          max-width: 48cqw;
          margin-bottom: 2.4cqw;
        }
        .ps-site--desktop .ps-site-actions {
          gap: 1.2cqw;
          justify-content: center;
        }
        .ps-site--desktop .ps-site-btn {
          font-size: 1.15cqw;
          padding: 1.2cqw 2.3cqw;
        }
        .ps-site--desktop .ps-site-panel {
          margin: auto auto 0;
          width: 78cqw;
          border-radius: 1.4cqw 1.4cqw 0 0;
          padding: 1.6cqw 2cqw 1.8cqw;
        }
        .ps-site--desktop .ps-pv-block {
          font-size: 1.12cqw;
        }
        .ps-site--desktop .ps-pv-doc-row {
          padding: 0.7cqw 0;
        }

        /* Mobile sizing */
        .ps-site--mobile .ps-site-status {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 3.4cqw 7cqw 0;
          gap: 2cqw;
          font-family: var(--font-mono), monospace;
          font-size: 2.9cqw;
          font-weight: 600;
          color: rgba(255, 255, 255, 0.86);
        }
        .ps-site--mobile .ps-site-nav {
          padding: 3.2cqw 6cqw 2cqw;
          font-size: 3.4cqw;
        }
        .ps-site--mobile .ps-site-brand {
          font-size: 4.6cqw;
          gap: 1.8cqw;
        }
        .ps-site--mobile .ps-site-mark {
          width: 4.2cqw;
          height: 4.2cqw;
          border-radius: 1.2cqw;
        }
        .ps-site--mobile .ps-site-hero {
          padding: 5cqw 6cqw 0;
          display: flex;
          flex-direction: column;
          align-items: flex-start;
        }
        .ps-site--mobile .ps-site-badge {
          font-size: 2.35cqw;
          padding: 1.3cqw 2.8cqw;
          margin-bottom: 3.6cqw;
        }
        .ps-site--mobile .ps-site-title {
          font-size: 9cqw;
          margin-bottom: 3.2cqw;
        }
        .ps-site--mobile .ps-site-sub {
          font-size: 3.25cqw;
          line-height: 1.55;
          margin-bottom: 4.2cqw;
        }
        .ps-site--mobile .ps-site-actions {
          gap: 2cqw;
        }
        .ps-site--mobile .ps-site-btn {
          font-size: 2.7cqw;
          padding: 2.7cqw 4.8cqw;
        }
        .ps-site--mobile .ps-site-panel {
          margin: 5.5cqw 5cqw 0;
          padding: 4cqw;
          border-radius: 3.6cqw;
          border-bottom: 1px solid rgba(255, 255, 255, 0.12);
        }
        .ps-site--mobile .ps-pv-block {
          font-size: 2.75cqw;
        }
        .ps-site--mobile .ps-pv-code-line {
          line-height: 1.9;
        }
        .ps-site--mobile .ps-pv-doc-row {
          gap: 1.4cqw 2cqw;
          padding: 1.8cqw 0;
        }
        .ps-site--mobile .ps-pv-row-head {
          gap: 1.6cqw;
          padding-bottom: 2cqw;
          margin-bottom: 1.4cqw;
        }
        .ps-site--mobile .ps-pv-bar {
          height: 1.5cqw;
        }
        .ps-site--mobile .ps-pv-tick {
          gap: 2cqw;
          padding: 1.9cqw 0;
        }
        .ps-site--mobile .ps-pv-code-ok {
          margin-top: 2.2cqw;
          padding: 1.4cqw 2.6cqw;
        }
        .ps-site--mobile .ps-pv-jurors {
          padding: 1.8cqw 0;
          gap: 2.2cqw;
        }
        .ps-site--mobile .ps-pv-jurors i {
          width: 4cqw;
          height: 4cqw;
        }
        .ps-site--mobile .ps-pv-metrics {
          display: grid;
        }

        .ps-screen-img {
          object-fit: cover;
        }
        .ps-screen-img-unused {
          display: none;
        }

        /* Caption */
        .ps-caption {
          display: flex;
          align-items: flex-end;
          justify-content: space-between;
          gap: 20px 32px;
          flex-wrap: wrap;
        }
        .ps-slide--even .ps-caption-text { order: 2; text-align: right; }
        .ps-slide--even .ps-actions { order: 1; justify-content: flex-start; }
        .ps-slide--even .ps-tags { justify-content: flex-end; }

        .ps-caption-text {
          max-width: 620px;
        }
        .ps-eyebrow {
          margin: 0 0 10px;
          font-family: var(--font-mono), monospace;
          font-size: 10px;
          font-weight: 600;
          letter-spacing: 0.16em;
          text-transform: uppercase;
          color: var(--accent);
        }
        .ps-desc {
          margin: 0 0 10px;
          font-family: var(--font-sans), sans-serif;
          font-size: clamp(0.9rem, 1.15vw, 1rem);
          line-height: 1.65;
          color: var(--muted);
          max-width: 58ch;
        }
        .ps-slide--even .ps-desc {
          margin-left: auto;
        }
        .ps-tags {
          margin: 0;
          display: flex;
          flex-wrap: wrap;
          gap: 4px 0;
          font-family: var(--font-mono), monospace;
          font-size: 9px;
          font-weight: 600;
          letter-spacing: 0.14em;
          text-transform: uppercase;
          color: rgba(238, 227, 209, 0.48);
        }
        .ps-tag-dot {
          margin: 0 10px;
          color: var(--accent);
        }

        /* Actions */
        .ps-actions {
          display: flex;
          align-items: center;
          gap: 10px;
          flex-wrap: wrap;
        }
        .ps-btn {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          padding: 11px 20px;
          font-family: var(--font-mono), monospace;
          font-size: 10px;
          font-weight: 700;
          letter-spacing: 0.14em;
          text-transform: uppercase;
          text-decoration: none;
          border-radius: 999px;
          border: 1px solid var(--ink);
          transition: background-color 260ms ease, color 260ms ease, border-color 260ms ease,
            transform 260ms ease;
          white-space: nowrap;
          color: var(--ink);
          background: transparent;
        }
        .ps-btn:hover {
          transform: translateY(-2px);
        }
        .ps-btn--outline:hover {
          background: var(--ink);
          color: #0b0b0e;
        }
        .ps-btn--fill {
          background: var(--accent);
          border-color: var(--accent);
          color: #fffaf6;
        }
        .ps-btn--fill:hover {
          background: #d45535;
          border-color: #d45535;
        }
        .ps-btn--icon {
          width: 42px;
          height: 42px;
          padding: 0;
          justify-content: center;
          border-color: rgba(238, 227, 209, 0.28);
          color: var(--ink);
        }
        .ps-btn--icon:hover {
          background: var(--ink);
          color: #0b0b0e;
          border-color: var(--ink);
        }
        .ps-btn-arrow,
        .ps-arrow {
          transition: transform 260ms ease;
        }
        .ps-btn:hover .ps-btn-arrow {
          transform: translateX(5px);
        }
        .ps-btn:hover .ps-arrow {
          transform: translate(3px, -3px);
        }

        /* Reveal motion */
        .ps-reveal-laptop,
        .ps-reveal-phone {
          opacity: 0;
          transform: translateY(40px);
          transition: opacity 800ms cubic-bezier(0.25, 1, 0.5, 1),
            transform 900ms cubic-bezier(0.25, 1, 0.5, 1);
        }
        .ps-reveal-phone {
          transition-delay: 140ms;
          transform: translateY(56px);
        }
        .ps-mockups--odd .ps-reveal-phone {
          transform: translateY(56px) rotate(-4deg);
        }
        .ps-mockups--even .ps-reveal-phone {
          transform: translateY(56px) rotate(4deg);
        }
        .ps-slide.is-inview .ps-reveal-laptop {
          opacity: 1;
          transform: translateY(0);
        }
        .ps-slide.is-inview .ps-mockups--odd .ps-reveal-phone {
          opacity: 1;
          transform: translateY(0) rotate(-4deg);
        }
        .ps-slide.is-inview .ps-mockups--even .ps-reveal-phone {
          opacity: 1;
          transform: translateY(0) rotate(4deg);
        }

        /* Scroll snap */
        @supports (scroll-snap-type: y proximity) {
          .ps-slides {
            scroll-snap-type: y proximity;
          }
          .ps-slide {
            scroll-snap-align: start;
            scroll-snap-stop: normal;
          }
        }

        /* Tablet */
        @media (max-width: 1100px) {
          .ps-header {
            padding-left: clamp(72px, 10vw, 120px);
            padding-right: clamp(20px, 4vw, 40px);
          }
          .ps-slide-inner {
            padding-left: clamp(72px, 10vw, 120px);
            padding-right: clamp(20px, 4vw, 40px);
          }
          .ps-laptop { width: min(500px, 66vw); }
        }

        /* Mobile */
        @media (max-width: 768px) {
          .ps-header {
            padding: 3.5rem var(--pad-x) 0.75rem;
            flex-direction: column;
            align-items: flex-start;
          }
          .ps-heading {
            text-align: left;
          }
          .ps-rail {
            display: none;
          }
          .ps-slide {
            height: auto;
            min-height: 100svh;
            scroll-margin-top: 24px;
          }
          .ps-slide-inner {
            padding: 24px 20px 40px;
            gap: 22px;
            justify-content: flex-start;
          }
          .ps-mockups {
            min-height: auto;
            padding: 16px 0 10px;
          }
          .ps-laptop {
            display: none;
          }
          .ps-phone {
            position: relative;
            right: auto !important;
            left: auto !important;
            bottom: auto;
            width: min(240px, 64vw);
            margin: 0 auto;
            transform: none !important;
          }
          .ps-mockup-group {
            width: 100%;
            display: flex;
            justify-content: center;
            transform: none !important;
          }
          .ps-ghost {
            font-size: 46vw;
            top: -0.3em;
            left: 50%;
            right: auto;
            transform: translate(-50%, -6%);
          }
          .ps-slide.is-inview .ps-ghost {
            transform: translate(-50%, 0);
          }
          .ps-caption,
          .ps-slide--even .ps-caption {
            flex-direction: column;
            align-items: flex-start;
          }
          .ps-caption-text,
          .ps-slide--even .ps-caption-text {
            order: 1;
            text-align: left;
            max-width: none;
          }
          .ps-actions,
          .ps-slide--even .ps-actions {
            order: 2;
            justify-content: flex-start;
          }
          .ps-slide--even .ps-desc { margin-left: 0; }
          .ps-slide--even .ps-tags { justify-content: flex-start; }
          .ps-slide.is-inview .ps-mockups--odd .ps-reveal-phone,
          .ps-slide.is-inview .ps-mockups--even .ps-reveal-phone {
            transform: none;
          }
          .ps-mockups--odd .ps-reveal-phone,
          .ps-mockups--even .ps-reveal-phone {
            transform: translateY(40px);
          }
        }

        /* Reduced motion */
        @media (prefers-reduced-motion: reduce) {
          .ps-reveal-laptop,
          .ps-reveal-phone,
          .ps-mockups--odd .ps-reveal-phone,
          .ps-mockups--even .ps-reveal-phone {
            opacity: 1 !important;
            transform: none !important;
            transition: none !important;
          }
          .ps-ghost {
            transition: none !important;
            opacity: 0.055;
            transform: none;
          }
          .ps-mockup-group {
            transition: none !important;
            transform: none !important;
          }
          .ps-btn,
          .ps-btn-arrow,
          .ps-arrow,
          .ps-rail-item {
            transition: none !important;
          }
        }
      `}</style>
    </section>
  )
}
