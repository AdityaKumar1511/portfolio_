'use client'

import { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import meta from '@/data/meta.json'
import aboutData from '@/data/about.json'
import { SplitReveal, ClipReveal } from './SplitReveal'
import { ArrowUpRight } from './ArrowIcon'
import VectorGrid from './VectorGrid'

gsap.registerPlugin(useGSAP, ScrollTrigger)

export default function About() {
  const { github, resumeUrl } = meta
  const { serial, heading, bio, githubBtnLabel, resumeBtnLabel, principle } = aboutData
  const headingLines = heading.split('\n')
  const sectionRef = useRef<HTMLElement>(null)
  const ruleRef = useRef<HTMLSpanElement>(null)

  useGSAP(
    () => {
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      if (reduced || !ruleRef.current) return

      gsap.fromTo(
        ruleRef.current,
        { scaleX: 0 },
        {
          scaleX: 1,
          duration: 0.9,
          ease: 'power4.out',
          transformOrigin: 'left center',
          scrollTrigger: {
            trigger: ruleRef.current,
            start: 'top 88%',
            once: true,
          },
        }
      )
    },
    { scope: sectionRef }
  )

  return (
    <section id="about" ref={sectionRef} className="about-section">
      <VectorGrid color="rgba(118, 0, 0, 0.08)" breaks={3} xGap={34} interactive />

      <div className="about-shell">
        <div className="about-top">
          <span className="about-label">
            <span className="about-label-line" />
            01 // About
          </span>
          <span className="about-serial">{serial}</span>
        </div>

        <div className="about-grid">
          <div className="about-heading-col">
            <SplitReveal
              as="h2"
              lines={headingLines}
              className="about-heading"
              stagger={0.08}
            />
            <span ref={ruleRef} className="about-rule" aria-hidden="true" />
            <p className="about-editorial-note">
              Built for <em>clarity under pressure</em> — clean abstractions, predictable failure states.
            </p>
          </div>

          <ClipReveal delay={0.1} className="about-copy-col">
            <p
              className="about-bio"
              dangerouslySetInnerHTML={{ __html: bio }}
            />

            <div className="about-actions">
              <a
                href={github}
                target="_blank"
                rel="noreferrer"
                className="rect-btn rect-btn--dark"
                data-cursor-label="GITHUB"
              >
                <span>{githubBtnLabel}</span>
                <ArrowUpRight size={12} />
              </a>
              <a
                href={resumeUrl}
                target="_blank"
                rel="noreferrer"
                className="cta-text underline-sweep"
                data-cursor-label="PDF"
              >
                <span>{resumeBtnLabel}</span>
                <ArrowUpRight size={12} />
              </a>
            </div>
          </ClipReveal>
        </div>

        <ClipReveal delay={0.15} variant="wipe-up">
          <div className="about-principle">
            <span className="about-principle-label">Principle /</span>
            <p>{principle}</p>
          </div>
        </ClipReveal>
      </div>

      <style>{`
        .about-section {
          position: relative;
          padding: clamp(5rem, 12vh, 9rem) var(--box-padding);
          background: var(--aths-special);
          color: var(--black);
          overflow: hidden;
        }

        .about-shell {
          position: relative;
          z-index: 2;
          width: 100%;
          max-width: 1640px;
          margin: 0 auto;
        }

        .about-top {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 1.5rem;
          padding-bottom: 16px;
          border-bottom: 1px solid var(--rule-dark);
          font-family: var(--font-mono), monospace;
          font-size: 10px;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 0.14em;
        }

        .about-label {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          color: var(--flamingo);
        }

        .about-label-line {
          width: 28px;
          height: 2px;
          background: var(--flamingo);
          flex-shrink: 0;
        }

        .about-serial {
          color: rgba(2, 2, 2, 0.56);
        }

        .about-grid {
          display: grid;
          grid-template-columns: minmax(0, 1.18fr) minmax(0, 0.82fr);
          gap: clamp(3rem, 7vw, 8rem);
          align-items: start;
          padding-block: clamp(3.5rem, 8vh, 6.5rem);
        }

        .about-heading {
          margin: 0;
          font-family: var(--font-display), sans-serif;
          font-size: clamp(3.25rem, 7.6vw, 7.25rem);
          font-weight: 700;
          line-height: 0.88;
          letter-spacing: -0.025em;
          text-transform: uppercase;
          color: var(--black);
        }

        .about-rule {
          display: block;
          width: clamp(90px, 12vw, 165px);
          height: 4px;
          margin-top: clamp(1.5rem, 3.5vh, 2.5rem);
          background: var(--flamingo);
        }

        .about-editorial-note {
          margin: 1.35rem 0 0;
          font-family: var(--font-sans), sans-serif;
          font-size: clamp(0.98rem, 1.25vw, 1.15rem);
          color: rgba(2, 2, 2, 0.72);
        }

        .about-editorial-note em {
          font-family: var(--font-serif), serif;
          font-style: italic;
          font-size: 1.22em;
          color: var(--black);
          text-decoration: underline;
          text-decoration-color: var(--flamingo);
          text-underline-offset: 4px;
        }

        .about-copy-col {
          padding-left: clamp(2rem, 4vw, 4rem);
          border-left: 1px solid var(--rule-dark);
        }

        .about-bio {
          margin: 0;
          max-width: 54ch;
          font-family: var(--font-sans), sans-serif;
          font-size: clamp(1.05rem, 1.35vw, 1.2rem);
          line-height: 1.68;
          color: rgba(2, 2, 2, 0.84);
        }

        .about-bio .highlight {
          color: var(--black);
          font-weight: 600;
          background: rgba(248, 94, 52, 0.22);
          padding: 0 4px;
        }

        .about-actions {
          display: flex;
          align-items: center;
          flex-wrap: wrap;
          gap: 10px 24px;
          margin-top: clamp(2rem, 4vh, 2.75rem);
          color: var(--black);
        }

        .about-actions .cta-text:hover {
          color: var(--flamingo);
        }

        .about-principle {
          display: grid;
          grid-template-columns: minmax(0, 1.18fr) minmax(0, 0.82fr);
          gap: clamp(3rem, 7vw, 8rem);
          align-items: baseline;
          padding-top: 20px;
          border-top: 1px solid var(--rule-dark);
        }

        .about-principle-label {
          font-family: var(--font-mono), monospace;
          font-size: 10px;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 0.14em;
          color: var(--flamingo);
          white-space: nowrap;
        }

        .about-principle p {
          margin: 0;
          max-width: 54ch;
          font-family: var(--font-serif), serif;
          font-style: italic;
          font-size: clamp(1.15rem, 1.6vw, 1.45rem);
          line-height: 1.45;
          color: rgba(2, 2, 2, 0.8);
        }

        @media (max-width: 900px) {
          .about-grid {
            grid-template-columns: 1fr;
            gap: clamp(2.25rem, 5vh, 3rem);
            padding-block: clamp(2.75rem, 6vh, 4rem);
          }

          .about-copy-col {
            padding-left: 0;
            border-left: 0;
          }

          .about-principle {
            grid-template-columns: 1fr;
            align-items: start;
            gap: 10px;
          }
        }

        @media (max-width: 600px) {
          .about-section {
            padding: 4rem var(--pad-x);
          }

          .about-heading {
            font-size: clamp(2.75rem, 12vw, 4rem);
          }

          .about-actions {
            flex-direction: column;
            align-items: stretch;
            width: 100%;
          }

          .about-actions .rect-btn {
            width: 100%;
          }

          .about-actions .cta-text {
            min-height: 32px;
            align-self: flex-start;
          }
        }
      `}</style>
    </section>
  )
}
