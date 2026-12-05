'use client'

import React from 'react'
import Link from 'next/link'
import projectsData from '@/data/projects.json'
import theme from '@/data/theme.json'
import FadeIn from './FadeIn'
import { ArrowUpRight } from './ArrowIcon'
import ProjectPreview from './ProjectPreview'

const projects = projectsData
const projectCount = String(projects.length).padStart(2, '0')

const cardBg: string[] = theme.projectCardBg.length > 0 ? theme.projectCardBg : ['#0e0e0e']
const CARD_ACCENT = '#fa5f34'

const NAV_OFFSET = 0

export default function Projects() {
  return (
    <section id="projects" className="projects-section">
      <FadeIn>
        <div className="projects-label-container">
          <span className="projects-label-line" />
          <span className="projects-label-text">Selected projects</span>
        </div>
      </FadeIn>

      <div className="projects-stack">
        {projects.map((project, i) => {
          const metricStats = project.impactStats || [
            { value: 'LIVE', label: 'STATUS' },
            { value: '100%', label: 'QUALITY' }
          ]

          return (
            <div
              key={project.slug}
              className="project-card-wrapper"
              style={{
                top: `${NAV_OFFSET}px`,
                zIndex: i + 1,
              }}
            >
              {/* Main Card Body */}
              <div
                className="project-card-body"
                style={{
                  background: cardBg[i % cardBg.length],
                  '--card-accent': CARD_ACCENT,
                } as React.CSSProperties}
              >
                <div className="project-card-texture" aria-hidden="true" />
                <div className="project-card-accent" aria-hidden="true" />

                {/* ── HEADER BAND ── */}
                <FadeIn delay={i * 0.1} className="card-header-fade">
                  <div className="card-header-band">
                    <div className="card-eyebrow">
                      <span className="card-index-num">{`0${i + 1} / ${projectCount}`}</span>
                      <span className="card-eyebrow-label">Selected project</span>
                    </div>

                    <div className="card-top-header">
                      <h3 className="card-big-title">{project.name}</h3>

                      <div className="card-header-meta">
                        <div className="card-meta-category">
                          {project.category.toUpperCase()}
                        </div>

                        <div className="card-meta-pills">
                          {project.tech.slice(0, 3).map((t) => (
                            <span key={t} className="card-tech-pill">
                              {t}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </FadeIn>

                {/* ── 3-COLUMN SHOWCASE BODY ── */}
                <FadeIn delay={i * 0.1 + 0.08} className="card-content-fade">
                  <div className="card-content-grid">
                    {/* 1. Left Column: Description, Metric Rows, Action Buttons */}
                    <div className="col-left-info">
                      {/* Description */}
                      <p className="project-description-text">
                        {project.description.toUpperCase()}
                      </p>

                      {/* Grouped stats block */}
                      <div className="card-stats-block">
                        <div className="card-stats-head">
                          <span className="card-stats-title">At a glance</span>
                          <span className="card-stats-rule" />
                        </div>
                        <div className="card-stats-list">
                          {metricStats.slice(0, 3).map((stat, statIdx) => (
                            <div key={statIdx} className="card-stat-row">
                              <span className="card-stat-label">{stat.label}</span>
                              <span className="card-stat-value">{stat.value}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Action Buttons Row */}
                      <div className="card-actions-row">
                        {/* Live Site (or Primary Repo if no live URL) */}
                        {project.liveUrl ? (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="btn-live-pill"
                          >
                            LIVE SITE <ArrowUpRight size={12} />
                          </a>
                        ) : project.repoUrl ? (
                          <a
                            href={project.repoUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="btn-live-pill"
                          >
                            GITHUB <ArrowUpRight size={12} />
                          </a>
                        ) : null}

                        {/* Case Study Link */}
                        <Link
                          href={`/projects/${project.slug}`}
                          className="btn-case-study"
                        >
                          CASE STUDY <ArrowUpRight size={12} />
                        </Link>
                      </div>
                    </div>

                    {/* 2. Preview stage */}
                    <div className="col-preview">
                      <div className="preview-stage">
                        <div className="preview-stage-head">
                          <span className="preview-stage-title">Preview</span>
                          <span className="preview-stage-device">Laptop</span>
                        </div>
                        <div className="preview-stage-body">
                          <ProjectPreview project={project} device="laptop" />
                        </div>
                      </div>
                    </div>
                  </div>
                </FadeIn>
              </div>
            </div>
          )
        })}
      </div>

      <style>{`
        .projects-section {
          padding: clamp(3rem, 6vh, 5rem) 0 0;
          border-top: 1px solid var(--border);
          width: 100%;
          box-sizing: border-box;
          position: relative;
        }

        .projects-label-container {
          display: flex;
          align-items: center;
          gap: 12px;
          margin-bottom: clamp(2rem, 3.5vh, 2.75rem);
          padding: 0 var(--pad-x);
        }

        .projects-label-line {
          width: 24px;
          height: 1px;
          background: #fa5f34;
        }

        .projects-label-text {
          font-family: var(--font-mono), monospace;
          font-size: 11px;
          text-transform: uppercase;
          letter-spacing: 0.15em;
          color: #fa5f34;
          font-weight: 700;
        }

        .projects-stack {
          display: flex;
          flex-direction: column;
          position: relative;
          padding-inline: var(--pad-x);
        }

        .project-card-wrapper {
          position: sticky;
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          width: 100%;
          height: 100vh;
          height: 100svh;
          padding-block: 16px;
          box-sizing: border-box;
          margin-bottom: 0;
        }

        .card-header-band {
          padding-bottom: clamp(0.9rem, 1.6vw, 1.3rem);
          margin-bottom: clamp(1.25rem, 2vw, 1.75rem);
          border-bottom: 1px dashed rgba(250, 95, 52, 0.28);
        }

        .card-eyebrow {
          display: flex;
          align-items: center;
          gap: 10px;
          margin-bottom: clamp(0.65rem, 1.2vw, 0.9rem);
        }

        .card-index-num {
          font-family: var(--font-mono), monospace;
          font-size: 10px;
          font-weight: 700;
          color: var(--card-accent, #fa5f34);
          letter-spacing: 0.08em;
          white-space: nowrap;
        }

        .card-eyebrow-label {
          font-family: var(--font-mono), monospace;
          font-size: 9px;
          font-weight: 600;
          text-transform: uppercase;
          letter-spacing: 0.16em;
          color: var(--card-accent, #fa5f34);
          opacity: 0.7;
          white-space: nowrap;
        }

        /* ── CARD BODY CONTAINER ── */
        .project-card-body {
          width: 100%;
          flex: 1;
          min-height: 0;
          padding: clamp(1.75rem, 3vw, 3rem);
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          box-sizing: border-box;
          position: relative;
          z-index: 1;
          box-shadow:
            0 -1px 0 rgba(255, 255, 255, 0.08),
            inset 0 0 0 1px rgba(0, 0, 0, 0.5);
          border: 1px solid rgba(250, 95, 52, 0.24);
          border-radius: 4px;
        }

        .project-card-texture {
          position: absolute;
          inset: 0;
          pointer-events: none;
          z-index: 0;
          opacity: 0.5;
          background-image:
            var(--grain-url),
            linear-gradient(to right, rgba(212, 206, 199, 0.035) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(212, 206, 199, 0.035) 1px, transparent 1px);
          background-size: 180px 180px, 48px 48px, 48px 48px;
          mix-blend-mode: soft-light;
        }

        .project-card-accent {
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          height: 2px;
          z-index: 2;
          background: var(--card-accent, #fa5f34);
          opacity: 0.9;
          border-radius: 4px 4px 0 0;
        }

        .project-card-body > *:not(.project-card-texture):not(.project-card-accent) {
          position: relative;
          z-index: 1;
        }

        .card-header-fade {
          flex-shrink: 0;
        }

        .card-content-fade {
          flex: 1;
          min-height: 0;
          display: flex;
        }

        /* ── TOP HEADER ROW ── */
        .card-top-header {
          display: flex;
          align-items: flex-end;
          justify-content: space-between;
          gap: 2rem;
          flex-wrap: wrap;
          width: 100%;
          max-width: 1800px;
          margin-inline: auto;
        }

        .card-big-title {
          font-family: var(--font-display), sans-serif;
          font-size: clamp(3.5rem, 8vw, 8rem);
          font-weight: 800;
          font-stretch: 88%;
          text-transform: uppercase;
          color: #f3eee8;
          margin: 0;
          line-height: 0.88;
          letter-spacing: -0.03em;
          flex: 1;
          min-width: 260px;
        }

        .card-header-meta {
          display: flex;
          flex-direction: column;
          align-items: flex-end;
          gap: 8px;
          flex-shrink: 0;
          padding-bottom: 4px;
        }

        .card-meta-category {
          font-family: var(--font-mono), monospace;
          font-size: 11px;
          text-transform: uppercase;
          letter-spacing: 0.18em;
          color: rgba(212, 206, 199, 0.55);
          font-weight: 600;
        }

        .card-meta-pills {
          display: flex;
          flex-wrap: wrap;
          gap: 6px;
          justify-content: flex-end;
          align-items: center;
        }

        .card-tech-pill {
          font-family: var(--font-mono), monospace;
          font-size: 10px;
          text-transform: uppercase;
          letter-spacing: 0.1em;
          color: rgba(212, 206, 199, 0.8);
          background: rgba(20, 21, 25, 0.85);
          border: 1px solid rgba(255, 255, 255, 0.09);
          border-radius: 2px;
          padding: 3px 10px;
          font-weight: 600;
        }

        /* ── TWO-COLUMN CONTENT GRID ── */
        .card-content-grid {
          display: grid;
          grid-template-columns: minmax(0, 38fr) minmax(0, 62fr);
          gap: clamp(2rem, 3.5vw, 4rem);
          align-items: stretch;
          width: 100%;
          max-width: 1800px;
          margin-inline: auto;
          flex: 1;
          min-height: 0;
        }

        /* ── Left Column ── */
        .col-left-info {
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          height: 100%;
          gap: clamp(1.5rem, 2.5vw, 2.25rem);
          padding-top: 4px;
        }

        .project-description-text {
          font-family: var(--font-mono), monospace;
          font-size: clamp(13px, 0.95vw, 14.5px);
          font-weight: 500;
          line-height: 1.8;
          letter-spacing: 0.03em;
          color: rgba(212, 206, 199, 0.72);
          margin: 0;
          display: -webkit-box;
          -webkit-box-orient: vertical;
          -webkit-line-clamp: 5;
          overflow: hidden;
        }

        /* ── Grouped stats block ── */
        .card-stats-block {
          padding: 12px 14px 10px;
          background: rgba(0, 0, 0, 0.2);
          border: 1px solid rgba(255, 255, 255, 0.07);
          border-left: 2px solid var(--card-accent, #fa5f34);
          border-radius: 3px;
        }

        .card-stats-head {
          display: flex;
          align-items: center;
          gap: 10px;
          margin-bottom: 6px;
        }

        .card-stats-title {
          font-family: var(--font-mono), monospace;
          font-size: 9px;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 0.16em;
          color: var(--card-accent, #fa5f34);
          white-space: nowrap;
        }

        .card-stats-rule {
          flex: 1;
          height: 1px;
          background: rgba(255, 255, 255, 0.07);
        }

        .card-stats-list {
          display: flex;
          flex-direction: column;
        }

        .card-stat-row {
          display: flex;
          align-items: baseline;
          justify-content: space-between;
          gap: 12px;
          padding: 6px 0;
          border-bottom: 1px dashed rgba(255, 255, 255, 0.07);
        }

        .card-stat-row:last-child {
          border-bottom: none;
          padding-bottom: 0;
        }

        .card-stat-label {
          font-family: var(--font-mono), monospace;
          font-size: 9.5px;
          font-weight: 600;
          text-transform: uppercase;
          letter-spacing: 0.12em;
          color: rgba(212, 206, 199, 0.6);
          min-width: 0;
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
        }

        .card-stat-value {
          font-family: var(--font-mono), monospace;
          font-size: 11px;
          font-weight: 800;
          letter-spacing: 0.06em;
          color: var(--card-accent, #fa5f34);
          white-space: nowrap;
        }

        /* Action Buttons Row */
        .card-actions-row {
          display: flex;
          align-items: center;
          gap: 14px;
          flex-wrap: wrap;
          padding-top: 6px;
        }

        .btn-live-pill {
          font-family: var(--font-mono), monospace;
          font-size: 11px;
          font-weight: 800;
          text-transform: uppercase;
          letter-spacing: 0.1em;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 6px;
          text-decoration: none;
          background: var(--card-accent, #fa5f34);
          color: #0a0a0a;
          padding: 8px 18px;
          border-radius: 2px;
          box-shadow: 3px 3px 0 #000;
          transition: transform 180ms ease, box-shadow 180ms ease, filter 180ms ease;
          white-space: nowrap;
        }

        .btn-live-pill:hover {
          transform: translate(-2px, -2px);
          filter: brightness(1.08);
          box-shadow: 5px 5px 0 #000;
        }

        .btn-case-study {
          font-family: var(--font-mono), monospace;
          font-size: 11px;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 0.12em;
          text-decoration: none;
          color: #d4cec7;
          display: inline-flex;
          align-items: center;
          gap: 6px;
          transition: color 180ms ease, transform 180ms ease;
          white-space: nowrap;
        }

        .btn-case-study:hover {
          color: var(--card-accent, #fa5f34);
          transform: translateX(3px);
        }

        /* ── Preview Column ── */
        .col-preview {
          width: 100%;
          height: 100%;
          min-width: 0;
          display: flex;
          flex-direction: column;
        }

        .preview-stage {
          width: 100%;
          height: 100%;
          min-height: 0;
          display: flex;
          flex-direction: column;
          gap: 12px;
          padding: clamp(12px, 1.4vw, 18px);
          box-sizing: border-box;
          background: rgba(0, 0, 0, 0.16);
          border: 1px solid rgba(255, 255, 255, 0.07);
          border-radius: 4px;
        }

        .preview-stage-head {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 12px;
          flex-shrink: 0;
        }

        .preview-stage-title {
          font-family: var(--font-mono), monospace;
          font-size: 9px;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 0.16em;
          color: rgba(212, 206, 199, 0.5);
        }

        .preview-stage-device {
          font-family: var(--font-mono), monospace;
          font-size: 9px;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 0.12em;
          color: var(--card-accent, #fa5f34);
        }

        .preview-stage-body {
          flex: 1;
          min-height: 0;
          display: flex;
        }

        /* ── RESPONSIVE BREAKPOINTS ── */
        @media (max-width: 1200px) {
          .card-content-grid {
            grid-template-columns: minmax(0, 40fr) minmax(0, 60fr);
            gap: clamp(1.75rem, 3vw, 2.5rem);
          }

          .col-left-info {
            grid-column: auto;
          }

          .col-preview {
            grid-column: auto;
          }
        }

        @media (max-width: 860px) {
          .card-top-header {
            flex-direction: column;
            align-items: flex-start;
            gap: 1rem;
            margin-bottom: 0.85rem;
          }

          .card-header-meta {
            align-items: flex-start;
          }

          .card-meta-pills {
            justify-content: flex-start;
          }

          .card-tech-pill:nth-child(n + 3) {
            display: none;
          }

          .card-content-grid {
            grid-template-columns: 1fr;
            grid-template-rows: auto minmax(0, 1fr);
            gap: 1rem;
          }

          .col-left-info {
            grid-column: auto;
            height: auto;
            gap: 0.85rem;
          }

          .col-preview {
            grid-column: auto;
            min-height: 0;
          }

          .project-description-text {
            -webkit-line-clamp: 3;
          }

          .card-stats-block {
            padding: 10px 12px 8px;
          }

          .card-stat-row {
            padding: 5px 0;
          }

          .preview-stage {
            min-height: 220px;
          }
        }

        @media (max-width: 600px) {
          .project-card-wrapper {
            padding-block: 10px;
          }

          .project-card-body {
            padding: 1.25rem 1.1rem;
          }

          .card-big-title {
            font-size: 2.5rem;
          }

          .card-meta-category {
            font-size: 10px;
          }

          .card-eyebrow-label {
            display: none;
          }

          .project-description-text {
            -webkit-line-clamp: 2;
          }

          .card-actions-row {
            flex-direction: row;
            align-items: center;
            flex-wrap: wrap;
            gap: 8px;
          }

          .btn-live-pill,
          .btn-case-study {
            padding: 7px 14px;
            font-size: 10px;
          }
        }

        /* ── SHORT VIEWPORTS ── */
        @media (max-height: 700px) {
          .card-big-title {
            font-size: clamp(2.5rem, 6vw, 5rem);
          }

          .card-top-header {
            margin-bottom: 0.75rem;
          }

          .card-header-band {
            margin-bottom: 0.75rem;
            padding-bottom: 0.75rem;
          }

          .project-card-body {
            padding-top: 1rem;
            padding-bottom: 1rem;
          }

          .col-left-info {
            gap: 0.85rem;
          }

          .project-description-text {
            -webkit-line-clamp: 3;
          }

          .card-stats-block {
            padding: 8px 10px 6px;
          }

          .card-stat-row {
            padding: 4px 0;
          }
        }

        @media (max-height: 560px) {
          .project-description-text {
            display: none;
          }

          .col-left-info {
            justify-content: center;
            gap: 0.75rem;
          }

          .card-meta-pills {
            display: none;
          }
        }

        @media (min-width: 861px) and (max-height: 560px) {
          .card-content-grid {
            grid-template-columns: 34fr 66fr;
          }
        }

        @media (max-height: 480px) {
          .col-preview {
            display: none;
          }

          .card-content-grid {
            grid-template-columns: 1fr;
          }

          .col-left-info {
            grid-column: 1 / -1;
          }

          .card-big-title {
            font-size: clamp(2rem, 5vw, 3.25rem);
          }
        }

        @media (max-height: 400px) {
          .card-stats-block {
            display: none;
          }

          .col-left-info {
            justify-content: flex-end;
          }
        }

        @media (max-width: 600px) and (max-height: 720px) {
          .project-description-text {
            display: none;
          }
        }
      `}</style>
    </section>
  )
}
