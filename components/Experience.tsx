'use client'

import { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import items from '@/data/experience.json'
import { SplitReveal } from './SplitReveal'
import { ArrowUpRight } from './ArrowIcon'

gsap.registerPlugin(useGSAP, ScrollTrigger)

export default function Experience() {
  const sectionRef = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      if (reduced) return

      const rows = sectionRef.current?.querySelectorAll('.experience-row')
      if (!rows?.length) return

      gsap.fromTo(
        rows,
        {
          opacity: 0,
          y: 36,
          clipPath: 'polygon(0% 100%, 45% 92%, 100% 100%, 100% 100%, 0% 100%)',
        },
        {
          opacity: 1,
          y: 0,
          clipPath: 'polygon(0% 0%, 45% 0%, 100% 0%, 100% 100%, 0% 100%)',
          duration: 0.85,
          stagger: 0.08,
          ease: 'power4.out',
          clearProps: 'clipPath,transform',
          scrollTrigger: {
            trigger: '.experience-list',
            start: 'top 84%',
            once: true,
          },
        }
      )
    },
    { scope: sectionRef }
  )

  return (
    <section id="experience" ref={sectionRef} className="experience-section">
      <div className="experience-shell">
        <div className="experience-grid">
          <div className="experience-left">
            <div>
              <div className="experience-label-container">
                <span className="experience-label-line" />
                <span className="experience-label-text">03 // Achievements</span>
              </div>
              <SplitReveal
                as="h2"
                lines={['TRACK', 'RECORD.']}
                className="experience-heading"
                stagger={0.07}
              />
              <p className="experience-sub">
                Hackathons, competitive ranks, and shipped engineering milestones.
              </p>
            </div>
            <div className="experience-mark" aria-hidden="true" />
          </div>

          <div className="experience-list">
            {items.map((item, i) => {
              const content = (
                <>
                  <span className="experience-num">{item.num}</span>

                  <div className="experience-main">
                    <h3 className="experience-role">
                      <span>{item.role}</span>
                      {item.href ? <ArrowUpRight size={15} className="experience-arrow" /> : null}
                    </h3>
                    {item.detail ? <p className="experience-detail">{item.detail}</p> : null}
                  </div>

                  <span className="experience-org">{item.org}</span>

                  <span className="experience-period">{item.period}</span>
                </>
              )

              return item.href ? (
                <a
                  key={i}
                  href={item.href}
                  target="_blank"
                  rel="noreferrer"
                  className="experience-row experience-row--link"
                  data-cursor="OPEN"
                >
                  {content}
                </a>
              ) : (
                <div key={i} className="experience-row">
                  {content}
                </div>
              )
            })}
          </div>
        </div>
      </div>

      <style>{`
        .experience-section {
          padding: clamp(5rem, 11vh, 9rem) var(--box-padding);
          background: var(--aths-special);
          color: var(--black);
          width: 100%;
          box-sizing: border-box;
        }

        .experience-shell {
          max-width: 1640px;
          margin: 0 auto;
        }

        .experience-grid {
          display: grid;
          grid-template-columns: minmax(260px, 360px) 1fr;
          gap: clamp(2.5rem, 6vw, 6rem);
          align-items: start;
        }

        .experience-left {
          position: sticky;
          top: 96px;
          height: calc(78vh - 96px);
          display: flex;
          flex-direction: column;
          justify-content: space-between;
        }

        .experience-label-container {
          display: flex;
          align-items: center;
          gap: 12px;
          margin-bottom: 1.5rem;
        }

        .experience-label-line {
          width: 28px;
          height: 2px;
          background: var(--flamingo);
        }

        .experience-label-text {
          font-family: var(--font-mono), monospace;
          font-size: 10.5px;
          text-transform: uppercase;
          letter-spacing: 0.15em;
          color: var(--flamingo);
          font-weight: 700;
        }

        .experience-heading {
          font-family: var(--font-display), sans-serif;
          font-size: clamp(3.25rem, 6vw, 5.75rem);
          font-weight: 700;
          letter-spacing: -0.025em;
          color: var(--black);
          line-height: 0.88;
          margin: 0;
        }

        .experience-sub {
          margin: 1.25rem 0 0;
          font-family: var(--font-sans), sans-serif;
          font-size: 0.98rem;
          line-height: 1.55;
          color: rgba(2, 2, 2, 0.68);
          max-width: 28ch;
        }

        .experience-mark {
          width: 18px;
          height: 18px;
          background: var(--flamingo);
          clip-path: polygon(10% 0%, 100% 15%, 88% 100%, 0% 85%);
        }

        .experience-list {
          display: flex;
          flex-direction: column;
          border-top: 1px solid var(--rule-dark);
        }

        .experience-row {
          position: relative;
          display: grid;
          grid-template-columns: 52px 1fr 180px 130px;
          gap: 24px;
          align-items: baseline;
          padding: clamp(1.75rem, 3.2vw, 2.5rem) clamp(0.75rem, 1.6vw, 1.5rem);
          border-bottom: 1px solid var(--rule-dark);
          transition:
            background-color 260ms var(--easing-monument),
            padding-inline 260ms var(--easing-monument),
            color 220ms ease;
        }

        .experience-row:hover {
          background: var(--black);
          color: var(--aths-special);
          padding-inline: clamp(1.25rem, 2.2vw, 2rem);
        }

        .experience-row--link {
          text-decoration: none;
          color: inherit;
        }

        .experience-main {
          min-width: 0;
        }

        .experience-num {
          font-family: var(--font-mono), monospace;
          font-size: 12px;
          font-weight: 700;
          color: var(--flamingo);
        }

        .experience-role {
          display: flex;
          align-items: center;
          gap: 8px;
          font-family: var(--font-display), sans-serif;
          font-size: clamp(1.85rem, 3.2vw, 3rem);
          font-weight: 700;
          text-transform: uppercase;
          margin: 0;
          line-height: 0.96;
          letter-spacing: -0.015em;
        }

        .experience-arrow {
          flex-shrink: 0;
          color: var(--flamingo);
          transition: transform 240ms var(--easing-monument);
        }

        .experience-row--link:hover .experience-arrow {
          color: var(--tan-hide);
          transform: translate(3px, -3px);
        }

        .experience-detail {
          font-family: var(--font-sans), sans-serif;
          font-size: 0.94rem;
          line-height: 1.55;
          color: rgba(2, 2, 2, 0.72);
          margin: 10px 0 0;
          max-width: 58ch;
          transition: color 220ms ease;
        }

        .experience-row:hover .experience-detail {
          color: rgba(238, 227, 209, 0.82);
        }

        .experience-org {
          font-family: var(--font-mono), monospace;
          font-size: 11px;
          text-transform: uppercase;
          color: rgba(2, 2, 2, 0.68);
          letter-spacing: 0.08em;
          transition: color 220ms ease;
        }

        .experience-period {
          font-family: var(--font-mono), monospace;
          font-size: 11px;
          color: rgba(2, 2, 2, 0.62);
          text-align: right;
          transition: color 220ms ease;
        }

        .experience-row:hover .experience-org,
        .experience-row:hover .experience-period {
          color: var(--tan-hide);
        }

        @media (max-width: 1024px) {
          .experience-grid {
            grid-template-columns: 1fr;
            gap: 2.5rem;
          }

          .experience-left {
            position: static;
            height: auto;
            gap: 1.5rem;
          }

          .experience-mark {
            display: none;
          }

          .experience-row {
            grid-template-columns: 40px 1fr auto;
            padding: 28px 16px;
            gap: 16px;
          }

          .experience-org {
            grid-column: 2;
            margin-top: 2px;
          }

          .experience-period {
            grid-column: 3;
            grid-row: 1 / 3;
            align-self: center;
          }
        }

        @media (max-width: 640px) {
          .experience-section {
            padding: 4rem var(--pad-x);
          }

          .experience-row {
            display: flex;
            flex-direction: column;
            gap: 6px;
            padding: 22px 12px;
          }

          .experience-period {
            text-align: left;
            margin-top: 4px;
          }
        }
      `}</style>
    </section>
  )
}
