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
  {
    slug: 'skylens',
    title: 'SkyLens',
    category: 'ML & Geospatial',
    year: '2025',
    description:
      'Satellite intelligence that ingests Sentinel-5P data to detect AQI anomalies across Indian geography, served through a FastAPI inference layer.',
    tags: ['FastAPI', 'XGBoost', 'Leaflet.js'],
    url: '',
    github: 'https://github.com/AdityaKumar1511/skylens',
    caseStudyUrl: '/projects/skylens',
    desktopImg: '/projects/skylens-desktop.png',
    mobileImg: '/projects/skylens-mobile.png',
  },
  {
    slug: 'cipherkit',
    title: 'CipherKit',
    category: 'Systems & Dev Tools',
    year: '2026',
    description:
      'A production-grade C++17 static cipher library with zero dependencies, shipped via CMake FetchContent and tested across every major platform.',
    tags: ['C++17', 'CMake', 'CI'],
    url: '',
    github: 'https://github.com/AdityaKumar1511/cipherkit',
    caseStudyUrl: '/projects/cipherkit',
    desktopImg: '/projects/cipherkit-desktop.png',
    mobileImg: '/projects/cipherkit-mobile.png',
  },
  {
    slug: 'portfolio',
    title: 'Portfolio',
    category: 'Concept & Web',
    year: '2026',
    description:
      'This portfolio itself — a hand-built, motion-led showcase designed to frame shipped work with the same care as the systems behind it.',
    tags: ['Next.js', 'GSAP', 'Design'],
    url: '',
    github: 'https://github.com/AdityaKumar1511/portfolio_',
    caseStudyUrl: '',
    desktopImg: '/projects/portfolio-desktop.png',
    mobileImg: '/projects/portfolio-mobile.png',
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
              {/* Black placeholder until real previews are pasted in /public/projects/ */}
              <div className="ps-screen-black" aria-hidden="true" />
              {/*
              <Image
                src={project.desktopImg}
                alt={`${project.title} desktop preview`}
                fill
                className="ps-screen-img"
                sizes="(max-width: 768px) 100vw, 62vw"
              />
              */}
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
              <div className="ps-screen-black" aria-hidden="true" />
              {/*
              <Image
                src={project.mobileImg}
                alt={`${project.title} mobile preview`}
                fill
                className="ps-screen-img"
                sizes="(max-width: 768px) 60vw, 18vw"
              />
              */}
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
