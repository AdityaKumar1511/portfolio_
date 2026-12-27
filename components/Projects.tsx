'use client'

import React, { useRef, useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import projectsData from '@/data/projects.json'
import { SplitReveal } from './SplitReveal'

gsap.registerPlugin(useGSAP, ScrollTrigger)

type ImpactStat = {
  value: string
  label: string
}

type Project = {
  slug: string
  title: string
  category: string
  year: string
  description: string
  tags: string[]
  stats: ImpactStat[]
  url: string
  github: string
  caseStudyUrl: string
  desktopImage?: string
  mobileImage?: string
  desktopOnly?: boolean
}

const dataBySlug = new Map(projectsData.map((p) => [p.slug, p]))

const projects: Project[] = [
  {
    slug: 'dispatchr',
    title: 'Dispatchr',
    category: 'Open Source / Email API',
    year: '2026',
    description:
      'Self-hosted, open-source transactional email API with a Resend-style REST workflow, encrypted multi-tenant BYO-SMTP (AES-256-GCM), DNS TXT verification, pg-boss retries, and HMAC-signed webhooks.',
    tags: ['TypeScript', 'Next.js 15', 'Hono', 'PostgreSQL', 'pg-boss'],
    stats: dataBySlug.get('dispatchr')?.impactStats ?? [
      { value: '56/56', label: 'Tests passing' },
      { value: '28', label: 'REST endpoints' },
      { value: '0', label: 'SDK dependencies' },
    ],
    url: 'https://dispatchr-mauve.vercel.app/',
    github: 'https://github.com/AdityaKumar1511/dispatchr',
    caseStudyUrl: '/projects/dispatchr',
    desktopImage: '/projects/dispatchr-desktop.jpg',
    desktopOnly: true,
  },
  {
    slug: 'dwell',
    title: 'Dwell',
    category: 'Web / Analytics',
    year: '2026',
    description:
      'A document-tracking app. Share a PDF through a trackable link and see who opened it, which pages they read and how long they spent on each, live on a dashboard.',
    tags: ['Next.js', 'React', 'Tailwind', 'Supabase', 'Realtime'],
    stats: dataBySlug.get('dwell')?.impactStats ?? [
      { value: '0', label: 'Recipient logins' },
      { value: 'Per-Page', label: 'Reading time' },
      { value: 'Live', label: 'Dashboard feed' },
    ],
    url: '',
    github: 'https://github.com/AdityaKumar1511/Dwell',
    caseStudyUrl: '/projects/dwell',
  },
  {
    slug: 'arbitrage',
    title: 'Arbitrage',
    category: 'Concept / Web',
    year: '2025',
    description:
      'Real-time crypto price intelligence that scans 50+ assets across exchanges, detects anomalies, and fires automated alerts with sub-second latency.',
    tags: ['Next.js', 'Supabase', 'Resend'],
    stats: dataBySlug.get('arbitrage')?.impactStats ?? [
      { value: '50+', label: 'Assets tracked' },
      { value: '<1s', label: 'Alert latency' },
      { value: '24/7', label: 'Uptime' },
    ],
    url: 'https://arbitrage-henna.vercel.app',
    github: 'https://github.com/AdityaKumar1511/arbitrage',
    caseStudyUrl: '/projects/arbitrage',
  },
  {
    slug: 'nexusforce',
    title: 'NexusForce',
    category: 'Blockchain / Web3',
    year: '2024',
    description:
      'A trustless decentralized escrow where disputes are resolved by an on-chain DAO tribunal with verifiable randomness and IPFS-anchored evidence.',
    tags: ['Wagmi', 'Chainlink VRF', 'Solidity'],
    stats: dataBySlug.get('nexusforce')?.impactStats ?? [
      { value: '0', label: 'Central authority' },
      { value: 'VRF', label: 'Chainlink randomness' },
      { value: 'IPFS', label: 'Evidence storage' },
    ],
    url: 'https://nexus-force.vercel.app',
    github: 'https://github.com/AdityaKumar1511/nexusforce',
    caseStudyUrl: '/projects/nexusforce',
  },
]

const CARD_PALETTES = [
  {
    bg: '#0c0c0e',
    panel: '#08080a',
    border: 'rgba(238, 227, 209, 0.10)',
    pillBg: 'rgba(255, 255, 255, 0.04)',
  },
  {
    bg: '#131317',
    panel: '#0d0d10',
    border: 'rgba(238, 227, 209, 0.13)',
    pillBg: 'rgba(255, 255, 255, 0.05)',
  },
  {
    bg: '#1a1a20',
    panel: '#121216',
    border: 'rgba(238, 227, 209, 0.16)',
    pillBg: 'rgba(255, 255, 255, 0.06)',
  },
  {
    bg: '#222229',
    panel: '#17171d',
    border: 'rgba(238, 227, 209, 0.20)',
    pillBg: 'rgba(255, 255, 255, 0.07)',
  },
]

const SPEC_DOT_COLORS = ['#4ade80', '#f85e34', '#a78bfa']

function displayUrl(url: string, slug: string) {
  if (!url) return `github.com/adityakumar1511/${slug}`
  return url.replace(/^https?:\/\//, '').replace(/\/$/, '')
}

function GithubIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 2C6.477 2 2 6.59 2 12.253c0 4.515 2.865 8.342 6.839 9.693.5.095.682-.221.682-.492 0-.242-.009-.885-.014-1.737-2.782.62-3.369-1.37-3.369-1.37-.454-1.184-1.11-1.5-1.11-1.5-.908-.637.069-.624.069-.624 1.003.072 1.531 1.056 1.531 1.056.892 1.565 2.341 1.113 2.91.851.091-.662.35-1.113.636-1.369-2.22-.259-4.555-1.139-4.555-5.07 0-1.12.389-2.035 1.029-2.753-.103-.26-.446-1.303.098-2.716 0 0 .84-.275 2.75 1.052A9.38 9.38 0 0 1 12 7.96c.85.004 1.705.118 2.504.346 1.909-1.327 2.748-1.052 2.748-1.052.546 1.413.202 2.456.1 2.716.64.718 1.028 1.633 1.028 2.753 0 3.941-2.339 4.809-4.566 5.063.359.317.678.943.678 1.901 0 1.372-.012 2.479-.012 2.816 0 .273.18.591.688.491C19.138 20.592 22 16.767 22 12.253 22 6.59 17.523 2 12 2Z" />
    </svg>
  )
}

