import React from 'react'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import { caseStudies } from '@/data/caseStudiesData'
import projectsData from '@/data/projects.json'
import ProjectPreview from '@/components/ProjectPreview'
import VectorGrid from '@/components/VectorGrid'
import { SplitReveal, ClipReveal } from '@/components/SplitReveal'
import FadeIn from '@/components/FadeIn'
import { ArrowUpRight, ArrowRight, ArrowLeft } from '@/components/ArrowIcon'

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

export default async function CaseStudyPage({ params }: PageProps) {
  const { slug } = await params
  const study = caseStudies[slug]

  if (!study) {
    notFound()
  }

  const slugs = Object.keys(caseStudies)
  const currentIndex = slugs.indexOf(slug)
  const prevSlug = slugs[(currentIndex - 1 + slugs.length) % slugs.length]
  const nextSlug = slugs[(currentIndex + 1) % slugs.length]
  const prevProject = caseStudies[prevSlug]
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

  return (
    <div className="cs-root" id="main-content">
      {/* ── TOP STICKY BAR ── */}
      <nav className="cs-nav" aria-label="Case study navigation">
        <div className="cs-nav-inner">
          <Link href="/#projects" className="cs-back-link underline-sweep">
            <ArrowLeft size={13} />
            <span>ALL PROJECTS</span>
          </Link>

          <div className="cs-nav-badge">
            <span className="cs-dot-live" aria-hidden="true" />
            <span>CASE STUDY // {study.title.toUpperCase()}</span>
          </div>

          <div className="cs-nav-actions">
            {study.liveUrl ? (
              <a
                href={study.liveUrl}
                target="_blank"
                rel="noreferrer"
                className="cs-nav-btn cs-nav-btn--live"
                data-cursor="LIVE"
              >
                LIVE SITE <ArrowUpRight size={11} />
              </a>
            ) : null}
            {study.repoUrl ? (
              <a
                href={study.repoUrl}
                target="_blank"
                rel="noreferrer"
                className="cs-nav-btn cs-nav-btn--repo"
                data-cursor="GITHUB"
              >
                GITHUB <ArrowUpRight size={11} />
              </a>
            ) : null}
          </div>
        </div>
      </nav>

      {/* ── ACT 1: HERO (INK BLACK) ── */}
      <header className="cs-hero">
        <VectorGrid color="rgba(248, 94, 52, 0.22)" breaks={3} xGap={28} interactive />
        <div className="cs-shell cs-hero-inner">
          <div className="cs-hero-meta">
            <span className="cs-meta-cat">{study.category}</span>
            <span className="cs-meta-sep">/</span>
            <span className="cs-meta-year">{study.year}</span>
            <span className="cs-meta-sep">/</span>
            <span className="cs-meta-status">{study.statusLabel}</span>
          </div>

          <SplitReveal
            as="h1"
            lines={[study.title.toUpperCase()]}
            className="cs-title"
            triggerOnMount
          />

          <p className="cs-tagline">{study.tagline}</p>
          <p className="cs-subtitle">{study.subtitle}</p>

          <div className="cs-hero-actions">
            {study.liveUrl ? (
              <a
                href={study.liveUrl}
                target="_blank"
                rel="noreferrer"
                className="rect-btn"
                data-cursor="LIVE"
              >
                <span>LIVE SITE</span>
                <ArrowUpRight size={12} />
              </a>
            ) : null}
            {study.repoUrl ? (
              <a
                href={study.repoUrl}
                target="_blank"
                rel="noreferrer"
                className="rect-btn rect-btn--cream"
                data-cursor="GITHUB"
              >
                <span>SOURCE REPOSITORY</span>
                <ArrowUpRight size={12} />
              </a>
            ) : null}
            <a href="#cs-architecture" className="cta-text underline-sweep">
              <span>SYSTEM ARCHITECTURE</span>
              <ArrowRight size={12} />
            </a>
          </div>

          <div className="cs-stats-ribbon">
            {study.stats.map((stat, i) => (
              <div key={i} className="cs-stat-cell">
                <span className="cs-stat-val">{stat.value}</span>
                <span className="cs-stat-lbl">{stat.label}</span>
              </div>
            ))}
          </div>
        </div>
      </header>

      {/* ── ACT 2: OVERVIEW & INTERFACE PREVIEW (WARM BONE) ── */}
      <section className="cs-act cs-act--bone">
        <div className="cs-shell">
          <div className="cs-overview-grid">
            <div className="cs-overview-copy">
              <span className="cs-section-tag cs-section-tag--dark">01 // EXECUTIVE SUMMARY</span>
              <SplitReveal
                as="h2"
                lines={['PROJECT', 'OVERVIEW.']}
                className="cs-act-heading cs-act-heading--dark"
                stagger={0.07}
              />
              <p className="cs-prose cs-prose--dark">{study.overview}</p>
            </div>

            <ClipReveal delay={0.08} className="cs-overview-stage">
              <div className="cs-dual-grid">
                <div className="cs-dual-laptop">
                  <ProjectPreview project={rawProject} device="laptop" />
                </div>
                <div className="cs-dual-phone">
                  <ProjectPreview project={rawProject} device="phone" />
                </div>
              </div>
            </ClipReveal>
          </div>
        </div>
      </section>

      {/* ── ACT 3: PROBLEM & SOLUTION SPLIT (INK BLACK) ── */}
      <section className="cs-act cs-act--ink">
        <div className="cs-shell">
          <div className="cs-act-head">
            <span className="cs-section-tag">02 // PROBLEM &amp; RESOLUTION</span>
            <SplitReveal
              as="h2"
              lines={['WHY IT WAS BUILT.']}
              className="cs-act-heading"
            />
          </div>

          <div className="cs-ps-grid">
            <ClipReveal className="cs-ps-card cs-ps-card--problem">
              <span className="cs-ps-eyebrow">01 / THE BOTTLENECK</span>
              <h3 className="cs-ps-title">System Friction &amp; Constraints</h3>
              <p className="cs-prose">{study.problem}</p>
            </ClipReveal>

            <ClipReveal delay={0.1} className="cs-ps-card cs-ps-card--solution">
              <span className="cs-ps-eyebrow cs-ps-eyebrow--accent">02 / THE ARCHITECTURE</span>
              <h3 className="cs-ps-title">Engineering Solution</h3>
              <p className="cs-prose">{study.solution}</p>
            </ClipReveal>
          </div>
        </div>
      </section>

      {/* ── ACT 4: ARCHITECTURE, SYSTEM SPECS & CODE (SLATE TEAL) ── */}
      <section id="cs-architecture" className="cs-act cs-act--teal">
        <VectorGrid color="rgba(238, 227, 209, 0.14)" breaks={3} xGap={34} interactive />
        <div className="cs-shell cs-shell--z">
          <div className="cs-act-head">
            <span className="cs-section-tag cs-section-tag--amber">03 // SYSTEM ARCHITECTURE</span>
            <SplitReveal
              as="h2"
              lines={['EXECUTION PIPELINE.']}
              className="cs-act-heading"
            />
            <p className="cs-prose cs-prose--narrow">{study.architecture.overview}</p>
          </div>

          <div className="cs-steps-grid">
            {study.architecture.steps.map((step, idx) => (
              <FadeIn key={idx} delay={idx * 0.06} className="cs-step-card">
                <span className="cs-step-num">{step.number}</span>
                <h3 className="cs-step-title">{step.title}</h3>
                <p className="cs-step-desc">{step.description}</p>
              </FadeIn>
            ))}
          </div>

          {study.systemSpecs && study.systemSpecs.length > 0 ? (
            <div className="cs-specs-matrix">
              {study.systemSpecs.map((spec, idx) => (
                <div key={idx} className="cs-spec-cell">
                  <span className="cs-spec-label">{spec.label}</span>
                  <strong className="cs-spec-value">{spec.value}</strong>
                  <span className="cs-spec-note">{spec.note}</span>
                </div>
              ))}
            </div>
          ) : null}

          {study.codeSnippet ? (
            <ClipReveal delay={0.1} className="cs-code-card">
              <div className="cs-code-head">
                <span className="cs-code-lang">{study.codeSnippet.language.toUpperCase()}</span>
                <span className="cs-code-caption">{study.codeSnippet.caption}</span>
              </div>
              <pre className="cs-code-pre">
                <code>{study.codeSnippet.code}</code>
              </pre>
            </ClipReveal>
          ) : null}
        </div>
      </section>

      {/* ── ACT 5: STACK, CHALLENGES, FEATURES & OUTCOME (INK BLACK) ── */}
      <section className="cs-act cs-act--ink">
        <div className="cs-shell">
          {/* Tech Stack Table */}
          <div className="cs-block">
            <span className="cs-section-tag">04 // TECHNOLOGY CHOICES</span>
            <SplitReveal
              as="h2"
              lines={['STACK & RATIONALE.']}
              className="cs-act-heading"
            />

            <div className="cs-stack-table">
              {study.techStack.map((item, i) => (
                <FadeIn key={i} delay={i * 0.04} className="cs-stack-row">
                  <div className="cs-stack-left">
                    <strong className="cs-stack-name">{item.name}</strong>
                    <span className="cs-stack-role">{item.role}</span>
                  </div>
                  <p className="cs-stack-reason">{item.reason}</p>
                </FadeIn>
              ))}
            </div>
          </div>

          {/* Engineering Challenges */}
          <div className="cs-block">
            <span className="cs-section-tag">05 // TECHNICAL RIGOR</span>
            <SplitReveal
              as="h2"
              lines={['HARD-WON CHALLENGES.']}
              className="cs-act-heading"
            />

            <div className="cs-challenges-grid">
              {study.engineeringChallenges.map((item, i) => (
                <ClipReveal key={i} delay={i * 0.08} className="cs-challenge-card">
                  <span className="cs-challenge-tag">CHALLENGE // 0{i + 1}</span>
                  <h3 className="cs-challenge-title">{item.challenge}</h3>
                  <div className="cs-challenge-sol">
                    <span>ENGINEERING RESOLUTION</span>
                    <p>{item.solution}</p>
                  </div>
                </ClipReveal>
              ))}
            </div>
          </div>

          {/* Key Features + Lessons Learned */}
          <div className="cs-two-col">
            <div className="cs-list-panel">
              <span className="cs-section-tag">06 // CAPABILITIES</span>
              <h3 className="cs-sub-heading">Key Features</h3>
              <ul className="cs-ul">
                {study.keyFeatures.map((feat, i) => (
                  <li key={i}>
                    <span className="cs-ul-mark" aria-hidden="true">›</span>
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>

            {study.lessonsLearned && study.lessonsLearned.length > 0 ? (
              <div className="cs-list-panel cs-list-panel--alt">
                <span className="cs-section-tag cs-section-tag--amber">07 // RETROSPECTIVE</span>
                <h3 className="cs-sub-heading">Lessons &amp; Next Steps</h3>
                <ul className="cs-ul">
                  {study.lessonsLearned.map((lesson, i) => (
                    <li key={i}>
                      <span className="cs-ul-mark" aria-hidden="true">0{i + 1}</span>
                      <span>{lesson}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}
          </div>

          {/* Measured Outcome Banner */}
          <ClipReveal className="cs-results-banner">
            <span className="cs-results-label">MEASURED OUTCOME</span>
            <p className="cs-results-text">{study.results}</p>
          </ClipReveal>
        </div>
      </section>

      {/* ── FOOTER CASE STUDY NAVIGATION (WARM BONE) ── */}
      <footer className="cs-footer">
        <div className="cs-shell">
          <div className="cs-footer-grid">
            <Link href={`/projects/${prevProject.slug}`} className="cs-footer-card" data-cursor="PREV">
              <span className="cs-footer-dir">
                <ArrowLeft size={12} /> PREVIOUS CASE STUDY
              </span>
              <span className="cs-footer-title">{prevProject.title}</span>
              <span className="cs-footer-cat">{prevProject.category}</span>
            </Link>

            <Link
              href={`/projects/${nextProject.slug}`}
              className="cs-footer-card cs-footer-card--right"
              data-cursor="NEXT"
            >
              <span className="cs-footer-dir">
                NEXT CASE STUDY <ArrowRight size={12} />
              </span>
              <span className="cs-footer-title">{nextProject.title}</span>
              <span className="cs-footer-cat">{nextProject.category}</span>
            </Link>
          </div>

          <div className="cs-footer-bottom">
            <Link href="/#projects" className="rect-btn rect-btn--dark">
              <ArrowLeft size={12} />
              <span>RETURN TO PORTFOLIO</span>
            </Link>
          </div>
        </div>
      </footer>

      <style>{`
        .cs-root {
          min-height: 100vh;
          background: var(--black);
          color: var(--aths-special);
          font-family: var(--font-sans), system-ui, sans-serif;
        }

        .cs-shell {
          width: 100%;
          max-width: 1520px;
          margin: 0 auto;
        }

        .cs-shell--z {
          position: relative;
          z-index: 2;
        }

        /* ── TOP NAV ── */
        .cs-nav {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          height: 62px;
          background: rgba(5, 5, 7, 0.9);
          backdrop-filter: blur(12px);
          border-bottom: 1px solid rgba(238, 227, 209, 0.14);
          z-index: 200;
        }

        .cs-nav-inner {
          max-width: 1640px;
          margin: 0 auto;
          height: 100%;
          padding: 0 clamp(148px, 16vw, 190px) 0 var(--box-padding);
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 1rem;
        }

        .cs-back-link {
          display: inline-flex;
          align-items: center;
          gap: 7px;
          font-family: var(--font-mono), monospace;
          font-size: 10.5px;
          font-weight: 700;
          letter-spacing: 0.12em;
          color: var(--aths-special);
          text-decoration: none;
        }

        .cs-back-link:hover {
          color: var(--flamingo);
        }

        .cs-nav-badge {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          font-family: var(--font-mono), monospace;
          font-size: 10px;
          font-weight: 600;
          letter-spacing: 0.12em;
          color: rgba(238, 227, 209, 0.65);
        }

        .cs-dot-live {
          width: 6px;
          height: 6px;
          background: var(--flamingo);
          animation: pulse-dot 2s infinite;
        }

        .cs-nav-actions {
          display: flex;
          align-items: center;
          gap: 8px;
        }

        .cs-nav-btn {
          font-family: var(--font-mono), monospace;
          font-size: 9.5px;
          font-weight: 700;
          letter-spacing: 0.1em;
          text-decoration: none;
          display: inline-flex;
          align-items: center;
          gap: 5px;
          padding: 7px 14px;
          clip-path: polygon(0% 5%, 97% 0%, 100% 95%, 3% 100%);
          transition: transform 200ms ease, background 200ms ease;
        }

        .cs-nav-btn:hover {
          transform: translateY(-1px);
        }

        .cs-nav-btn--live {
          background: var(--flamingo);
          color: var(--black);
        }

        .cs-nav-btn--repo {
          background: var(--aths-special);
          color: var(--black);
        }

        /* ── HERO ACT ── */
        .cs-hero {
          position: relative;
          padding: calc(62px + clamp(2.5rem, 6vh, 4.5rem)) var(--box-padding) clamp(3rem, 6vh, 4.5rem);
          background: #050507;
          overflow: hidden;
          border-bottom: 1px solid rgba(238, 227, 209, 0.14);
        }

        .cs-hero-inner {
          position: relative;
          z-index: 2;
          display: flex;
          flex-direction: column;
          gap: 1.25rem;
        }

        .cs-hero-meta {
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          gap: 10px;
          font-family: var(--font-mono), monospace;
          font-size: 10.5px;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 0.14em;
        }

        .cs-meta-cat {
          color: var(--flamingo);
        }

        .cs-meta-sep {
          color: rgba(238, 227, 209, 0.3);
        }

        .cs-meta-year {
          color: rgba(238, 227, 209, 0.7);
        }

        .cs-meta-status {
          padding: 3px 10px;
          background: rgba(248, 163, 81, 0.14);
          border: 1px solid rgba(248, 163, 81, 0.35);
          color: var(--tan-hide);
        }

        .cs-title {
          margin: 0;
          font-family: var(--font-display), sans-serif;
          font-size: clamp(4.2rem, 12vw, 11rem);
          font-weight: 700;
          line-height: 0.84;
          letter-spacing: -0.03em;
          color: var(--aths-special);
        }

        .cs-tagline {
          margin: 0;
          font-family: var(--font-mono), monospace;
          font-size: clamp(11px, 1.1vw, 13px);
          font-weight: 700;
          letter-spacing: 0.15em;
          color: var(--tan-hide);
        }

        .cs-subtitle {
          margin: 0;
          font-family: var(--font-serif), serif;
          font-style: italic;
          font-size: clamp(1.35rem, 2.3vw, 2rem);
          line-height: 1.35;
          color: rgba(238, 227, 209, 0.88);
          max-width: 48ch;
        }

        .cs-hero-actions {
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          gap: 12px 20px;
          margin-top: 0.5rem;
        }

        .cs-stats-ribbon {
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          gap: 12px;
          margin-top: clamp(1.5rem, 3.5vh, 2.5rem);
        }

        .cs-stat-cell {
          display: flex;
          flex-direction: column;
          gap: 4px;
          padding: 1.15rem 1.25rem;
          background: rgba(238, 227, 209, 0.04);
          border: 1px solid rgba(238, 227, 209, 0.14);
          clip-path: polygon(0% 0%, calc(100% - 18px) 0%, 100% 18px, 100% 100%, 0% 100%);
        }

        .cs-stat-val {
          font-family: var(--font-display), sans-serif;
          font-size: clamp(2.1rem, 3.5vw, 3.25rem);
          font-weight: 700;
          line-height: 0.92;
          color: var(--flamingo);
        }

        .cs-stat-lbl {
          font-family: var(--font-mono), monospace;
          font-size: 9.5px;
          font-weight: 600;
          text-transform: uppercase;
          letter-spacing: 0.12em;
          color: rgba(238, 227, 209, 0.65);
        }

        /* ── SHARED ACTS ── */
        .cs-act {
          position: relative;
          padding: clamp(4rem, 8.5vh, 7rem) var(--box-padding);
          overflow: hidden;
        }

        .cs-act--bone {
          background: var(--aths-special);
          color: var(--black);
        }

        .cs-act--ink {
          background: var(--black);
          color: var(--aths-special);
        }

        .cs-act--teal {
          background: var(--ming);
          color: var(--aths-special);
        }

        .cs-section-tag {
          display: inline-block;
          font-family: var(--font-mono), monospace;
          font-size: 10px;
          font-weight: 700;
          letter-spacing: 0.16em;
          text-transform: uppercase;
          color: var(--flamingo);
          margin-bottom: 0.75rem;
        }

        .cs-section-tag--dark {
          color: var(--black);
          background: rgba(248, 94, 52, 0.22);
          padding: 3px 8px;
        }

        .cs-section-tag--amber {
          color: var(--tan-hide);
        }

        .cs-act-head {
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
          margin-bottom: clamp(2rem, 4vh, 3rem);
        }

        .cs-act-heading {
          margin: 0;
          font-family: var(--font-display), sans-serif;
          font-size: clamp(2.75rem, 6vw, 5.25rem);
          font-weight: 700;
          line-height: 0.88;
          letter-spacing: -0.025em;
          text-transform: uppercase;
          color: var(--aths-special);
        }

        .cs-act-heading--dark {
          color: var(--black);
        }

        .cs-prose {
          margin: 0;
          font-family: var(--font-sans), sans-serif;
          font-size: clamp(1rem, 1.25vw, 1.15rem);
          line-height: 1.72;
          color: rgba(238, 227, 209, 0.84);
        }

        .cs-prose--dark {
          color: rgba(2, 2, 2, 0.84);
          margin-top: 1.25rem;
        }

        .cs-prose--narrow {
          max-width: 66ch;
          margin-top: 0.5rem;
        }

        /* ── OVERVIEW & PREVIEW ── */
        .cs-overview-grid {
          display: grid;
          grid-template-columns: minmax(0, 0.88fr) minmax(0, 1.12fr);
          gap: clamp(2rem, 5vw, 4.5rem);
          align-items: center;
        }

        .cs-overview-stage {
          padding: clamp(1rem, 2vw, 1.75rem);
          background: #070709;
          clip-path: polygon(0% 0%, calc(100% - 34px) 0%, 100% 34px, 100% 100%, 24px 100%, 0% calc(100% - 24px));
        }

        .cs-dual-grid {
          display: grid;
          grid-template-columns: minmax(0, 1.45fr) minmax(0, 0.85fr);
          gap: 1.25rem;
          align-items: center;
        }

        .cs-dual-laptop {
          height: clamp(240px, 26vw, 360px);
        }

        .cs-dual-phone {
          height: clamp(280px, 30vw, 380px);
        }

        /* ── PROBLEM & SOLUTION ── */
        .cs-ps-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 1.75rem;
        }

        .cs-ps-card {
          padding: clamp(1.75rem, 3vw, 2.5rem);
          background: #0b0b0f;
          border: 1px solid rgba(238, 227, 209, 0.14);
          display: flex;
          flex-direction: column;
          gap: 0.85rem;
          clip-path: polygon(0% 0%, calc(100% - 28px) 0%, 100% 28px, 100% 100%, 20px 100%, 0% calc(100% - 20px));
        }

        .cs-ps-card--problem {
          border-top: 3px solid var(--tan-hide);
        }

        .cs-ps-card--solution {
          border-top: 3px solid var(--flamingo);
        }

        .cs-ps-eyebrow {
          font-family: var(--font-mono), monospace;
          font-size: 9.5px;
          font-weight: 700;
          letter-spacing: 0.14em;
          color: var(--tan-hide);
        }

        .cs-ps-eyebrow--accent {
          color: var(--flamingo);
        }

        .cs-ps-title {
          margin: 0;
          font-family: var(--font-display), sans-serif;
          font-size: clamp(1.75rem, 2.8vw, 2.5rem);
          font-weight: 700;
          text-transform: uppercase;
          line-height: 0.96;
          color: var(--aths-special);
        }

        /* ── ARCHITECTURE STEPS, SPECS, CODE ── */
        .cs-steps-grid {
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          gap: 1.25rem;
        }

        .cs-step-card {
          padding: 1.5rem;
          background: rgba(8, 24, 31, 0.86);
          border: 1px solid rgba(238, 227, 209, 0.2);
          clip-path: polygon(0% 0%, calc(100% - 20px) 0%, 100% 20px, 100% 100%, 0% 100%);
          display: flex;
          flex-direction: column;
          gap: 10px;
          height: 100%;
        }

        .cs-step-num {
          font-family: var(--font-display), sans-serif;
          font-size: 2.25rem;
          font-weight: 700;
          line-height: 0.9;
          color: var(--tan-hide);
        }

        .cs-step-title {
          margin: 0;
          font-family: var(--font-mono), monospace;
          font-size: 11px;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 0.08em;
          color: var(--aths-special);
        }

        .cs-step-desc {
          margin: 0;
          font-size: 0.92rem;
          line-height: 1.58;
          color: rgba(238, 227, 209, 0.78);
        }

        .cs-specs-matrix {
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          gap: 12px;
          margin-top: 1.5rem;
        }

        .cs-spec-cell {
          display: flex;
          flex-direction: column;
          gap: 5px;
          padding: 1.15rem 1.25rem;
          background: rgba(2, 2, 2, 0.56);
          border: 1px solid rgba(238, 227, 209, 0.18);
        }

        .cs-spec-label {
          font-family: var(--font-mono), monospace;
          font-size: 9px;
          font-weight: 700;
          letter-spacing: 0.14em;
          color: var(--tan-hide);
        }

        .cs-spec-value {
          font-family: var(--font-display), sans-serif;
          font-size: 1.75rem;
          font-weight: 700;
          line-height: 1;
          color: var(--aths-special);
        }

        .cs-spec-note {
          font-size: 0.85rem;
          line-height: 1.4;
          color: rgba(238, 227, 209, 0.72);
        }

        .cs-code-card {
          margin-top: 1.5rem;
          background: #060709;
          border: 1px solid rgba(238, 227, 209, 0.2);
          clip-path: polygon(0% 0%, calc(100% - 26px) 0%, 100% 26px, 100% 100%, 0% 100%);
          overflow: hidden;
        }

        .cs-code-head {
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          justify-content: space-between;
          gap: 0.75rem;
          padding: 12px 18px;
          background: rgba(238, 227, 209, 0.05);
          border-bottom: 1px solid rgba(238, 227, 209, 0.12);
          font-family: var(--font-mono), monospace;
          font-size: 9.5px;
        }

        .cs-code-lang {
          font-weight: 700;
          letter-spacing: 0.14em;
          color: var(--flamingo);
        }

        .cs-code-caption {
          color: rgba(238, 227, 209, 0.72);
        }

        .cs-code-pre {
          margin: 0;
          padding: 1.25rem 1.5rem;
          overflow-x: auto;
          font-family: var(--font-mono), monospace;
          font-size: 12px;
          line-height: 1.65;
          color: var(--aths-special);
        }

        /* ── STACK, CHALLENGES, FEATURES, OUTCOMES ── */
        .cs-block + .cs-block {
          margin-top: clamp(3.5rem, 7vh, 5.5rem);
        }

        .cs-stack-table {
          margin-top: 1.75rem;
          border-top: 1px solid rgba(238, 227, 209, 0.16);
        }

        .cs-stack-row {
          display: grid;
          grid-template-columns: 280px 1fr;
          gap: 1.5rem;
          align-items: center;
          padding: 1.35rem 0;
          border-bottom: 1px solid rgba(238, 227, 209, 0.14);
        }

        .cs-stack-left {
          display: flex;
          flex-direction: column;
          gap: 4px;
        }

        .cs-stack-name {
          font-family: var(--font-mono), monospace;
          font-size: 12px;
          font-weight: 700;
          color: var(--aths-special);
        }

        .cs-stack-role {
          font-family: var(--font-mono), monospace;
          font-size: 9.5px;
          text-transform: uppercase;
          letter-spacing: 0.08em;
          color: var(--flamingo);
        }

        .cs-stack-reason {
          margin: 0;
          font-size: 0.96rem;
          line-height: 1.6;
          color: rgba(238, 227, 209, 0.78);
        }

        .cs-challenges-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 1.5rem;
          margin-top: 1.75rem;
        }

        .cs-challenge-card {
          padding: 1.75rem;
          background: #0b0b0f;
          border: 1px solid rgba(238, 227, 209, 0.14);
          clip-path: polygon(0% 0%, calc(100% - 24px) 0%, 100% 24px, 100% 100%, 0% 100%);
          display: flex;
          flex-direction: column;
          gap: 0.85rem;
        }

        .cs-challenge-tag {
          font-family: var(--font-mono), monospace;
          font-size: 9.5px;
          font-weight: 700;
          letter-spacing: 0.14em;
          color: var(--flamingo);
        }

        .cs-challenge-title {
          margin: 0;
          font-family: var(--font-display), sans-serif;
          font-size: 1.75rem;
          font-weight: 700;
          text-transform: uppercase;
          line-height: 0.98;
          color: var(--aths-special);
        }

        .cs-challenge-sol {
          margin-top: auto;
          padding: 1rem;
          background: rgba(238, 227, 209, 0.04);
          border-left: 2px solid var(--tan-hide);
        }

        .cs-challenge-sol span {
          display: block;
          font-family: var(--font-mono), monospace;
          font-size: 8.5px;
          font-weight: 700;
          letter-spacing: 0.14em;
          color: var(--tan-hide);
          margin-bottom: 5px;
        }

        .cs-challenge-sol p {
          margin: 0;
          font-size: 0.92rem;
          line-height: 1.6;
          color: rgba(238, 227, 209, 0.82);
        }

        .cs-two-col {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 1.5rem;
          margin-top: clamp(3.5rem, 7vh, 5.5rem);
        }

        .cs-list-panel {
          padding: 1.75rem;
          background: #0b0b0f;
          border: 1px solid rgba(238, 227, 209, 0.14);
        }

        .cs-sub-heading {
          margin: 0 0 1.25rem;
          font-family: var(--font-display), sans-serif;
          font-size: 2rem;
          font-weight: 700;
          text-transform: uppercase;
          line-height: 0.95;
          color: var(--aths-special);
        }

        .cs-ul {
          list-style: none;
          margin: 0;
          padding: 0;
          display: flex;
          flex-direction: column;
          gap: 12px;
        }

        .cs-ul li {
          display: flex;
          align-items: flex-start;
          gap: 10px;
          font-size: 0.94rem;
          line-height: 1.58;
          color: rgba(238, 227, 209, 0.84);
        }

        .cs-ul-mark {
          font-family: var(--font-mono), monospace;
          font-size: 11px;
          font-weight: 700;
          color: var(--flamingo);
          flex-shrink: 0;
          margin-top: 2px;
        }

        .cs-results-banner {
          margin-top: 2rem;
          padding: clamp(1.5rem, 3vw, 2.25rem);
          background: var(--flamingo);
          color: var(--black);
          clip-path: polygon(0% 0%, calc(100% - 28px) 0%, 100% 28px, 100% 100%, 20px 100%, 0% calc(100% - 20px));
        }

        .cs-results-label {
          display: block;
          font-family: var(--font-mono), monospace;
          font-size: 9.5px;
          font-weight: 700;
          letter-spacing: 0.16em;
          margin-bottom: 6px;
        }

        .cs-results-text {
          margin: 0;
          font-family: var(--font-sans), sans-serif;
          font-size: clamp(1.05rem, 1.4vw, 1.25rem);
          font-weight: 600;
          line-height: 1.5;
        }

        /* ── FOOTER ── */
        .cs-footer {
          padding: clamp(3.5rem, 7vh, 5.5rem) var(--box-padding);
          background: var(--aths-special);
          color: var(--black);
        }

        .cs-footer-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 1.5rem;
          margin-bottom: 2.5rem;
        }

        .cs-footer-card {
          padding: 2rem;
          background: #08080a;
          color: var(--aths-special);
          text-decoration: none;
          display: flex;
          flex-direction: column;
          gap: 8px;
          clip-path: polygon(0% 0%, calc(100% - 26px) 0%, 100% 26px, 100% 100%, 0% 100%);
          transition: transform 240ms var(--easing-monument), background-color 220ms ease;
        }

        .cs-footer-card:hover {
          transform: translateY(-4px);
          background: #141419;
        }

        .cs-footer-card--right {
          text-align: right;
          align-items: flex-end;
        }

        .cs-footer-dir {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          font-family: var(--font-mono), monospace;
          font-size: 9.5px;
          font-weight: 700;
          letter-spacing: 0.14em;
          color: var(--flamingo);
        }

        .cs-footer-title {
          font-family: var(--font-display), sans-serif;
          font-size: clamp(2rem, 3.5vw, 3rem);
          font-weight: 700;
          text-transform: uppercase;
          line-height: 0.92;
        }

        .cs-footer-cat {
          font-family: var(--font-mono), monospace;
          font-size: 9.5px;
          text-transform: uppercase;
          letter-spacing: 0.1em;
          color: rgba(238, 227, 209, 0.56);
        }

        .cs-footer-bottom {
          display: flex;
          justify-content: center;
        }

        @media (max-width: 1024px) {
          .cs-overview-grid,
          .cs-ps-grid,
          .cs-challenges-grid,
          .cs-two-col {
            grid-template-columns: 1fr;
          }

          .cs-steps-grid,
          .cs-specs-matrix,
          .cs-stats-ribbon {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }
        }

        @media (max-width: 760px) {
          .cs-nav-badge,
          .cs-nav-actions {
            display: none;
          }

          .cs-dual-grid {
            grid-template-columns: 1fr;
          }

          .cs-stack-row {
            grid-template-columns: 1fr;
            gap: 0.5rem;
          }

          .cs-footer-grid {
            grid-template-columns: 1fr;
          }

          .cs-footer-card--right {
            text-align: left;
            align-items: flex-start;
          }
        }

        @media (max-width: 540px) {
          .cs-steps-grid,
          .cs-specs-matrix,
          .cs-stats-ribbon {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </div>
  )
}
