import React from 'react'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import { caseStudies } from '@/data/caseStudiesData'
import projectsData from '@/data/projects.json'
import meta from '@/data/meta.json'
import socialsData from '@/data/socials.json'
import ProjectPreview from '@/components/ProjectPreview'
import { ArrowUpRight, ArrowLeft } from '@/components/ArrowIcon'

interface PageProps {
  params: Promise<{ slug: string }>
}

export function generateStaticParams() {
  return Object.keys(caseStudies).map((slug) => ({ slug }))
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params
  const study = caseStudies[slug]
  if (!study) return { title: 'Project Case Study' }

  const title = `${study.title} — Case Study | Aditya Kumar`

  return {
    title,
    description: study.subtitle,
    alternates: {
      canonical: `/projects/${slug}`,
    },
    openGraph: {
      type: 'article',
      title,
      description: study.subtitle,
      url: `/projects/${slug}`,
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description: study.subtitle,
    },
  }
}

function splitFeature(feature: string): { title: string; detail: string } {
  const idx = feature.indexOf(':')
  if (idx === -1) return { title: feature, detail: '' }
  return {
    title: feature.slice(0, idx).trim(),
    detail: feature.slice(idx + 1).trim(),
  }
}

export default async function CaseStudyPage({ params }: PageProps) {
  const { slug } = await params
  const study = caseStudies[slug]

  if (!study) {
    notFound()
  }

  const slugs = Object.keys(caseStudies)
  const currentIndex = slugs.indexOf(slug)
  const nextSlug = slugs[(currentIndex + 1) % slugs.length]
  const nextProject = caseStudies[nextSlug]

  const rawProject = projectsData.find((p) => p.slug === slug) || {
    slug: study.slug,
    name: study.title,
    category: study.category,
    liveUrl: study.liveUrl || null,
    thumbnail: study.thumbnail || null,
    impactStats: study.stats,
    statusLabel: study.statusLabel,
  }

  const stackList = study.techStack.map((t) => t.name).join(', ')

  return (
    <div className="cs-root" id="main-content">
      {/* ── TOP BAR ── */}
      <nav className="cs-topbar" aria-label="Case study navigation">
        <Link href="/#projects" className="cs-back" data-cursor="BACK">
          <ArrowLeft size={13} />
          <span>BACK</span>
        </Link>
        <span className="cs-topbar-title">{study.title.toUpperCase()}</span>
      </nav>

      <main className="cs-main">
        {/* ── HERO ── */}
        <header className="cs-hero">
          <p className="cs-eyebrow">
            <span className="cs-dash" aria-hidden="true" />
            {study.category.toUpperCase()} · {study.year}
          </p>

          <h1 className="cs-title">{study.title}</h1>

          <p className="cs-lede">{study.subtitle}</p>

          <div className="cs-actions">
            {study.liveUrl ? (
              <a
                href={study.liveUrl}
                target="_blank"
                rel="noreferrer"
                className="cs-btn cs-btn--solid"
                data-cursor="LIVE"
              >
                <span>LAUNCH LIVE SITE</span>
                <ArrowUpRight size={12} />
              </a>
            ) : null}
            {study.repoUrl ? (
              <a
                href={study.repoUrl}
                target="_blank"
                rel="noreferrer"
                className="cs-btn cs-btn--ghost"
                data-cursor="GITHUB"
              >
                <svg viewBox="0 0 24 24" fill="currentColor" className="cs-btn-icon" aria-hidden="true">
                  <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                </svg>
                <span>VIEW REPOSITORY</span>
              </a>
            ) : null}
          </div>
        </header>

        {/* ── PREVIEW ── */}
        <section className="cs-shot" aria-label="Project preview">
          <ProjectPreview project={rawProject} device="laptop" />
        </section>

        {/* ── META ROW ── */}
        <section className="cs-meta" aria-label="Project details">
          <div className="cs-meta-cell">
            <span className="cs-meta-label">CLIENT</span>
            <span className="cs-meta-value">Independent / Open Source</span>
          </div>
          <div className="cs-meta-cell">
            <span className="cs-meta-label">STACK</span>
            <span className="cs-meta-value">{stackList}</span>
          </div>
          <div className="cs-meta-cell">
            <span className="cs-meta-label">YEAR</span>
            <span className="cs-meta-value">{study.year}</span>
          </div>
          <div className="cs-meta-cell">
            <span className="cs-meta-label">ROLE</span>
            <span className="cs-meta-value">Creator &amp; Lead Engineer</span>
          </div>
        </section>

        {/* ── STORY ROWS ── */}
        <section className="cs-rows" aria-label="Case study">
          <div className="cs-row">
            <span className="cs-row-label">
              <span className="cs-dash" aria-hidden="true" />
              CHALLENGE
            </span>
            <p className="cs-row-text">{study.problem}</p>
          </div>

          <div className="cs-row">
            <span className="cs-row-label">
              <span className="cs-dash" aria-hidden="true" />
              APPROACH
            </span>
            <p className="cs-row-text">{study.solution}</p>
          </div>

          <div className="cs-row">
            <span className="cs-row-label">
              <span className="cs-dash" aria-hidden="true" />
              ARCHITECTURE
            </span>
            <div className="cs-row-body">
              <p className="cs-row-text">{study.architecture.overview}</p>
              <ol className="cs-steps">
                {study.architecture.steps.map((step) => (
                  <li key={step.number} className="cs-step">
                    <span className="cs-step-num">{step.number}</span>
                    <div>
                      <strong className="cs-step-title">{step.title}</strong>
                      <p className="cs-step-desc">{step.description}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div>

          <div className="cs-row">
            <span className="cs-row-label">
              <span className="cs-dash" aria-hidden="true" />
              OUTCOME
            </span>
            <p className="cs-row-text">{study.results}</p>
          </div>
        </section>

        {/* ── CORE CAPABILITIES ── */}
        <section className="cs-row cs-row--caps" aria-label="Core capabilities">
          <span className="cs-row-label">
            <span className="cs-dash" aria-hidden="true" />
            CORE CAPABILITIES
          </span>
          <div className="cs-caps-grid">
            {study.keyFeatures.map((feature, i) => {
              const { title, detail } = splitFeature(feature)
              return (
                <div key={i} className="cs-cap-card">
                  <span className="cs-cap-title">{title.toUpperCase()}</span>
                  {detail ? <p className="cs-cap-detail">{detail}</p> : null}
                </div>
              )
            })}
          </div>
        </section>

        {/* ── SECOND PREVIEW ── */}
        <section className="cs-shot cs-shot--phone" aria-label="Project preview">
          <ProjectPreview project={rawProject} device="phone" />
        </section>

        {/* ── STACK ── */}
        <section className="cs-row" aria-label="Technology stack">
          <span className="cs-row-label">
            <span className="cs-dash" aria-hidden="true" />
            STACK
          </span>
          <div className="cs-stack">
            {study.techStack.map((item, i) => (
              <div key={i} className="cs-stack-item">
                <div className="cs-stack-head">
                  <strong className="cs-stack-name">{item.name}</strong>
                  <span className="cs-stack-role">{item.role}</span>
                </div>
                <p className="cs-stack-reason">{item.reason}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ── RESULTS ── */}
        <section className="cs-results" aria-label="Results and metrics">
          <span className="cs-row-label">
            <span className="cs-dash" aria-hidden="true" />
            RESULTS &amp; VERIFIED METRICS
          </span>
          <div className="cs-stats">
            {study.stats.map((stat, i) => (
              <div key={i} className="cs-stat">
                <span className="cs-stat-value">{stat.value}</span>
                <span className="cs-stat-label">{stat.label.toUpperCase()}</span>
              </div>
            ))}
          </div>
        </section>

        {/* ── NEXT BUILD ── */}
        <section className="cs-next" aria-label="Next project">
          <span className="cs-row-label">
            <span className="cs-dash" aria-hidden="true" />
            NEXT BUILD
          </span>
          <Link href={`/projects/${nextProject.slug}`} className="cs-next-link" data-cursor="NEXT">
            <span className="cs-next-title">{nextProject.title}</span>
            <ArrowUpRight size={34} />
          </Link>
        </section>
      </main>

      {/* ── FOOTER ── */}
      <footer className="cs-footer">
        <span className="cs-footer-left">
          {meta.name.toUpperCase()} · {meta.location.toUpperCase()}
        </span>
        <nav className="cs-footer-links" aria-label="Social links">
          {socialsData.map((s) => (
            <a
              key={s.label}
              href={s.href}
              target="_blank"
              rel="noreferrer"
              className="cs-footer-link"
              data-cursor="OPEN"
            >
              {s.label.toUpperCase()}
            </a>
          ))}
        </nav>
        <a href={`mailto:${meta.email}`} className="cs-footer-mail">
          {meta.email.toUpperCase()}
        </a>
      </footer>

      <style>{`
        .cs-root {
          min-height: 100vh;
          background: #050505;
          color: #f2f0ec;
          font-family: var(--font-sans), system-ui, sans-serif;
          -webkit-font-smoothing: antialiased;
        }

        /* ── TOP BAR ── */
        .cs-topbar {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          z-index: 200;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 1rem;
          padding: 22px clamp(1.25rem, 4vw, 3.5rem);
          padding-right: clamp(150px, 16vw, 190px);
          background: linear-gradient(to bottom, rgba(5, 5, 5, 0.92), rgba(5, 5, 5, 0));
          font-family: var(--font-mono), monospace;
          font-size: 10px;
          font-weight: 600;
          letter-spacing: 0.14em;
          text-transform: uppercase;
        }

        .cs-back {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          color: rgba(242, 240, 236, 0.82);
          text-decoration: none;
          transition: color 200ms ease;
        }

        .cs-back:hover {
          color: #ffffff;
        }

        .cs-topbar-title {
          color: rgba(242, 240, 236, 0.72);
        }

        /* ── MAIN SHELL ── */
        .cs-main {
          width: 100%;
          max-width: 1180px;
          margin: 0 auto;
          padding: clamp(6.5rem, 14vh, 10rem) clamp(1.25rem, 4vw, 2.5rem) clamp(3rem, 8vh, 6rem);
        }

        .cs-dash {
          display: inline-block;
          width: 22px;
          height: 1px;
          background: rgba(242, 240, 236, 0.4);
          vertical-align: middle;
        }

        /* ── HERO ── */
        .cs-hero {
          padding-bottom: clamp(2.5rem, 6vh, 4.5rem);
        }

        .cs-eyebrow {
          display: flex;
          align-items: center;
          gap: 12px;
          margin: 0 0 clamp(1.25rem, 3vh, 2rem);
          font-family: var(--font-mono), monospace;
          font-size: 11px;
          font-weight: 500;
          letter-spacing: 0.16em;
          text-transform: uppercase;
          color: rgba(242, 240, 236, 0.62);
        }

        .cs-title {
          margin: 0 0 clamp(1.25rem, 3vh, 2rem);
          font-family: var(--font-display), var(--font-sans), sans-serif;
          font-size: clamp(3.5rem, 11vw, 9rem);
          font-weight: 700;
          line-height: 0.92;
          letter-spacing: -0.035em;
          color: #ffffff;
        }

        .cs-lede {
          margin: 0 0 clamp(1.75rem, 4vh, 2.5rem);
          max-width: 62ch;
          font-size: clamp(1rem, 1.35vw, 1.2rem);
          line-height: 1.6;
          color: rgba(242, 240, 236, 0.72);
        }

        .cs-actions {
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          gap: 12px;
        }

        .cs-btn {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          height: 46px;
          padding: 0 22px;
          border-radius: 999px;
          font-family: var(--font-mono), monospace;
          font-size: 10.5px;
          font-weight: 600;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          text-decoration: none;
          transition: background 200ms ease, color 200ms ease, border-color 200ms ease, transform 200ms ease;
        }

        .cs-btn:hover {
          transform: translateY(-1px);
        }

        .cs-btn--solid {
          background: #f2f0ec;
          color: #050505;
          border: 1px solid #f2f0ec;
        }

        .cs-btn--solid:hover {
          background: #ffffff;
        }

        .cs-btn--ghost {
          background: transparent;
          color: #f2f0ec;
          border: 1px solid rgba(242, 240, 236, 0.28);
        }

        .cs-btn--ghost:hover {
          border-color: rgba(242, 240, 236, 0.7);
          background: rgba(242, 240, 236, 0.06);
        }

        .cs-btn-icon {
          width: 15px;
          height: 15px;
        }

        /* ── PREVIEW SHOT ── */
        .cs-shot {
          margin: 0 0 clamp(2.5rem, 6vh, 4.5rem);
          padding: clamp(0.75rem, 2vw, 1.5rem);
          border: 1px solid rgba(242, 240, 236, 0.1);
          border-radius: 18px;
          background: #0b0b0d;
          overflow: hidden;
        }

        .cs-shot--phone {
          display: flex;
          justify-content: center;
          background: #08080a;
        }

        /* ── META ROW ── */
        .cs-meta {
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          gap: clamp(1.25rem, 3vw, 2.5rem);
          padding: clamp(1.5rem, 3vh, 2rem) 0;
          border-top: 1px solid rgba(242, 240, 236, 0.14);
          border-bottom: 1px solid rgba(242, 240, 236, 0.14);
          margin-bottom: clamp(2.5rem, 6vh, 4.5rem);
        }

        .cs-meta-cell {
          display: flex;
          flex-direction: column;
          gap: 8px;
          min-width: 0;
        }

        .cs-meta-label {
          font-family: var(--font-mono), monospace;
          font-size: 9.5px;
          font-weight: 600;
          letter-spacing: 0.16em;
          text-transform: uppercase;
          color: rgba(242, 240, 236, 0.46);
        }

        .cs-meta-value {
          font-size: 0.95rem;
          line-height: 1.5;
          color: rgba(242, 240, 236, 0.9);
        }

        /* ── STORY ROWS ── */
        .cs-rows {
          display: flex;
          flex-direction: column;
        }

        .cs-row {
          display: grid;
          grid-template-columns: minmax(150px, 240px) minmax(0, 1fr);
          gap: clamp(1.5rem, 5vw, 4.5rem);
          padding: clamp(2rem, 5vh, 3.5rem) 0;
          border-top: 1px solid rgba(242, 240, 236, 0.14);
        }

        .cs-rows .cs-row:last-child {
          border-bottom: 1px solid rgba(242, 240, 236, 0.14);
        }

        .cs-row-label {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          align-self: start;
          padding-top: 0.55rem;
          font-family: var(--font-mono), monospace;
          font-size: 10px;
          font-weight: 600;
          letter-spacing: 0.16em;
          text-transform: uppercase;
          color: rgba(242, 240, 236, 0.52);
        }

        .cs-row-text {
          margin: 0;
          font-size: clamp(1.25rem, 2.2vw, 1.75rem);
          line-height: 1.42;
          letter-spacing: -0.01em;
          color: rgba(242, 240, 236, 0.94);
        }

        .cs-row-body {
          display: flex;
          flex-direction: column;
          gap: 1.75rem;
        }

        .cs-steps {
          list-style: none;
          margin: 0;
          padding: 0;
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 1rem;
        }

        .cs-step {
          display: flex;
          gap: 14px;
          padding: 1.1rem 1.2rem;
          border: 1px solid rgba(242, 240, 236, 0.12);
          border-radius: 10px;
          background: rgba(242, 240, 236, 0.02);
        }

        .cs-step-num {
          font-family: var(--font-mono), monospace;
          font-size: 10px;
          font-weight: 600;
          letter-spacing: 0.12em;
          color: #ff5a2e;
          padding-top: 3px;
        }

        .cs-step-title {
          display: block;
          margin-bottom: 5px;
          font-size: 0.95rem;
          font-weight: 600;
          color: #ffffff;
        }

        .cs-step-desc {
          margin: 0;
          font-size: 0.85rem;
          line-height: 1.55;
          color: rgba(242, 240, 236, 0.62);
        }

        /* ── CAPABILITIES ── */
        .cs-row--caps {
          border-bottom: 1px solid rgba(242, 240, 236, 0.14);
        }

        .cs-caps-grid {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 1rem;
        }

        .cs-cap-card {
          padding: 1.25rem 1.35rem;
          border: 1px solid rgba(242, 240, 236, 0.12);
          border-radius: 10px;
          background: rgba(242, 240, 236, 0.02);
        }

        .cs-cap-title {
          display: block;
          margin-bottom: 8px;
          font-family: var(--font-mono), monospace;
          font-size: 10px;
          font-weight: 600;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          color: #ff5a2e;
        }

        .cs-cap-detail {
          margin: 0;
          font-size: 0.88rem;
          line-height: 1.6;
          color: rgba(242, 240, 236, 0.68);
        }

        /* ── STACK ── */
        .cs-stack {
          display: flex;
          flex-direction: column;
        }

        .cs-stack-item {
          padding: 1.1rem 0;
          border-bottom: 1px solid rgba(242, 240, 236, 0.1);
        }

        .cs-stack-item:first-child {
          padding-top: 0.35rem;
        }

        .cs-stack-item:last-child {
          border-bottom: none;
          padding-bottom: 0;
        }

        .cs-stack-head {
          display: flex;
          flex-wrap: wrap;
          align-items: baseline;
          gap: 6px 14px;
          margin-bottom: 6px;
        }

        .cs-stack-name {
          font-size: 1.05rem;
          font-weight: 600;
          color: #ffffff;
        }

        .cs-stack-role {
          font-family: var(--font-mono), monospace;
          font-size: 9.5px;
          font-weight: 500;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          color: rgba(242, 240, 236, 0.46);
        }

        .cs-stack-reason {
          margin: 0;
          font-size: 0.92rem;
          line-height: 1.6;
          color: rgba(242, 240, 236, 0.66);
        }

        /* ── RESULTS ── */
        .cs-results {
          display: flex;
          flex-direction: column;
          gap: clamp(1.5rem, 4vh, 2.5rem);
          padding: clamp(2.5rem, 6vh, 4rem) 0;
          border-top: 1px solid rgba(242, 240, 236, 0.14);
        }

        .cs-stats {
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          gap: clamp(1.25rem, 3vw, 2.5rem);
          padding: clamp(1.25rem, 3vh, 2rem) 0;
          border-top: 1px solid rgba(242, 240, 236, 0.14);
          border-bottom: 1px solid rgba(242, 240, 236, 0.14);
        }

        .cs-stat {
          display: flex;
          flex-direction: column;
          gap: 10px;
          min-width: 0;
        }

        .cs-stat-value {
          font-family: var(--font-display), var(--font-sans), sans-serif;
          font-size: clamp(2rem, 4.5vw, 3.6rem);
          font-weight: 600;
          line-height: 1;
          letter-spacing: -0.03em;
          color: #ffffff;
        }

        .cs-stat-label {
          font-family: var(--font-mono), monospace;
          font-size: 9.5px;
          font-weight: 500;
          letter-spacing: 0.14em;
          text-transform: uppercase;
          color: rgba(242, 240, 236, 0.5);
        }

        /* ── NEXT BUILD ── */
        .cs-next {
          display: flex;
          flex-direction: column;
          gap: clamp(1.25rem, 3vh, 2rem);
          padding: clamp(2.5rem, 6vh, 4rem) 0 clamp(1rem, 3vh, 2rem);
        }

        .cs-next-link {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 1.5rem;
          color: #ffffff;
          text-decoration: none;
          transition: color 200ms ease;
        }

        .cs-next-link:hover {
          color: #ff5a2e;
        }

        .cs-next-title {
          font-family: var(--font-display), var(--font-sans), sans-serif;
          font-size: clamp(2.25rem, 6vw, 4.5rem);
          font-weight: 600;
          line-height: 1;
          letter-spacing: -0.03em;
        }

        .cs-next-link svg {
          flex-shrink: 0;
          transition: transform 220ms ease;
        }

        .cs-next-link:hover svg {
          transform: translate(5px, -5px);
        }

        /* ── FOOTER ── */
        .cs-footer {
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          justify-content: space-between;
          gap: 1rem 2rem;
          max-width: 1180px;
          margin: 0 auto;
          padding: 1.5rem clamp(1.25rem, 4vw, 2.5rem) 2rem;
          border-top: 1px solid rgba(242, 240, 236, 0.14);
          font-family: var(--font-mono), monospace;
          font-size: 9.5px;
          font-weight: 500;
          letter-spacing: 0.14em;
          text-transform: uppercase;
          color: rgba(242, 240, 236, 0.56);
        }

        .cs-footer-links {
          display: flex;
          flex-wrap: wrap;
          gap: 0.75rem 1.5rem;
        }

        .cs-footer-link,
        .cs-footer-mail {
          color: inherit;
          text-decoration: none;
          transition: color 200ms ease;
        }

        .cs-footer-link:hover,
        .cs-footer-mail:hover {
          color: #ffffff;
        }

        /* ── RESPONSIVE ── */
        @media (max-width: 900px) {
          .cs-meta {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }

          .cs-stats {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }

          .cs-row {
            grid-template-columns: 1fr;
            gap: 1rem;
          }

          .cs-row-label {
            padding-top: 0;
          }
        }

        @media (max-width: 640px) {
          .cs-topbar {
            padding-top: 16px;
            padding-bottom: 16px;
          }

          .cs-main {
            padding-top: 5.5rem;
          }

          .cs-steps,
          .cs-caps-grid {
            grid-template-columns: 1fr;
          }

          .cs-footer {
            flex-direction: column;
            align-items: flex-start;
          }
        }
      `}</style>
    </div>
  )
}