function ArrowIcon() {
  return (
    <svg width="11" height="11" viewBox="0 0 14 14" fill="none" aria-hidden="true" className="ps-arrow">
      <path d="M1 13L13 1M13 1H3M13 1V11" stroke="currentColor" strokeWidth="1.4" />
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
  const realShot = device === 'desktop' ? project.desktopImage : project.mobileImage
  if (realShot) {
    return (
      <div className={`ps-real-shot ps-real-shot--${device}`}>
        <div className="ps-real-shot-inner">
          <Image
            src={realShot}
            alt={`${project.title} ${device} preview`}
            fill
            unoptimized
            sizes={
              device === 'desktop'
                ? '(max-width: 980px) 92vw, 640px'
                : '(max-width: 980px) 26vw, 155px'
            }
            className="ps-real-img--cover"
          />
        </div>
      </div>
    )
  }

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

function Mockups({ project }: { project: Project }) {
  const desktopOnly = Boolean(project.desktopOnly)

  return (
    <div className="ps-mockups">
      <div className={`ps-mockup-group${desktopOnly ? ' ps-mockup-group--single' : ''}`}>
        {/* Laptop */}
        <figure className={`ps-laptop${desktopOnly ? ' ps-laptop--full' : ''}`}>
          <div className="ps-laptop-screen">
            <div className="ps-browser-chrome">
              <span className="ps-dots" aria-hidden="true">
                <i className="ps-dot ps-dot--r" />
                <i className="ps-dot ps-dot--y" />
                <i className="ps-dot ps-dot--g" />
              </span>
              <span className="ps-url-pill">{displayUrl(project.url, project.slug)}</span>
            </div>
            <div className={`ps-screen-area${desktopOnly ? ' ps-screen-area--fit' : ''}`}>
              <SitePreview project={project} device="desktop" />
            </div>
          </div>
          <div className="ps-laptop-base" aria-hidden="true">
            <span className="ps-laptop-notch" />
          </div>
        </figure>

        {/* Phone */}
        {!desktopOnly ? (
          <figure className="ps-phone">
            <div className="ps-phone-frame">
              <span className="ps-island" aria-hidden="true" />
              <div className="ps-phone-screen">
                <SitePreview project={project} device="mobile" />
              </div>
              <span className="ps-home-indicator" aria-hidden="true" />
            </div>
          </figure>
        ) : null}
      </div>
    </div>
  )
}

export default function Projects() {
  const sectionRef = useRef<HTMLElement>(null)
  const markerRefs = useRef<(HTMLDivElement | null)[]>([])
  const [active, setActive] = useState(0)

  useGSAP(
    () => {
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      const cards = gsap.utils.toArray<HTMLElement>('.pc-card-wrap')
      const markers = markerRefs.current

      markers.forEach((marker, idx) => {
        if (!marker) return
        ScrollTrigger.create({
          trigger: marker,
          start: 'top 38%',
          end: 'bottom 38%',
          onEnter: () => setActive(idx),
          onEnterBack: () => setActive(idx),
        })
      })

      if (reduced) return

      cards.forEach((card, idx) => {
        const nextMarker = markers[idx + 1]
        if (!nextMarker) return

        const dim = card.querySelector<HTMLElement>('.pc-card-dim')

        if (dim) {
          gsap.fromTo(
            dim,
            { opacity: 0 },
            {
              opacity: 0.48,
              ease: 'none',
              scrollTrigger: {
                trigger: nextMarker,
                start: 'top 98%',
                end: 'top 10%',
                scrub: true,
              },
            }
          )
        }
      })
    },
    { scope: sectionRef }
  )

  return (
    <section
      className="pc-section"
      id="projects"
      ref={sectionRef}
      aria-label="Selected projects"
    >
      {/* Section header (matches other sections) */}
      <div className="pc-header">
        <div className="pc-label">
          <span className="pc-label-line" aria-hidden="true" />
          <span className="pc-label-text">02 // Selected Projects</span>
        </div>
        <SplitReveal
          as="h2"
          lines={['SHIPPED', 'SYSTEMS.']}
          className="pc-heading"
          stagger={0.07}
        />
      </div>

      {/* Stacking folder-tab cards */}
      <div className="pc-stack">
        {projects.map((project, index) => {
          const num = String(index + 1).padStart(2, '0')
          const palette = CARD_PALETTES[index % CARD_PALETTES.length]
          const hasLive = Boolean(project.url)
          const cardStyle = {
            '--i': index,
            '--card-bg': palette.bg,
            '--card-panel': palette.panel,
            '--card-border': palette.border,
            '--card-pill-bg': palette.pillBg,
            zIndex: index + 1,
          } as React.CSSProperties

          return (
            <React.Fragment key={project.slug}>
              {/* Non-sticky flow marker used for active state & scroll stacking triggers */}
              <div
                ref={(el) => {
                  markerRefs.current[index] = el
                }}
                id={`project-${project.slug}`}
                className={`pc-marker ${index === 0 ? 'pc-marker--first' : ''}`}
                aria-hidden="true"
              />

              <article
                className={`pc-card-wrap ${active === index ? 'is-active' : ''}`}
                data-index={index}
                style={cardStyle}
                aria-label={`${project.title} project`}
              >
                {/* Transparent tab row so earlier cards' tab ears stay completely visible */}
                <div className="pc-tab-row" aria-hidden="true">
                  <div className={`pc-tab ${active === index ? 'is-active' : ''}`}>
                    <span className="pc-tab-inner">
                      <span className="pc-tab-label">
                        <span className="pc-tab-prefix">FEATURED </span>
                        <span className="pc-tab-mid">WORK </span>
                        <span>{num}</span>
                      </span>
                    </span>
                  </div>
                </div>

                {/* Solid folder body */}
                <div className="pc-card-body">
                  <div className="pc-card-dim" aria-hidden="true" />
                  <div className="pc-card-body-inner">
                    {/* Top row: Title left, Year / Category / Tech pills right */}
                    <header className="pc-card-header">
                      <h3 className="pc-title">{project.title}</h3>
                      <div className="pc-header-meta">
                        <span className="pc-year">{project.year}</span>
                        <span className="pc-category">{project.category}</span>
                        <div className="pc-tech-pills">
                          {project.tags.slice(0, 4).map((tag) => (
                            <span key={tag} className="pc-tech-pill">
                              {tag}
                            </span>
                          ))}
                        </div>
                      </div>
                    </header>

                    <div className="pc-divider" aria-hidden="true" />

                    {/* 50% about project / 50% reused combined preview */}
                    <div className="pc-body-grid">
                      {/* Left 50%: About */}
                      <div className="pc-info">
                        <p className="pc-desc">{project.description}</p>

                        <div className="pc-specs" role="list" aria-label={`${project.title} highlights`}>
                          {project.stats.slice(0, 3).map((stat, si) => (
                            <div key={stat.label} className="pc-spec-row" role="listitem">
                              <span className="pc-spec-key">
                                <i
                                  className="pc-spec-dot"
                                  style={{ background: SPEC_DOT_COLORS[si % SPEC_DOT_COLORS.length] }}
                                  aria-hidden="true"
                                />
                                <span>{stat.label}</span>
                              </span>
                              <span
                                className={`pc-spec-val ${si === 2 ? 'pc-spec-val--accent' : ''}`}
                              >
                                {stat.value}
                              </span>
                            </div>
                          ))}
                        </div>

                        <div className="pc-actions">
                          {hasLive ? (
                            <a
                              href={project.url}
                              target="_blank"
                              rel="noreferrer noopener"
                              className="pc-btn pc-btn--fill"
                              data-cursor="LIVE"
                            >
                              <span>LIVE SITE</span>
                              <ArrowIcon />
                            </a>
                          ) : (
                            <Link
                              href={project.caseStudyUrl}
                              className="pc-btn pc-btn--fill"
                              data-cursor="STUDY"
                            >
                              <span>CASE STUDY</span>
                              <ArrowIcon />
                            </Link>
                          )}

                          {hasLive && project.caseStudyUrl ? (
                            <Link
                              href={project.caseStudyUrl}
                              className="pc-link"
                              data-cursor="STUDY"
                            >
                              <span>CASE STUDY</span>
                              <ArrowIcon />
                            </Link>
                          ) : null}

                          {project.github ? (
                            <a
                              href={project.github}
                              target="_blank"
                              rel="noreferrer noopener"
                              className="pc-link pc-link--code"
                              aria-label={`${project.title} source code on GitHub`}
                              data-cursor="GITHUB"
                            >
                              <span>CODE</span>
                              <GithubIcon />
                            </a>
                          ) : null}
                        </div>
                      </div>

                      {/* Right 50%: Reused combined laptop + phone preview (no surrounding box) */}
                      <div className="pc-preview-col">
                        <Mockups project={project} />
                      </div>
                    </div>
                  </div>
                </div>
              </article>
            </React.Fragment>
          )
        })}
      </div>

      <style>{`
        .pc-section {
          --ink: #eee3d1;
          --muted: rgba(238, 227, 209, 0.62);
          --accent: #f85e34;
          --accent-hover: #ff7149;
          --line: rgba(238, 227, 209, 0.14);
          --screen: #000000;

          position: relative;
          background: var(--black, #020202);
          color: var(--ink);
          width: 100%;
          padding-bottom: 0;
        }

        /* Section header (matches other sections) */
        .pc-header {
          max-width: 1640px;
          margin: 0 auto;
          padding: clamp(3rem, 6vh, 4.25rem) var(--box-padding) clamp(1rem, 2.2vh, 1.75rem);
          display: flex;
          flex-wrap: wrap;
          align-items: flex-end;
          justify-content: space-between;
          gap: 1.25rem;
        }

        .pc-label {
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .pc-label-line {
          width: 28px;
          height: 2px;
          background: var(--accent);
          flex-shrink: 0;
        }

        .pc-label-text {
          font-family: var(--font-mono), monospace;
          font-size: 10.5px;
          text-transform: uppercase;
          letter-spacing: 0.16em;
          color: var(--accent);
          font-weight: 700;
        }

        .pc-heading {
          margin: 0;
          font-family: var(--font-display), sans-serif;
          font-size: clamp(2.75rem, 6.2vw, 5.75rem);
          font-weight: 700;
          line-height: 0.88;
          letter-spacing: -0.025em;
          text-align: right;
          color: var(--ink);
        }

        /* ── Stacking container (must NOT have overflow: hidden/auto) ── */
        .pc-stack {
          --stack-top: 1vh;
          --tab-h: 38px;
          --tab-w: 204px;
          --tab-chamfer: 28px;
          --tab-step: calc(var(--tab-w) - var(--tab-chamfer));

          position: relative;
          width: 100%;
          max-width: 1680px;
          margin: 0 auto;
          padding: 0 clamp(14px, 2.4vw, 36px) 1vh;
          box-sizing: border-box;
        }

        /* Non-sticky flow markers create smooth scroll spacing between card reveals */
        .pc-marker {
          display: block;
          height: 0;
          margin-top: clamp(90px, 16vh, 180px);
        }
        .pc-marker--first {
          margin-top: 0;
        }

        /* Sticky card wrapper — 98vh height with 1vh gap top and bottom */
        .pc-card-wrap {
          position: sticky;
          top: var(--stack-top);
          width: 100%;
          height: 98vh;
          height: 98svh;
          display: flex;
          flex-direction: column;
        }

        /* Transparent tab row so previous cards' tab ears remain visible */
        .pc-tab-row {
          position: relative;
          z-index: 2;
          display: flex;
          align-items: flex-end;
          flex: 0 0 var(--tab-h);
          height: var(--tab-h);
          background: transparent;
          pointer-events: none;
          margin-bottom: -1px;
        }

        /* Folder tab ear: vertical left |, flat top --------, diagonal right \ */
        .pc-tab {
          position: relative;
          margin: 0;
          margin-left: calc(var(--i) * var(--tab-step));
          width: var(--tab-w);
          height: var(--tab-h);
          background: var(--card-border);
          clip-path: polygon(0 0, calc(100% - var(--tab-chamfer)) 0, 100% 100%, 0 100%);
          flex-shrink: 0;
          user-select: none;
        }

        /* Inner fill inset 1px on left & top (and exact diagonal perpendicular offset) so bottom merges seamlessly */
        .pc-tab-inner {
          position: absolute;
          inset: 1px 0 0 1px;
          background: var(--card-bg);
          clip-path: polygon(
            0 0,
            calc(100% - var(--tab-chamfer) - 0.5px) 0,
            calc(100% - 1.25px) 100%,
            0 100%
          );
          display: flex;
          align-items: center;
          justify-content: flex-start;
          padding: 0 28px 0 18px;
          box-sizing: border-box;
        }

        .pc-tab-label {
          font-family: var(--font-mono), monospace;
          font-size: 10.5px;
          font-weight: 600;
          letter-spacing: 0.14em;
          text-transform: uppercase;
          white-space: nowrap;
          color: rgba(238, 227, 209, 0.5);
          transition: color 220ms ease;
        }
        .pc-tab.is-active .pc-tab-label {
          color: rgba(238, 227, 209, 0.92);
        }

        /* Folder card body */
        .pc-card-body {
          position: relative;
          background: var(--card-bg);
          border: 1px solid var(--card-border);
          border-radius: 0;
          flex: 1 1 0%;
          min-height: 0;
          display: flex;
          flex-direction: column;
          box-shadow: 0 -22px 58px rgba(0, 0, 0, 0.56);
        }

        .pc-card-dim {
          position: absolute;
          inset: 0;
          border-radius: inherit;
          background: #000000;
          opacity: 0;
          pointer-events: none;
          z-index: 10;
        }

        .pc-card-body-inner {
          position: relative;
          z-index: 1;
          flex: 1 1 0%;
          min-height: 0;
          display: flex;
          flex-direction: column;
          padding: clamp(28px, 4.2vh, 46px) clamp(22px, 3.4vw, 52px) clamp(28px, 4vh, 44px);
          box-sizing: border-box;
        }

        /* Header row: big title left, year / category / tags right */
        .pc-card-header {
          display: flex;
          align-items: flex-start;
          justify-content: space-between;
          gap: 20px 32px;
        }

        .pc-title {
          margin: 0;
          font-family: var(--font-display), sans-serif;
          font-size: clamp(2.85rem, 6.4vw, 5.6rem);
          font-weight: 700;
          line-height: 0.86;
          letter-spacing: -0.02em;
          text-transform: uppercase;
          color: #f6f1e9;
        }

        .pc-header-meta {
          display: flex;
          flex-direction: column;
          align-items: flex-end;
          gap: 8px;
          text-align: right;
          padding-top: 2px;
          flex-shrink: 0;
        }

        .pc-year {
          font-family: var(--font-mono), monospace;
          font-size: 11px;
          font-weight: 700;
          letter-spacing: 0.1em;
          color: #f6f1e9;
        }

        .pc-category {
          font-family: var(--font-mono), monospace;
          font-size: 10.5px;
          font-weight: 500;
          letter-spacing: 0.14em;
          text-transform: uppercase;
          color: rgba(238, 227, 209, 0.56);
        }

        .pc-tech-pills {
          display: flex;
          flex-wrap: wrap;
          justify-content: flex-end;
          gap: 6px;
          margin-top: 2px;
        }

        .pc-tech-pill {
          font-family: var(--font-mono), monospace;
          font-size: 10px;
          font-weight: 600;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          color: rgba(238, 227, 209, 0.82);
          background: var(--card-pill-bg);
          border: 1px solid var(--card-border);
          padding: 5px 9px;
          border-radius: 0;
          white-space: nowrap;
        }

        .pc-divider {
          width: 100%;
          border-top: 1px dashed rgba(238, 227, 209, 0.14);
          margin: clamp(18px, 2.8vh, 30px) 0;
          flex-shrink: 0;
        }

        /* 50% / 50% main grid — row height matches preview so info top/bottom align flush */
        .pc-body-grid {
          flex: 0 0 auto;
          margin-block: auto;
          display: grid;
          grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
          gap: clamp(24px, 3.6vw, 56px);
          align-items: stretch;
          min-height: 0;
        }

        /* Left 50%: About project */
        .pc-info {
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          gap: clamp(20px, 2.8vh, 32px);
          height: 100%;
          width: 100%;
          max-width: 500px;
          min-width: 0;
          box-sizing: border-box;
        }

        .pc-desc {
          margin: -0.25em 0 0;
          font-family: var(--font-mono), monospace;
          font-size: clamp(10.5px, 0.86vw, 12px);
          line-height: 1.75;
          letter-spacing: 0.04em;
          text-transform: uppercase;
          color: rgba(238, 227, 209, 0.72);
        }

        .pc-specs {
          width: 100%;
          background: var(--card-panel);
          border: 1px solid var(--card-border);
          border-radius: 0;
        }

        .pc-spec-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 16px;
          padding: 13px 16px;
          border-bottom: 1px solid rgba(238, 227, 209, 0.07);
        }
        .pc-spec-row:last-child {
          border-bottom: 0;
        }

        .pc-spec-key {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          font-family: var(--font-mono), monospace;
          font-size: 10.5px;
          font-weight: 500;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          color: rgba(238, 227, 209, 0.6);
        }

        .pc-spec-dot {
          width: 6px;
          height: 6px;
          border-radius: 50%;
          flex-shrink: 0;
        }

        .pc-spec-val {
          font-family: var(--font-mono), monospace;
          font-size: 10.5px;
          font-weight: 700;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          color: #f6f1e9;
          white-space: nowrap;
        }

        .pc-spec-val--accent {
          color: var(--accent);
        }

        .pc-actions {
          display: flex;
          align-items: center;
          flex-wrap: wrap;
          gap: 20px;
        }

        .pc-btn {
          display: inline-flex;
          align-items: center;
          gap: 9px;
          padding: 12px 22px;
          font-family: var(--font-mono), monospace;
          font-size: 10.5px;
          font-weight: 700;
          letter-spacing: 0.14em;
          text-transform: uppercase;
          text-decoration: none;
          border-radius: 0;
          border: 1px solid transparent;
          white-space: nowrap;
          transition: background-color 240ms ease, transform 240ms ease, color 240ms ease;
        }

        .pc-btn--fill {
          background: var(--accent);
          border-color: var(--accent);
          color: #0b0b0e;
        }
        .pc-btn--fill:hover {
          background: var(--accent-hover);
          border-color: var(--accent-hover);
          transform: translateY(-2px);
        }

        .pc-link {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          font-family: var(--font-mono), monospace;
          font-size: 10.5px;
          font-weight: 600;
          letter-spacing: 0.14em;
          text-transform: uppercase;
          text-decoration: none;
          color: rgba(238, 227, 209, 0.72);
          transition: color 220ms ease, transform 220ms ease;
          white-space: nowrap;
        }
        .pc-link:hover {
          color: #f6f1e9;
          transform: translateY(-1px);
        }

        .ps-arrow {
          transition: transform 240ms ease;
        }
        .pc-btn:hover .ps-arrow,
        .pc-link:hover .ps-arrow {
          transform: translate(2px, -2px);
        }

        /* Right 50%: Reused combined laptop + phone preview (directly on card surface) */
        .pc-preview-col {
          display: flex;
          align-items: center;
          justify-content: center;
          min-width: 0;
          width: 100%;
          padding: 0;
        }

        /* ── Mockups (reused combined laptop + phone) ── */
        .ps-mockups {
          position: relative;
          width: 100%;
          display: flex;
          align-items: center;
          justify-content: center;
          box-sizing: border-box;
        }

        .ps-mockup-group {
          position: relative;
          width: min(100%, 600px);
        }

        .ps-mockup-group--single {
          width: min(100%, 680px);
        }

        /* Laptop */
        .ps-laptop {
          position: relative;
          width: 88%;
          margin: 0;
          z-index: 2;
          filter: drop-shadow(0 24px 48px rgba(0, 0, 0, 0.48));
        }

        .ps-laptop--full {
          width: 100%;
        }

        .ps-laptop-screen {
          background: #141416;
          border: 1px solid rgba(238, 227, 209, 0.18);
          border-radius: 10px 10px 0 0;
          padding: 7px 7px 0;
          overflow: hidden;
        }

        .ps-browser-chrome {
          height: 26px;
          display: flex;
          align-items: center;
          gap: 10px;
          padding: 0 9px;
          background: #1c1c1f;
          border: 1px solid rgba(238, 227, 209, 0.08);
          border-bottom: 0;
          border-radius: 5px 5px 0 0;
        }

        .ps-dots {
          display: inline-flex;
          gap: 5px;
          flex-shrink: 0;
        }

        .ps-dot {
          width: 6px;
          height: 6px;
          border-radius: 50%;
          display: block;
        }
        .ps-dot--r { background: #ff5f57; }
        .ps-dot--y { background: #febc2e; }
        .ps-dot--g { background: #28c840; }

        .ps-url-pill {
          font-family: var(--font-mono), monospace;
          font-size: 7.5px;
          letter-spacing: 0.06em;
          color: rgba(238, 227, 209, 0.58);
          background: rgba(0, 0, 0, 0.35);
          padding: 3px 9px;
          border-radius: 999px;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
          max-width: 72%;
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

        .ps-screen-area--fit {
          aspect-ratio: 1920 / 893;
          background: #ffffff;
          border: 0;
        }

        .ps-screen-black {
          position: absolute;
          inset: 0;
          background: #000;
        }

        .ps-real-shot {
          position: absolute;
          inset: 0;
          display: flex;
          flex-direction: column;
          background: #ffffff;
        }

        .ps-real-shot--mobile {
          padding-top: 18%;
        }

        .ps-real-shot-inner {
          position: relative;
          width: 100%;
          flex: 1;
          min-height: 0;
          background: #ffffff;
        }

        .ps-real-img--cover {
          object-fit: cover;
          object-position: top center;
        }

        .ps-laptop-base {
          height: 10px;
          background: linear-gradient(180deg, #2a2a2d 0%, #141416 100%);
          border: 1px solid rgba(238, 227, 209, 0.14);
          border-top: 1px solid rgba(238, 227, 209, 0.22);
          border-radius: 0 0 8px 8px;
          position: relative;
          margin: 0 -2.5%;
        }

        .ps-laptop-notch {
          position: absolute;
          top: 0;
          left: 50%;
          transform: translateX(-50%);
          width: 14%;
          height: 4px;
          background: #0e0e10;
          border-radius: 0 0 5px 5px;
        }

        /* Phone (overlapping laptop in combined preview) */
        .ps-phone {
          position: absolute;
          right: 1%;
          bottom: 1.5%;
          width: 25.5%;
          min-width: 84px;
          margin: 0;
          z-index: 5;
          transform: rotate(-4deg);
          filter: drop-shadow(0 18px 36px rgba(0, 0, 0, 0.56));
        }

        .ps-phone-frame {
          background: #141416;
          border: 2px solid rgba(238, 227, 209, 0.22);
          border-radius: 24px;
          padding: 5px;
          position: relative;
        }

        .ps-island {
          position: absolute;
          top: 10px;
          left: 50%;
          transform: translateX(-50%);
          width: 34%;
          height: 10px;
          background: #000;
          border-radius: 999px;
          z-index: 3;
        }

        .ps-phone-screen {
          position: relative;
          width: 100%;
          aspect-ratio: 430 / 932;
          background: var(--screen);
          border-radius: 18px;
          overflow: hidden;
          border: 1px solid rgba(238, 227, 209, 0.06);
        }

        .ps-home-indicator {
          display: block;
          width: 36%;
          height: 3px;
          background: rgba(238, 227, 209, 0.28);
          border-radius: 999px;
          margin: 6px auto 1px;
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

        /* Tablet: stack 50/50 columns vertically, keep compact tabs */
        @media (max-width: 980px) {
          .pc-stack {
            --tab-w: 146px;
            --tab-chamfer: 22px;
            --tab-h: 34px;
          }
          .pc-tab-prefix {
            display: none;
          }
          .pc-tab-inner {
            padding: 0 22px 0 14px;
          }
          .pc-card-wrap {
            height: auto;
            min-height: 98svh;
          }
          .pc-card-body {
            flex: 1 0 auto;
            min-height: 0;
          }
          .pc-card-body-inner {
            flex: 1 0 auto;
          }
          .pc-body-grid {
            grid-template-columns: 1fr;
            gap: 28px;
          }
          .pc-info {
            max-width: none;
          }
          .ps-mockup-group {
            width: min(100%, 540px);
          }
        }

        /* Mobile */
        @media (max-width: 640px) {
          .pc-header {
            padding: 3.5rem var(--pad-x) 1.5rem;
            flex-direction: column;
            align-items: flex-start;
          }
          .pc-heading {
            text-align: left;
          }
          .pc-stack {
            --stack-top: 1vh;
            --tab-h: 32px;
            --tab-w: 78px;
            --tab-chamfer: 16px;
            padding-inline: 10px;
          }
          .pc-marker {
            margin-top: 72px;
          }
          .pc-tab-prefix,
          .pc-tab-mid {
            display: none;
          }
          .pc-tab-inner {
            padding: 0 16px 0 14px;
          }
          .pc-card-body-inner {
            padding: 20px 16px 24px;
          }
          .pc-card-header {
            flex-direction: column;
            align-items: flex-start;
            gap: 12px;
          }
          .pc-header-meta {
            align-items: flex-start;
            text-align: left;
          }
          .pc-tech-pills {
            justify-content: flex-start;
          }
          .pc-specs {
            max-width: none;
          }
          .pc-spec-row {
            padding: 11px 12px;
          }
          .pc-preview-col {
            padding: 12px 4px 20px;
          }
          .ps-phone {
            width: 26%;
            min-width: 68px;
          }
          .ps-phone-frame {
            border-radius: 16px;
            padding: 4px;
          }
          .ps-phone-screen {
            border-radius: 12px;
          }
          .ps-island {
            top: 7px;
            height: 7px;
          }
        }

        /* Reduced motion */
        @media (prefers-reduced-motion: reduce) {
          .pc-tab,
          .pc-tab-label,
          .pc-btn,
          .pc-link,
          .ps-arrow {
            transition: none !important;
          }
        }
      `}</style>
    </section>
  )
}
