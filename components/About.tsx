'use client'

import { useRef, useState } from 'react'
import Link from 'next/link'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import meta from '@/data/meta.json'
import { SplitReveal } from './SplitReveal'
import { ArrowUpRight } from './ArrowIcon'

gsap.registerPlugin(useGSAP, ScrollTrigger)

type Service = {
  num: string
  title: string
  detail: string
  deliverables: string[]
  stack: string[]
  project: {
    name: string
    href: string
  }
}

const SERVICES: Service[] = [
  {
    num: '01',
    title: 'Full-Stack Web',
    detail: 'End-to-end Next.js, React, and TypeScript apps engineered with clean state, crisp responsive UI, and fast page loads.',
    deliverables: ['App architecture & routing', 'Responsive UI systems', 'Auth & live dashboards'],
    stack: ['TYPESCRIPT', 'REACT / NEXT.JS', 'NODE.JS / HONO'],
    project: { name: 'Dwell', href: '/projects/dwell' },
  },
  {
    num: '02',
    title: 'Backend & APIs',
    detail: 'REST services in Hono, Node.js, and Go designed around strict contracts, retries, and predictable error paths.',
    deliverables: ['REST endpoint design', 'Auth keys & rate limits', 'Delivery webhooks & logs'],
    stack: ['TYPESCRIPT', 'GO / C++', 'NODE.JS / HONO', 'POSTGRESQL'],
    project: { name: 'Dispatchr', href: '/projects/dispatchr' },
  },
  {
    num: '03',
    title: 'System Design',
    detail: 'Reliable background queues, idempotency, and data schemas that stay readable and resilient under real load.',
    deliverables: ['Queue & worker pipelines', 'Fault-tolerant state flows', 'Containerized deployments'],
    stack: ['GO / C++', 'POSTGRESQL', 'DOCKER'],
    project: { name: 'Dispatchr', href: '/projects/dispatchr' },
  },
  {
    num: '04',
    title: 'Applied ML',
    detail: 'Practical Python and XGBoost pipelines wrapped behind clean inference APIs and real-time monitoring.',
    deliverables: ['Feature & training pipelines', 'Fast inference endpoints', 'Real-time signal alerts'],
    stack: ['PYTHON / ML', 'POSTGRESQL', 'DOCKER'],
    project: { name: 'Arbitrage', href: '/projects/arbitrage' },
  },
  {
    num: '05',
    title: 'Database & Queues',
    detail: 'PostgreSQL, Drizzle ORM, row-level security policies, and pg-boss job queues on a single source of truth.',
    deliverables: ['Relational schema design', 'RLS workspace isolation', 'Transactional job queues'],
    stack: ['POSTGRESQL', 'SUPABASE', 'NODE.JS / HONO'],
    project: { name: 'Dwell', href: '/projects/dwell' },
  },
  {
    num: '06',
    title: 'Web3 & Contracts',
    detail: 'Solidity smart contracts, Chainlink VRF dispute flows, and IPFS-anchored evidence with trustless payouts.',
    deliverables: ['Escrow & multi-sig logic', 'Verifiable VRF selection', 'On-chain frontend hooks'],
    stack: ['TYPESCRIPT', 'REACT / NEXT.JS'],
    project: { name: 'NexusForce', href: '/projects/nexusforce' },
  },
]

const TECH_STACK = [
  'TYPESCRIPT',
  'REACT / NEXT.JS',
  'GO / C++',
  'NODE.JS / HONO',
  'POSTGRESQL',
  'SUPABASE',
  'PYTHON / ML',
  'DOCKER',
]

