'use client'

import React, { useRef } from 'react'
import Link from 'next/link'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import projectsData from '@/data/projects.json'
import theme from '@/data/theme.json'
import { SplitReveal } from './SplitReveal'
import { ArrowUpRight, ArrowRight } from './ArrowIcon'

gsap.registerPlugin(useGSAP, ScrollTrigger)

const projects = projectsData
const projectCount = String(projects.length).padStart(2, '0')
const cardPalettes = [
  { bg: '#0b0b0e', accent: '#f85e34', secondary: '#f8a351' },
  { bg: '#0c2029', accent: '#f8a351', secondary: '#5cc2e6' },
  { bg: '#17110e', accent: '#f85e34', secondary: '#eee3d1' },
  { bg: '#0d151b', accent: '#5cc2e6', secondary: '#f8a351' },
]

const FLOW_NODES: Record<string, { stage: string; detail: string }[]> = {
  arbitrage: [
    { stage: 'Exchange Feeds', detail: '50+ crypto pairs' },
    { stage: 'Spread Engine', detail: 'Volatility & fee filter' },
    { stage: 'Edge Dispatch', detail: 'Supabase + Resend <1s' },
  ],
  nexusforce: [
    { stage: 'Escrow Contract', detail: 'Non-custodial stake' },
    { stage: 'Chainlink VRF', detail: 'Tamper-proof tribunal' },
    { stage: 'IPFS Settlement', detail: 'Programmatic release' },
  ],
  skylens: [
    { stage: 'Sentinel-5P', detail: 'TROPOMI L2 granules' },
    { stage: 'XGBoost / FastAPI', detail: '94% R2 AQI inference' },
    { stage: 'Leaflet Choropleth', detail: '10k+ sq km coverage' },
  ],
  cipherkit: [
    { stage: 'Constexpr Tables', detail: 'Zero runtime bloat' },
    { stage: 'C++17 Core', detail: 'Zero-alloc spans' },
    { stage: 'CMake + Matrix CI', detail: 'Linux · macOS · Win' },
  ],
}