export default function About() {
  const sectionRef = useRef<HTMLElement>(null)
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null)
  const [hoveredService, setHoveredService] = useState<number | null>(null)
  const [hoveredTech, setHoveredTech] = useState<string | null>(null)

  const activeServiceIndex = hoveredTech ? null : (hoveredService ?? selectedIndex)
  const activeService = activeServiceIndex !== null ? SERVICES[activeServiceIndex] : null
  const blueprintService = selectedIndex !== null ? SERVICES[selectedIndex] : null

  const linkedTechSet = new Set(activeService?.stack ?? [])
  const hasServiceHighlight = activeService !== null
  const hasTechHighlight = hoveredTech !== null

  useGSAP(
    () => {
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      if (reduced) return

      const section = sectionRef.current
      if (!section) return

      // #3 Curtain split reveal unfolding outward from the center orange spine
      const tl = gsap.timeline({
        defaults: { ease: 'power4.out' },
        scrollTrigger: {
          trigger: section,
          start: 'top 76%',
          once: true,
        },
      })

      tl.fromTo(
        '.ab3-panel--services',
        { clipPath: 'inset(0% 0% 0% 100%)' },
        { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.95, clearProps: 'clipPath' },
        0
      )
        .fromTo(
          '.ab3-panel--stack',
          { clipPath: 'inset(0% 100% 0% 0%)' },
          { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.95, clearProps: 'clipPath' },
          0
        )
        .fromTo(
          '.ab3-dash',
          { scaleX: 0 },
          { scaleX: 1, duration: 0.65, stagger: 0.08, transformOrigin: 'left center', clearProps: 'transform' },
          0.32
        )
        .fromTo(
          '.ab3-service-row',
          { opacity: 0, y: 12 },
          { opacity: 1, y: 0, duration: 0.55, stagger: 0.045, clearProps: 'transform,opacity' },
          0.36
        )
        .fromTo(
          '.ab3-tech-item',
          { opacity: 0, x: 14 },
          { opacity: 1, x: 0, duration: 0.5, stagger: 0.04, clearProps: 'transform,opacity' },
          0.36
        )
        .fromTo(
          '.ab3-manifesto-copy',
          { opacity: 0, y: 14 },
          { opacity: 1, y: 0, duration: 0.6, stagger: 0.07, clearProps: 'transform,opacity' },
          0.2
        )
    },
    { scope: sectionRef }
  )

  return (
    <section id="about" ref={sectionRef} className="ab3-section" aria-label="About, services, and tech stack">
      <div className="ab3-grid">
        {/* ── Panel 1: Services (Black) ── */}
        <div
          className="ab3-panel ab3-panel--services"
          onMouseLeave={() => setHoveredService(null)}
        >
          <div className="ab3-grain" aria-hidden="true" />
          <div className="ab3-panel-inner">
            <span className="ab3-section-idx" aria-hidden="true">{'01 // ABOUT'}</span>
            <div className="ab3-head">
              <SplitReveal as="h2" lines={['SERVICES']} className="ab3-title" stagger={0.07} />
              <span className="ab3-dash" aria-hidden="true" />
            </div>

            <div className="ab3-content ab3-services-list" role="list">
              {SERVICES.map((item, idx) => {
                const isSelected = selectedIndex === idx
                const isTechMatch = hasTechHighlight && item.stack.includes(hoveredTech)
                const isDimmed =
                  (hasTechHighlight && !isTechMatch) ||
                  (!hasTechHighlight && activeServiceIndex !== null && activeServiceIndex !== idx)

                return (
                  <div
                    key={item.num}
                    className={[
                      'ab3-service-row',
                      isSelected ? 'is-selected' : '',
                      isTechMatch ? 'is-linked' : '',
                      isDimmed ? 'is-dimmed' : '',
                    ]
                      .filter(Boolean)
                      .join(' ')}
                    role="listitem"
                  >
                    <button
                      type="button"
                      className="ab3-service-btn"
                      onMouseEnter={() => setHoveredService(idx)}
                      onFocus={() => setHoveredService(idx)}
                      onBlur={() => setHoveredService(null)}
                      onClick={() => setSelectedIndex(isSelected ? null : idx)}
                      aria-expanded={isSelected}
                      aria-controls="about-center-panel"
                    >
                      <span className="ab3-service-num">{item.num}</span>
                      <span className="ab3-service-name">{item.title}</span>
                      <span className="ab3-service-plus" aria-hidden="true">+</span>
                    </button>
                  </div>
                )
              })}
            </div>
          </div>
        </div>

        {/* ── Panel 2: About Me Manifesto / Interactive Blueprint (Burnt Orange) ── */}
        <div className="ab3-panel ab3-panel--manifesto" id="about-center-panel">
          <div className="ab3-grain ab3-grain--manifesto" aria-hidden="true" />
          <div className="ab3-panel-inner">
            <div className="ab3-head">
              {blueprintService ? (
                <h2 className="ab3-title ab3-title--manifesto ab3-title--blueprint" key={blueprintService.num}>
                  {`${blueprintService.num} // ${blueprintService.title}`}
                </h2>
              ) : (
                <SplitReveal as="h2" lines={['ABOUT ME']} className="ab3-title ab3-title--manifesto" stagger={0.07} />
              )}
              <span className="ab3-dash ab3-dash--manifesto" aria-hidden="true" />
            </div>

            {blueprintService ? (
              <div className="ab3-content ab3-blueprint" key={`bp-${blueprintService.num}`}>
                <div className="ab3-blueprint-body">
                  <p className="ab3-manifesto-copy">{blueprintService.detail}</p>

                  <div className="ab3-bp-block">
                    <span className="ab3-bp-label">WHAT I BUILD</span>
                    <ul className="ab3-bp-deliverables">
                      {blueprintService.deliverables.map((d) => (
                        <li key={d}>{d}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="ab3-bp-block">
                    <span className="ab3-bp-label">MATCHED STACK</span>
                    <div className="ab3-bp-tags">
                      {blueprintService.stack.map((tech) => (
                        <span key={tech} className="ab3-bp-tag">
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="ab3-manifesto-actions">
                  <Link href={blueprintService.project.href} className="ab3-rect-btn ab3-rect-btn--solid">
                    <span>{blueprintService.project.name}</span>
                    <ArrowUpRight size={12} />
                  </Link>
                  <button
                    type="button"
                    className="ab3-rect-btn ab3-rect-btn--outline"
                    onClick={() => setSelectedIndex(null)}
                  >
                    <span>← ABOUT ME</span>
                  </button>
                </div>
              </div>
            ) : (
              <div className="ab3-content ab3-manifesto-content" key="manifesto-default">
                <div className="ab3-manifesto-body">
                  <p className="ab3-manifesto-copy">
                    {meta.year.toUpperCase()} AT {meta.college.toUpperCase()}. I BUILD
                    FULL-STACK PRODUCTS &amp; APPLIED-ML SYSTEMS THAT HOLD UP UNDER
                    REAL LOAD.
                  </p>

                  <p className="ab3-manifesto-copy">
                    I BUILD WITH PURPOSE.
                    <br />
                    I SHIP WITH PRECISION.
                    <br />
                    I CARE ABOUT EVERY PATH.
                  </p>

                  <p className="ab3-manifesto-copy ab3-manifesto-tagline">
                    NO HYPE. ONLY SYSTEMS.
                  </p>
                </div>

                <div className="ab3-manifesto-actions">
                  <a href={meta.github} target="_blank" rel="noreferrer" className="ab3-rect-btn ab3-rect-btn--solid">
                    <span>GITHUB</span>
                    <ArrowUpRight size={12} />
                  </a>
                  <a href={meta.resumeUrl} target="_blank" rel="noreferrer" className="ab3-rect-btn ab3-rect-btn--outline">
                    <span>RESUME</span>
                    <ArrowUpRight size={12} />
                  </a>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* ── Panel 3: Tech Stack (Black) ── */}
        <div
          className="ab3-panel ab3-panel--stack"
          onMouseLeave={() => setHoveredTech(null)}
        >
          <div className="ab3-grain" aria-hidden="true" />
          <div className="ab3-panel-inner">
            <div className="ab3-head">
              <SplitReveal as="h2" lines={['TECH STACK']} className="ab3-title" stagger={0.07} />
              <span className="ab3-dash" aria-hidden="true" />
            </div>

            <ul className="ab3-content ab3-tech-list" aria-label="Technical stack">
              {TECH_STACK.map((tech) => {
                const isLinked = hasServiceHighlight && linkedTechSet.has(tech)
                const isSelfHovered = hoveredTech === tech
                const isDimmed =
                  (hasServiceHighlight && !isLinked) ||
                  (hasTechHighlight && !isSelfHovered)

                return (
                  <li
                    key={tech}
                    className={[
                      'ab3-tech-item',
                      isLinked ? 'is-linked' : '',
                      isDimmed ? 'is-dimmed' : '',
                    ]
                      .filter(Boolean)
                      .join(' ')}
                    onMouseEnter={() => setHoveredTech(tech)}
                  >
                    <span className="ab3-tech-name">{tech}</span>
                    <span className="ab3-tech-sq" aria-hidden="true" />
                  </li>
                )
              })}
            </ul>
          </div>
        </div>
      </div>

      <style>{`
        .ab3-section {
          position: relative;
          width: 100%;
          height: 100vh;
          height: 100svh;
          background: #d84005;
          color: #ebe4d6;
          overflow: hidden;
        }

        .ab3-grid {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          width: 100%;
          height: 100%;
        }

        .ab3-panel {
          position: relative;
          display: flex;
          flex-direction: column;
          min-width: 0;
          height: 100%;
          overflow: hidden;
        }

        .ab3-panel--services,
        .ab3-panel--stack {
          background: #0d0d0c;
          color: #ebe4d6;
        }

        .ab3-panel--manifesto {
          background: #d84005;
          color: #fff8f0;
        }

        .ab3-grain {
          position: absolute;
          inset: 0;
          pointer-events: none;
          opacity: 0.045;
          mix-blend-mode: soft-light;
          background-image: var(--grain-url);
          background-size: 180px 180px;
          z-index: 0;
        }

        .ab3-grain--manifesto {
          opacity: 0.06;
          mix-blend-mode: multiply;
        }

        /* Identical outer padding & heading row across all 3 panels so top & bottom edges match flush */
        .ab3-panel-inner {
          position: relative;
          z-index: 2;
          flex: 1;
          min-height: 0;
          display: flex;
          flex-direction: column;
          padding: clamp(2.75rem, 6vh, 4.5rem) clamp(2rem, 3.8vw, 4rem) clamp(4.25rem, 9.5vh, 6.5rem);
          box-sizing: border-box;
        }

        .ab3-section-idx {
          position: absolute;
          top: clamp(1.1rem, 2.4vh, 1.8rem);
          left: clamp(2rem, 3.8vw, 4rem);
          font-family: var(--font-mono), monospace;
          font-size: 10.5px;
          font-weight: 700;
          letter-spacing: 0.16em;
          color: #f85e34;
          opacity: 0.9;
        }

        /* Headings + crisp thick horizontal dash (all on one single baseline) */
        .ab3-head {
          display: flex;
          align-items: center;
          gap: 1.1rem;
          margin-bottom: clamp(3.25rem, 8vh, 5.5rem);
          flex-shrink: 0;
          min-height: clamp(2.55rem, 3.7vw, 3.85rem);
        }

        .ab3-title {
          margin: 0;
          font-family: var(--font-display), sans-serif;
          font-size: clamp(2.55rem, 3.7vw, 3.85rem);
          font-weight: 700;
          line-height: 0.9;
          letter-spacing: -0.015em;
          text-transform: uppercase;
          color: #ebe4d6;
          white-space: nowrap;
        }

        .ab3-title--manifesto {
          color: #fff8f0;
        }

        .ab3-title--blueprint {
          font-size: clamp(1.85rem, 2.55vw, 2.7rem);
          white-space: normal;
          line-height: 0.96;
          animation: ab3SwapIn 360ms cubic-bezier(0.22, 1, 0.36, 1) both;
        }

        .ab3-dash {
          display: block;
          width: clamp(26px, 3vw, 42px);
          height: 5px;
          background: #ebe4d6;
          flex-shrink: 0;
        }

        .ab3-dash--manifesto {
          background: #fff8f0;
        }

        /* Shared content frame across all 3 columns so top of para & bottom of buttons align with left/right lists */
        .ab3-content {
          flex: 1;
          min-height: 0;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
        }

        /* ── Panel 1: Services rows (cream on black + #1 cross-panel highlight) ── */
        .ab3-services-list {
          display: flex;
          flex-direction: column;
        }

        .ab3-service-row {
          border-bottom: 1px solid rgba(235, 228, 214, 0.22);
          transition: opacity 220ms ease, border-color 220ms ease;
        }
        .ab3-service-row:first-child .ab3-service-btn {
          padding-top: 0;
        }
        .ab3-service-row:last-child {
          border-bottom: 0;
        }
        .ab3-service-row:last-child .ab3-service-btn {
          padding-bottom: 0;
        }

        .ab3-service-row.is-dimmed {
          opacity: 0.28;
        }

        .ab3-service-row.is-linked,
        .ab3-service-row.is-selected {
          border-bottom-color: rgba(248, 94, 52, 0.65);
        }

        .ab3-service-btn {
          width: 100%;
          appearance: none;
          border: 0;
          background: transparent;
          color: inherit;
          padding: clamp(0.85rem, 1.8vh, 1.35rem) 0;
          display: grid;
          grid-template-columns: 38px minmax(0, 1fr) 20px;
          align-items: center;
          gap: 10px;
          text-align: left;
          cursor: pointer;
          transition: color 200ms ease, transform 200ms ease;
        }

        .ab3-service-btn:hover,
        .ab3-service-row.is-selected .ab3-service-btn {
          color: #f85e34;
        }

        .ab3-service-row.is-linked .ab3-service-btn {
          color: #fff8f0;
          transform: translateX(4px);
        }
        .ab3-service-row.is-linked .ab3-service-num,
        .ab3-service-row.is-linked .ab3-service-plus {
          color: #f85e34;
        }

        .ab3-service-num {
          font-family: var(--font-display), sans-serif;
          font-size: clamp(1.15rem, 1.4vw, 1.38rem);
          font-weight: 700;
          line-height: 1;
          letter-spacing: 0.01em;
          transition: color 200ms ease;
        }

        .ab3-service-name {
          font-family: var(--font-mono), monospace;
          font-size: clamp(10.5px, 0.88vw, 12px);
          font-weight: 500;
          letter-spacing: 0.08em;
          text-transform: uppercase;
        }

        .ab3-service-plus {
          font-family: var(--font-mono), monospace;
          font-size: 15px;
          font-weight: 700;
          line-height: 1;
          text-align: right;
          transition: transform 240ms cubic-bezier(0.22, 1, 0.36, 1), color 200ms ease;
        }
        .ab3-service-row.is-selected .ab3-service-plus {
          transform: rotate(45deg);
        }

        /* ── Panel 2: Orange Manifesto & #2 Blueprint view ── */
        .ab3-manifesto-content,
        .ab3-blueprint {
          position: relative;
          z-index: 2;
          animation: ab3SwapIn 380ms cubic-bezier(0.22, 1, 0.36, 1) both;
        }

        @keyframes ab3SwapIn {
          from {
            opacity: 0;
            transform: translateY(10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .ab3-manifesto-body,
        .ab3-blueprint-body {
          display: flex;
          flex-direction: column;
          gap: clamp(1.35rem, 2.8vh, 2.15rem);
        }

        .ab3-manifesto-copy {
          margin: 0;
          font-family: var(--font-mono), monospace;
          font-size: clamp(11px, 0.92vw, 13px);
          font-weight: 500;
          line-height: 1.7;
          letter-spacing: 0.06em;
          text-transform: uppercase;
          color: #fff8f0;
          max-width: 34ch;
        }

        .ab3-manifesto-tagline {
          font-style: italic;
          font-size: clamp(10.5px, 0.86vw, 12px);
          line-height: 1.5;
          white-space: nowrap;
          max-width: none;
          color: rgba(255, 248, 240, 0.92);
        }

        .ab3-bp-block {
          display: flex;
          flex-direction: column;
          gap: 10px;
        }

        .ab3-bp-label {
          font-family: var(--font-mono), monospace;
          font-size: 10.5px;
          font-weight: 700;
          letter-spacing: 0.16em;
          text-transform: uppercase;
          color: rgba(255, 248, 240, 0.72);
        }

        .ab3-bp-deliverables {
          list-style: none;
          margin: 0;
          padding: 0;
          display: flex;
          flex-direction: column;
          gap: 7px;
        }

        .ab3-bp-deliverables li {
          position: relative;
          padding-left: 14px;
          font-family: var(--font-mono), monospace;
          font-size: clamp(10px, 0.82vw, 11px);
          font-weight: 500;
          letter-spacing: 0.05em;
          text-transform: uppercase;
          color: #fff8f0;
        }
        .ab3-bp-deliverables li::before {
          content: '';
          position: absolute;
          left: 0;
          top: 0.55em;
          width: 5px;
          height: 5px;
          background: #fff8f0;
        }

        .ab3-bp-tags {
          display: flex;
          flex-wrap: wrap;
          gap: 6px;
        }

        .ab3-bp-tag {
          font-family: var(--font-mono), monospace;
          font-size: 10px;
          font-weight: 700;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          color: #fff8f0;
          border: 1px solid rgba(255, 248, 240, 0.55);
          padding: 5px 9px;
          border-radius: 0;
          white-space: nowrap;
        }

        .ab3-manifesto-actions {
          display: flex;
          align-items: center;
          flex-wrap: wrap;
          gap: 12px;
          margin-top: auto;
        }

        .ab3-rect-btn {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          height: 44px;
          padding: 0 22px;
          border-radius: 0;
          font-family: var(--font-mono), monospace;
          font-size: 10.5px;
          font-weight: 700;
          letter-spacing: 0.14em;
          text-transform: uppercase;
          text-decoration: none;
          white-space: nowrap;
          cursor: pointer;
          transition: background-color 200ms ease, color 200ms ease, border-color 200ms ease, transform 200ms ease;
        }
        .ab3-rect-btn:hover {
          transform: translateY(-2px);
        }

        .ab3-rect-btn--solid {
          background: #fff8f0;
          color: #0d0d0c;
          border: 1px solid #fff8f0;
        }
        .ab3-rect-btn--solid:hover {
          background: #0d0d0c;
          color: #fff8f0;
          border-color: #0d0d0c;
        }

        .ab3-rect-btn--outline {
          background: transparent;
          color: #fff8f0;
          border: 1px solid rgba(255, 248, 240, 0.72);
        }
        .ab3-rect-btn--outline:hover {
          background: #fff8f0;
          color: #0d0d0c;
          border-color: #fff8f0;
        }

        /* ── Panel 3: Tech Stack (#1 highlight + #4 kinetic inverted row snap) ── */
        .ab3-tech-list {
          list-style: none;
          margin: 0;
          padding: 0;
        }

        .ab3-tech-item {
          position: relative;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 16px;
          padding: 0.5rem 0.75rem;
          margin: -0.5rem -0.75rem;
          cursor: default;
          overflow: hidden;
          transition: opacity 220ms ease;
        }

        .ab3-tech-item::before {
          content: '';
          position: absolute;
          inset: 0;
          background: #ebe4d6;
          transform: scaleX(0);
          transform-origin: right center;
          transition: transform 280ms cubic-bezier(0.22, 1, 0.36, 1);
          z-index: 0;
        }

        .ab3-tech-item.is-dimmed {
          opacity: 0.26;
        }

        .ab3-tech-item:hover::before {
          transform: scaleX(1);
        }

        .ab3-tech-name,
        .ab3-tech-sq {
          position: relative;
          z-index: 1;
        }

        .ab3-tech-name {
          font-family: var(--font-mono), monospace;
          font-size: clamp(10.5px, 0.88vw, 12px);
          font-weight: 500;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          color: rgba(235, 228, 214, 0.9);
          transition: transform 220ms cubic-bezier(0.22, 1, 0.36, 1), color 200ms ease;
        }

        .ab3-tech-sq {
          width: 9px;
          height: 9px;
          background: #ebe4d6;
          flex-shrink: 0;
          transition: background-color 200ms ease, transform 200ms ease;
        }

        /* Cross-panel link state from hovering/selecting a service */
        .ab3-tech-item.is-linked .ab3-tech-name {
          color: #fff8f0;
          transform: translateX(4px);
        }
        .ab3-tech-item.is-linked .ab3-tech-sq {
          background: #f85e34;
          transform: scale(1.22);
        }

        /* Inverted snap state when directly hovering a tech row */
        .ab3-tech-item:hover .ab3-tech-name {
          color: #0d0d0c;
          font-weight: 700;
          transform: translateX(4px);
        }
        .ab3-tech-item:hover .ab3-tech-sq {
          background: #e04606;
          transform: scale(1.15);
        }

        /* ── Tablet & Mobile ── */
        @media (max-width: 1024px) {
          .ab3-section {
            height: auto;
            overflow: visible;
          }

          .ab3-grid {
            grid-template-columns: 1fr;
            height: auto;
          }

          .ab3-panel {
            height: auto;
          }

          .ab3-panel-inner {
            padding: clamp(2.75rem, 6vh, 4rem) var(--pad-x) clamp(3.5rem, 7vh, 4.75rem);
          }

          .ab3-head {
            margin-bottom: 2.5rem;
            min-height: 0;
          }

          .ab3-content {
            gap: 1.75rem;
          }

          .ab3-tech-list {
            gap: 1.15rem;
          }
        }

        @media (max-width: 640px) {
          .ab3-title {
            font-size: 2.35rem;
          }

          .ab3-title--blueprint {
            font-size: 1.85rem;
          }

          .ab3-manifesto-tagline {
            white-space: normal;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .ab3-service-row,
          .ab3-tech-item,
          .ab3-manifesto-copy,
          .ab3-manifesto-content,
          .ab3-blueprint,
          .ab3-title--blueprint {
            opacity: 1 !important;
            transform: none !important;
            animation: none !important;
          }
          .ab3-service-row,
          .ab3-service-btn,
          .ab3-service-num,
          .ab3-service-plus,
          .ab3-tech-item,
          .ab3-tech-item::before,
          .ab3-tech-name,
          .ab3-tech-sq,
          .ab3-rect-btn {
            transition: none !important;
          }
        }
      `}</style>
    </section>
  )
}