export default function Projects() {
  const sectionRef = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      const isDesktop = window.matchMedia('(min-width: 960px) and (min-height: 640px)').matches
      if (reduced || !isDesktop) return

      const wrappers = gsap.utils.toArray<HTMLElement>('.project-card-wrapper', sectionRef.current)
      wrappers.forEach((wrapper, idx) => {
        const body = wrapper.querySelector<HTMLElement>('.project-card-shell')
        if (!body) return

        gsap.fromTo(
          body,
          {
            scale: 0.9,
            rotateX: 5,
            rotateZ: idx % 2 === 0 ? -1.4 : 1.4,
            y: 32,
          },
          {
            scale: 1,
            rotateX: 0,
            rotateZ: 0,
            y: 0,
            ease: 'none',
            scrollTrigger: {
              trigger: wrapper,
              start: 'top 95%',
              end: 'top 14%',
              scrub: true,
            },
          }
        )

        if (idx < wrappers.length - 1) {
          const nextWrapper = wrappers[idx + 1]
          gsap.to(body, {
            scale: 0.91,
            rotateX: -4,
            rotateZ: idx % 2 === 0 ? 1.1 : -1.1,
            y: -24,
            opacity: 0.36,
            ease: 'none',
            scrollTrigger: {
              trigger: nextWrapper,
              start: 'top bottom',
              end: 'top top',
              scrub: true,
            },
          })
        }
      })
    },
    { scope: sectionRef }
  )

  const handleCardPointerMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = e.currentTarget
    const rect = el.getBoundingClientRect()
    const px = (e.clientX - rect.left) / rect.width
    const py = (e.clientY - rect.top) / rect.height
    const rx = (0.5 - py) * 3.2
    const ry = (px - 0.5) * 3.8
    el.style.setProperty('--mx', `${(px * 100).toFixed(1)}%`)
    el.style.setProperty('--my', `${(py * 100).toFixed(1)}%`)
    el.style.setProperty('--rx', `${rx.toFixed(2)}deg`)
    el.style.setProperty('--ry', `${ry.toFixed(2)}deg`)
  }

  const handleCardPointerLeave = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = e.currentTarget
    el.style.setProperty('--rx', '0deg')
    el.style.setProperty('--ry', '0deg')
  }

  return (
    <section id="projects" ref={sectionRef} className="projects-section">
      <div className="projects-header">
        <div className="projects-label-container">
          <span className="projects-label-line" />
          <span className="projects-label-text">02 // Selected Projects</span>
        </div>
        <SplitReveal
          as="h2"
          lines={['SHIPPED', 'SYSTEMS.']}
          className="projects-intro-title"
          stagger={0.07}
        />
      </div>

      <div className="projects-stack">
        {projects.map((project, i) => {
          const metricStats = project.impactStats || [
            { value: 'LIVE', label: 'STATUS' },
            { value: '100%', label: 'QUALITY' },
          ]
          const palette = cardPalettes[i % cardPalettes.length]
          const statusStyle =
            theme.projectStatusColors[project.status as keyof typeof theme.projectStatusColors] ??
            theme.projectStatusColors.shipped
          const flowNodes = FLOW_NODES[project.slug] ?? []

          return (
            <div
              key={project.slug}
              className="project-card-wrapper"
              style={{
                top: '0px',
                zIndex: i + 1,
              }}
            >
              <div
                className={`project-card-shell project-card-shell--shape-${i % 2}`}
                onMouseMove={handleCardPointerMove}
                onMouseLeave={handleCardPointerLeave}
                style={
                  {
                    '--card-bg': palette.bg,
                    '--card-accent': palette.accent,
                    '--card-secondary': palette.secondary,
                  } as React.CSSProperties
                }
              >
                {/* Decorative angled corner accent */}
                <div className="card-bevel-tag" aria-hidden="true">
                  <span>{`0${i + 1}`}</span>
                </div>

                <div className="project-card-body">
                  <div className="project-card-spotlight" aria-hidden="true" />
                  <div className="project-card-grid-bg" aria-hidden="true" />

                  {/* ── TOP HEADER BAND ── */}
                  <div className="card-header-band">
                    <div className="card-eyebrow">
                      <span className="card-index-num">{`0${i + 1} / ${projectCount}`}</span>
                      <span
                        className="card-status-badge"
                        style={{
                          color: statusStyle.color,
                          background: statusStyle.bg,
                          borderColor: statusStyle.border,
                        }}
                      >
                        <span
                          className="card-status-dot"
                          style={{ background: statusStyle.color }}
                        />
                        {project.statusLabel}
                      </span>
                      <span className="card-eyebrow-meta">
                        {project.year} · {project.category.toUpperCase()}
                      </span>
                    </div>

                    <div className="card-top-header">
                      <h3 className="card-big-title">{project.name}</h3>

                      <div className="card-meta-pills">
                        {project.tech.slice(0, 4).map((t) => (
                          <span key={t} className="card-tech-pill">
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* ── MAIN ASYMMETRIC BODY ── */}
                  <div className="card-content-grid">
                    <div className="col-left-info">
                      <div className="card-copy-stack">
                        <p className="project-description-text">{project.description}</p>
                        {project.impact ? (
                          <p className="project-impact-quote">
                            &ldquo;{project.impact}&rdquo;
                          </p>
                        ) : null}
                      </div>

                      {/* Horizontal KPI telemetry strip */}
                      <div className="card-kpi-strip">
                        {metricStats.slice(0, 3).map((stat, statIdx) => (
                          <div key={statIdx} className="card-kpi-cell">
                            <span className="card-kpi-value">{stat.value}</span>
                            <span className="card-kpi-label">{stat.label}</span>
                          </div>
                        ))}
                      </div>

                      {/* Action Buttons: Live Site, GitHub, Case Study (all based on availability) */}
                      <div className="card-actions-row">
                        {project.liveUrl ? (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="rect-btn"
                            data-cursor="LIVE"
                          >
                            <span>LIVE SITE</span>
                            <ArrowUpRight size={12} />
                          </a>
                        ) : null}

                        {project.repoUrl ? (
                          <a
                            href={project.repoUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="rect-btn rect-btn--cream"
                            data-cursor="GITHUB"
                          >
                            <span>GITHUB</span>
                            <ArrowUpRight size={12} />
                          </a>
                        ) : null}

                        <Link
                          href={`/projects/${project.slug}`}
                          className="btn-case-study underline-sweep"
                          data-cursor="STUDY"
                        >
                          <span>CASE STUDY</span>
                          <ArrowRight size={13} />
                        </Link>
                      </div>
                    </div>

                    {/* Right Column: Sculpted Architecture Flow Blueprint */}
                    <div className="col-blueprint">
                      <div className="blueprint-panel">
                        <div className="blueprint-head">
                          <span className="blueprint-eyebrow">SYSTEM ARCHITECTURE</span>
                          <span className="blueprint-slug">/{project.slug}</span>
                        </div>

                        <div className="blueprint-nodes">
                          {flowNodes.map((node, nodeIdx) => (
                            <div key={node.stage} className="blueprint-node">
                              <div className="blueprint-node-index">
                                <span>0{nodeIdx + 1}</span>
                              </div>
                              <div className="blueprint-node-copy">
                                <strong>{node.stage}</strong>
                                <span>{node.detail}</span>
                              </div>
                            </div>
                          ))}
                        </div>

                        <div className="blueprint-foot">
                          <span className="blueprint-foot-label">STACK</span>
                          <span className="blueprint-foot-tech">
                            {project.tech.join(' / ')}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )
        })}
      </div>

      <style>{`
        .projects-section {
          padding: clamp(4.5rem, 9vh, 7.5rem) 0 clamp(3rem, 6vh, 5rem);
          background: var(--black);
          color: var(--aths-special);
          width: 100%;
          box-sizing: border-box;
          position: relative;
        }

        .projects-header {
          max-width: 1640px;
          margin: 0 auto clamp(2rem, 4vh, 3.5rem);
          padding: 0 var(--box-padding);
          display: flex;
          flex-wrap: wrap;
          align-items: flex-end;
          justify-content: space-between;
          gap: 1.5rem;
        }

        .projects-label-container {
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .projects-label-line {
          width: 28px;
          height: 2px;
          background: var(--flamingo);
        }

        .projects-label-text {
          font-family: var(--font-mono), monospace;
          font-size: 10.5px;
          text-transform: uppercase;
          letter-spacing: 0.16em;
          color: var(--flamingo);
          font-weight: 700;
        }

        .projects-intro-title {
          margin: 0;
          font-family: var(--font-display), sans-serif;
          font-size: clamp(2.75rem, 6.2vw, 5.75rem);
          font-weight: 700;
          line-height: 0.88;
          letter-spacing: -0.025em;
          text-align: right;
          color: var(--aths-special);
        }

        .projects-stack {
          display: flex;
          flex-direction: column;
          position: relative;
          padding-inline: var(--box-padding);
          max-width: 1700px;
          margin: 0 auto;
        }

        .project-card-wrapper {
          position: sticky;
          display: flex;
          flex-direction: column;
          align-items: stretch;
          width: 100%;
          height: 100vh;
          height: 100svh;
          padding-block: clamp(12px, 2vh, 22px);
          box-sizing: border-box;
          perspective: 1400px;
        }

        /* ── NON-RECTANGULAR SCULPTED SHELL ── */
        .project-card-shell {
          position: relative;
          width: 100%;
          flex: 1;
          min-height: 0;
          transform: rotateX(var(--rx, 0deg)) rotateY(var(--ry, 0deg));
          transition: transform 280ms var(--easing-monument);
          will-change: transform, opacity;
          filter: drop-shadow(0 28px 60px rgba(0, 0, 0, 0.55));
        }

        .project-card-shell--shape-0 .project-card-body {
          clip-path: polygon(
            0% 0%,
            calc(100% - 76px) 0%,
            100% 62px,
            100% 100%,
            44px 100%,
            0% calc(100% - 44px)
          );
        }

        .project-card-shell--shape-1 .project-card-body {
          clip-path: polygon(
            44px 0%,
            100% 0%,
            100% calc(100% - 62px),
            calc(100% - 76px) 100%,
            0% 100%,
            0% 44px
          );
        }

        .card-bevel-tag {
          position: absolute;
          top: 12px;
          right: 12px;
          z-index: 5;
          font-family: var(--font-display), sans-serif;
          font-size: 1.45rem;
          font-weight: 700;
          line-height: 1;
          color: var(--card-accent, var(--flamingo));
          pointer-events: none;
          opacity: 0.9;
        }

        .project-card-shell--shape-1 .card-bevel-tag {
          top: 14px;
          left: 14px;
          right: auto;
        }

        .project-card-body {
          width: 100%;
          height: 100%;
          min-height: 0;
          padding: clamp(1.75rem, 3.2vw, 3.25rem);
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          gap: clamp(1rem, 2.2vh, 2rem);
          box-sizing: border-box;
          position: relative;
          background: var(--card-bg, #0b0b0e);
          border: 1px solid rgba(238, 227, 209, 0.16);
          overflow: hidden;
          transition: border-color 280ms ease;
        }

        .project-card-shell:hover .project-card-body {
          border-color: rgba(248, 94, 52, 0.45);
        }

        .project-card-spotlight {
          position: absolute;
          inset: 0;
          pointer-events: none;
          z-index: 0;
          opacity: 0;
          background: radial-gradient(
            520px circle at var(--mx, 50%) var(--my, 50%),
            rgba(248, 94, 52, 0.12),
            transparent 65%
          );
          transition: opacity 280ms ease;
        }

        .project-card-shell:hover .project-card-spotlight {
          opacity: 1;
        }

        .project-card-grid-bg {
          position: absolute;
          inset: 0;
          pointer-events: none;
          z-index: 0;
          opacity: 0.35;
          background-image:
            linear-gradient(to right, rgba(238, 227, 209, 0.035) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(238, 227, 209, 0.035) 1px, transparent 1px);
          background-size: 48px 48px;
        }

        .project-card-body > *:not(.project-card-spotlight):not(.project-card-grid-bg) {
          position: relative;
          z-index: 1;
        }

        /* ── HEADER BAND ── */
        .card-header-band {
          flex-shrink: 0;
          padding-bottom: clamp(0.85rem, 1.8vh, 1.35rem);
          border-bottom: 1px solid rgba(238, 227, 209, 0.14);
        }

        .card-eyebrow {
          display: flex;
          align-items: center;
          flex-wrap: wrap;
          gap: 10px 14px;
          margin-bottom: clamp(0.5rem, 1vh, 0.85rem);
        }

        .card-index-num {
          font-family: var(--font-mono), monospace;
          font-size: 10.5px;
          font-weight: 700;
          color: var(--card-accent, var(--flamingo));
          letter-spacing: 0.1em;
        }

        .card-status-badge {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          padding: 3px 9px;
          border: 1px solid;
          font-family: var(--font-mono), monospace;
          font-size: 9px;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 0.12em;
        }

        .card-status-dot {
          width: 5px;
          height: 5px;
          border-radius: 50%;
        }

        .card-eyebrow-meta {
          font-family: var(--font-mono), monospace;
          font-size: 9.5px;
          font-weight: 600;
          letter-spacing: 0.14em;
          color: rgba(238, 227, 209, 0.56);
        }

        .card-top-header {
          display: flex;
          align-items: flex-end;
          justify-content: space-between;
          gap: 1.5rem;
          flex-wrap: wrap;
        }

        .card-big-title {
          font-family: var(--font-display), sans-serif;
          font-size: clamp(3.25rem, 8vw, 7.5rem);
          font-weight: 700;
          text-transform: uppercase;
          color: var(--aths-special);
          margin: 0;
          line-height: 0.84;
          letter-spacing: -0.025em;
        }

        .card-meta-pills {
          display: flex;
          flex-wrap: wrap;
          gap: 6px;
          align-items: center;
        }

        .card-tech-pill {
          font-family: var(--font-mono), monospace;
          font-size: 9.5px;
          text-transform: uppercase;
          letter-spacing: 0.1em;
          color: var(--aths-special);
          background: rgba(238, 227, 209, 0.06);
          border: 1px solid rgba(238, 227, 209, 0.16);
          padding: 4px 10px;
          font-weight: 600;
        }

        /* ── CONTENT GRID ── */
        .card-content-grid {
          display: grid;
          grid-template-columns: minmax(0, 1.05fr) minmax(0, 0.95fr);
          gap: clamp(1.75rem, 4vw, 4rem);
          align-items: stretch;
          flex: 1;
          min-height: 0;
        }

        .col-left-info {
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          gap: clamp(1rem, 2vh, 1.5rem);
          min-width: 0;
        }

        .card-copy-stack {
          display: flex;
          flex-direction: column;
          gap: 0.85rem;
        }

        .project-description-text {
          font-family: var(--font-sans), sans-serif;
          font-size: clamp(0.98rem, 1.22vw, 1.12rem);
          line-height: 1.6;
          color: rgba(238, 227, 209, 0.88);
          margin: 0;
        }

        .project-impact-quote {
          margin: 0;
          font-family: var(--font-serif), serif;
          font-style: italic;
          font-size: clamp(1.05rem, 1.35vw, 1.25rem);
          line-height: 1.4;
          color: var(--card-secondary, var(--tan-hide));
          padding-left: 14px;
          border-left: 2px solid var(--card-accent, var(--flamingo));
        }

        .card-kpi-strip {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          border-top: 1px solid rgba(238, 227, 209, 0.14);
          border-bottom: 1px solid rgba(238, 227, 209, 0.14);
        }

        .card-kpi-cell {
          display: flex;
          flex-direction: column;
          gap: 3px;
          padding: 12px 10px 12px 0;
        }

        .card-kpi-cell + .card-kpi-cell {
          padding-left: 14px;
          border-left: 1px solid rgba(238, 227, 209, 0.12);
        }

        .card-kpi-value {
          font-family: var(--font-display), sans-serif;
          font-size: clamp(1.6rem, 2.6vw, 2.35rem);
          font-weight: 700;
          line-height: 0.92;
          color: var(--card-accent, var(--flamingo));
        }

        .card-kpi-label {
          font-family: var(--font-mono), monospace;
          font-size: 9px;
          font-weight: 600;
          text-transform: uppercase;
          letter-spacing: 0.12em;
          color: rgba(238, 227, 209, 0.62);
        }

        .card-actions-row {
          display: flex;
          align-items: center;
          gap: 10px 16px;
          flex-wrap: wrap;
        }

        .btn-case-study {
          font-family: var(--font-mono), monospace;
          font-size: 10.5px;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 0.12em;
          text-decoration: none;
          color: var(--aths-special);
          display: inline-flex;
          align-items: center;
          gap: 7px;
          padding: 10px 4px;
          white-space: nowrap;
          transition: color 200ms ease;
        }

        .btn-case-study:hover {
          color: var(--card-secondary, var(--tan-hide));
        }

        /* ── RIGHT BLUEPRINT PANEL ── */
        .col-blueprint {
          min-width: 0;
          display: flex;
          flex-direction: column;
        }

        .blueprint-panel {
          flex: 1;
          min-height: 0;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          gap: 1rem;
          padding: clamp(1.1rem, 2vw, 1.75rem);
          background: rgba(2, 2, 2, 0.48);
          border: 1px solid rgba(238, 227, 209, 0.14);
          clip-path: polygon(0% 0%, calc(100% - 26px) 0%, 100% 26px, 100% 100%, 20px 100%, 0% calc(100% - 20px));
        }

        .blueprint-head {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding-bottom: 10px;
          border-bottom: 1px solid rgba(238, 227, 209, 0.12);
          font-family: var(--font-mono), monospace;
          font-size: 9.5px;
          font-weight: 700;
          letter-spacing: 0.14em;
        }

        .blueprint-eyebrow {
          color: var(--card-secondary, var(--tan-hide));
        }

        .blueprint-slug {
          color: rgba(238, 227, 209, 0.5);
        }

        .blueprint-nodes {
          display: flex;
          flex-direction: column;
          gap: 10px;
        }

        .blueprint-node {
          display: flex;
          align-items: center;
          gap: 14px;
          padding: 11px 14px;
          background: rgba(238, 227, 209, 0.035);
          border: 1px solid rgba(238, 227, 209, 0.1);
          border-left: 3px solid var(--card-accent, var(--flamingo));
          transition: transform 240ms var(--easing-monument), border-color 220ms ease;
        }

        .project-card-shell:hover .blueprint-node {
          border-color: rgba(238, 227, 209, 0.22);
        }

        .blueprint-node:hover {
          transform: translateX(6px);
        }

        .blueprint-node-index {
          font-family: var(--font-display), sans-serif;
          font-size: 1.5rem;
          font-weight: 700;
          line-height: 1;
          color: var(--card-accent, var(--flamingo));
          min-width: 24px;
        }

        .blueprint-node-copy {
          display: flex;
          flex-direction: column;
          gap: 2px;
          min-width: 0;
        }

        .blueprint-node-copy strong {
          font-family: var(--font-mono), monospace;
          font-size: 11px;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 0.08em;
          color: var(--aths-special);
        }

        .blueprint-node-copy span {
          font-family: var(--font-sans), sans-serif;
          font-size: 13px;
          color: rgba(238, 227, 209, 0.68);
        }

        .blueprint-foot {
          display: flex;
          align-items: baseline;
          justify-content: space-between;
          gap: 12px;
          padding-top: 10px;
          border-top: 1px solid rgba(238, 227, 209, 0.12);
          font-family: var(--font-mono), monospace;
          font-size: 9px;
          letter-spacing: 0.1em;
        }

        .blueprint-foot-label {
          color: var(--card-accent, var(--flamingo));
          font-weight: 700;
          flex-shrink: 0;
        }

        .blueprint-foot-tech {
          color: rgba(238, 227, 209, 0.62);
          text-align: right;
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
        }

        @media (max-width: 960px) {
          .projects-header {
            padding-inline: var(--pad-x);
            flex-direction: column;
            align-items: flex-start;
          }

          .projects-intro-title {
            text-align: left;
          }

          .projects-stack {
            padding-inline: var(--pad-x);
            gap: 1.75rem;
          }

          .project-card-wrapper {
            position: static;
            height: auto;
            padding-block: 0;
          }

          .project-card-shell {
            transform: none;
          }

          .card-content-grid {
            grid-template-columns: 1fr;
            gap: 1.5rem;
          }
        }

        @media (max-width: 600px) {
          .projects-section {
            padding: 3.5rem 0;
          }

          .project-card-shell--shape-0 .project-card-body,
          .project-card-shell--shape-1 .project-card-body {
            clip-path: polygon(0% 0%, calc(100% - 34px) 0%, 100% 34px, 100% 100%, 20px 100%, 0% calc(100% - 20px));
          }

          .card-bevel-tag {
            display: none;
          }

          .project-card-body {
            padding: 1.25rem;
          }

          .card-big-title {
            font-size: clamp(2.5rem, 12vw, 3.5rem);
          }

          .card-tech-pill:nth-child(n + 3) {
            display: none;
          }

          .card-kpi-strip {
            grid-template-columns: 1fr;
          }

          .card-kpi-cell + .card-kpi-cell {
            padding-left: 0;
            border-left: none;
            border-top: 1px solid rgba(238, 227, 209, 0.12);
          }
        }
      `}</style>
    </section>
  )
}
