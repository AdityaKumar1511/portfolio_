'use client'

import React, { useRef } from 'react'
import Image from 'next/image'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import meta from '@/data/meta.json'
import githubDefaults from '@/data/githubDefaults.json'
import { ArrowUpRight } from './ArrowIcon'
import { useSolvedCounts } from '@/lib/cpStats'
import CursorDots from './CursorDots'

gsap.registerPlugin(useGSAP, ScrollTrigger)

type HeroProps = {
  githubContributions?: number | null
}

export default function Hero({ githubContributions }: HeroProps) {
  const containerRef = useRef<HTMLElement>(null)
  const frameRef = useRef<HTMLDivElement>(null)
  const portraitRef = useRef<HTMLDivElement>(null)
  const solvedCounts = useSolvedCounts()
  const githubTotal = githubContributions ?? githubDefaults.stats.contributions

  useGSAP(
    () => {
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      if (reduced) return

      const tl = gsap.timeline({ defaults: { ease: 'power4.out' }, delay: 0.12 })

      tl.fromTo(
        '.hero-rail',
        { opacity: 0, y: 12 },
        { opacity: 1, y: 0, duration: 0.55 }
      )
        .fromTo(
          '.hero-name-inner',
          { yPercent: 115 },
          { yPercent: 0, duration: 1.0, stagger: 0.09 },
          '-=0.3'
        )
        .fromTo(
          '.hero-copy-reveal',
          { opacity: 0, y: 18 },
          { opacity: 1, y: 0, duration: 0.65, stagger: 0.07 },
          '-=0.65'
        )
        .fromTo(
          '.hero-portrait-reveal',
          {
            opacity: 0,
            scale: 1.08,
            clipPath: 'polygon(0% 100%, 35% 92%, 70% 100%, 100% 90%, 100% 100%, 0% 100%)',
          },
          {
            opacity: 1,
            scale: 1,
            clipPath: 'polygon(0% 0%, 35% 0%, 70% 0%, 100% 0%, 100% 100%, 0% 100%)',
            duration: 1.05,
            clearProps: 'clipPath',
          },
          '-=0.75'
        )
        .fromTo(
          '.hero-foot > *',
          { opacity: 0, y: 14 },
          { opacity: 1, y: 0, duration: 0.5, stagger: 0.05 },
          '-=0.55'
        )

      if (frameRef.current && containerRef.current) {
        gsap.to(frameRef.current, {
          yPercent: 8,
          scale: 0.96,
          opacity: 0.45,
          ease: 'none',
          scrollTrigger: {
            trigger: containerRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        })
      }

      if (portraitRef.current && containerRef.current) {
        gsap.to(portraitRef.current, {
          yPercent: -6,
          ease: 'none',
          scrollTrigger: {
            trigger: containerRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        })
      }
    },
    { scope: containerRef }
  )

  return (
    <section id="hero" className="hero-section" ref={containerRef}>
      <CursorDots color="rgba(248, 94, 52, 0.9)" radius={170} gap={24} />
      <div className="hero-glow" aria-hidden="true" />

      <div className="hero-frame" ref={frameRef}>
        <div className="hero-rail">
          <div className="hero-rail-left">
            <span className="hero-rail-dot" aria-hidden="true" />
            <span>{meta.name} / Portfolio</span>
          </div>
          {meta.openToWork ? (
            <span className="hero-rail-status">
              <span className="hero-status-mark" aria-hidden="true" />
              <span>{meta.statusText.toUpperCase()}</span>
            </span>
          ) : (
            <span className="hero-rail-status">{meta.role}</span>
          )}
        </div>

        <div className="hero-main">
          <div className="hero-title-col">
            <div className="hero-role-row hero-copy-reveal">
              <span className="hero-role-tag">00 // FULL-STACK &amp; APPLIED ML</span>
            </div>

            <h1 className="hero-name" aria-label={meta.name}>
              <span className="hero-name-mask">
                <span className="hero-name-inner">ADITYA</span>
              </span>
              <span className="hero-name-mask hero-name-mask--offset">
                <span className="hero-name-inner hero-name-accent">KUMAR</span>
              </span>
            </h1>

            <div className="hero-actions hero-copy-reveal">
              <a href="#projects" className="rect-btn" data-cursor="EXPLORE">
                <span>VIEW PROJECTS</span>
                <ArrowUpRight size={12} />
              </a>
              <a
                href={meta.resumeUrl}
                target="_blank"
                rel="noreferrer"
                className="cta-text underline-sweep"
                data-cursor="PDF"
              >
                <span>RESUME</span>
                <ArrowUpRight size={12} />
              </a>
              <a href="#contact" className="cta-text underline-sweep">
                <span>CONTACT</span>
                <ArrowUpRight size={12} />
              </a>
            </div>
          </div>

          {/* ── BACKGROUND-REMOVED PORTRAIT STAGE (Replacing System Brief) ── */}
          <div className="hero-portrait-col" ref={portraitRef}>
            <div className="hero-portrait-halo" aria-hidden="true" />

            <div className="hero-portrait-reveal">
              <Image
                src="/hero-portrait.png"
                alt={`${meta.name} portrait`}
                width={864}
                height={1152}
                priority
                className="hero-portrait-img"
              />
            </div>

            <div className="hero-portrait-fade" aria-hidden="true" />
          </div>
        </div>

        <div className="hero-foot">
          <a
            href={`https://leetcode.com/u/${meta.leetcodeUsername}/`}
            target="_blank"
            rel="noreferrer"
            className="hero-stat-link"
            data-cursor="OPEN"
          >
            <span className="hero-stat-label">LeetCode</span>
            <span className="hero-stat-value">
              {solvedCounts.leetcode.toLocaleString('en-US')}+ solved
              <ArrowUpRight size={11} />
            </span>
          </a>
          <a
            href={`https://codeforces.com/profile/${meta.codeforcesUsername}`}
            target="_blank"
            rel="noreferrer"
            className="hero-stat-link"
            data-cursor="OPEN"
          >
            <span className="hero-stat-label">Codeforces</span>
            <span className="hero-stat-value">
              {solvedCounts.codeforcesRating.toLocaleString('en-US')} rating
              <ArrowUpRight size={11} />
            </span>
          </a>
          <a
            href={meta.github}
            target="_blank"
            rel="noreferrer"
            className="hero-stat-link"
            data-cursor="OPEN"
          >
            <span className="hero-stat-label">GitHub</span>
            <span className="hero-stat-value">
              {githubTotal.toLocaleString('en-US')} contributions
              <ArrowUpRight size={11} />
            </span>
          </a>
        </div>
      </div>

      <style>{`
        .hero-section {
          position: relative;
          height: 100vh;
          height: 100svh;
          max-height: 100vh;
          max-height: 100svh;
          display: flex;
          padding: clamp(1rem, 2.5vh, 1.75rem) var(--box-padding);
          box-sizing: border-box;
          background: #050507;
          color: var(--aths-special);
          overflow: hidden;
        }

        .hero-glow {
          position: absolute;
          inset: -15% -5% auto auto;
          width: clamp(340px, 52vw, 780px);
          height: clamp(340px, 52vw, 780px);
          background: radial-gradient(circle, rgba(248, 94, 52, 0.16) 0%, rgba(59, 117, 139, 0.09) 48%, transparent 72%);
          pointer-events: none;
          z-index: 1;
        }

        .hero-frame {
          position: relative;
          z-index: 2;
          width: 100%;
          max-width: 1640px;
          margin: 0 auto;
          display: flex;
          flex: 1;
          flex-direction: column;
          justify-content: space-between;
          min-width: 0;
          min-height: 0;
          will-change: transform, opacity;
        }

        .hero-rail {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 1.5rem;
          padding-top: 0.45rem;
          padding-bottom: 12px;
          padding-right: 132px;
          border-bottom: 1px solid rgba(238, 227, 209, 0.16);
          font-family: var(--font-mono), monospace;
          font-size: 10px;
          font-weight: 600;
          text-transform: uppercase;
          letter-spacing: 0.14em;
          color: rgba(238, 227, 209, 0.68);
          flex-shrink: 0;
        }

        .hero-rail-left {
          display: inline-flex;
          align-items: center;
          gap: 9px;
        }

        .hero-rail-dot {
          width: 6px;
          height: 6px;
          background: var(--flamingo);
          flex-shrink: 0;
        }

        .hero-rail-status {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          color: var(--aths-special);
          font-weight: 700;
          letter-spacing: 0.12em;
        }

        .hero-main {
          flex: 1;
          display: grid;
          grid-template-columns: minmax(0, 1.15fr) minmax(260px, 0.85fr);
          align-items: end;
          gap: clamp(1.5rem, 4vw, 4.5rem);
          padding-top: clamp(0.75rem, 2vh, 1.5rem);
          padding-bottom: 0;
          min-height: 0;
        }

        .hero-title-col {
          display: flex;
          flex-direction: column;
          gap: clamp(0.65rem, 1.4vh, 1.15rem);
          min-width: 0;
          z-index: 3;
          align-self: center;
          padding-bottom: clamp(0.75rem, 2vh, 1.5rem);
        }

        .hero-role-row {
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          gap: 10px 16px;
        }

        .hero-role-tag {
          font-family: var(--font-mono), monospace;
          font-size: 10px;
          font-weight: 700;
          letter-spacing: 0.16em;
          color: var(--tan-hide);
        }

        .hero-kicker {
          display: inline-flex;
          align-items: center;
          gap: 7px;
          padding: 4px 10px;
          background: rgba(248, 94, 52, 0.12);
          border: 1px solid rgba(248, 94, 52, 0.35);
          font-family: var(--font-mono), monospace;
          font-size: 9.5px;
          font-weight: 700;
          letter-spacing: 0.12em;
          color: var(--aths-special);
          clip-path: polygon(0% 6%, 98% 0%, 100% 94%, 2% 100%);
        }

        .hero-status-mark {
          width: 6px;
          height: 6px;
          background: var(--flamingo);
          flex-shrink: 0;
          animation: pulse-dot 2s ease-in-out infinite;
        }

        .hero-name {
          margin: 0;
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          font-family: var(--font-display), sans-serif;
          font-size: clamp(4rem, min(13.5vw, 20vh), 12.75rem);
          font-weight: 700;
          line-height: 0.84;
          letter-spacing: -0.03em;
          text-transform: uppercase;
          color: var(--aths-special);
        }

        .hero-name-mask {
          display: block;
          overflow: clip;
          padding-bottom: 0.04em;
          margin-bottom: -0.04em;
        }

        .hero-name-mask--offset {
          padding-left: clamp(1.25rem, 5.5vw, 6.5rem);
        }

        .hero-name-inner {
          display: block;
          will-change: transform;
        }

        .hero-name-accent {
          color: var(--flamingo);
        }

        .hero-actions {
          display: flex;
          align-items: center;
          flex-wrap: wrap;
          gap: 8px 18px;
          padding-top: clamp(0.5rem, 1.5vh, 1rem);
        }

        /* ── PORTRAIT CUTOUT STAGE ── */
        .hero-portrait-col {
          position: relative;
          align-self: stretch;
          height: 100%;
          min-height: 0;
          display: flex;
          align-items: flex-end;
          justify-content: center;
          overflow: visible;
        }

        .hero-portrait-halo {
          position: absolute;
          inset: 14% 12% 8% 12%;
          background: radial-gradient(
            circle at 52% 42%,
            rgba(248, 94, 52, 0.28) 0%,
            rgba(248, 163, 81, 0.12) 38%,
            transparent 72%
          );
          filter: blur(22px);
          pointer-events: none;
          z-index: 0;
        }

        .hero-portrait-reveal {
          position: relative;
          z-index: 2;
          height: 100%;
          width: auto;
          display: flex;
          align-items: flex-end;
          justify-content: center;
          will-change: transform, opacity, clip-path;
        }

        .hero-portrait-img {
          height: min(74vh, 700px);
          width: auto;
          max-width: 100%;
          object-fit: contain;
          object-position: bottom center;
          filter: contrast(1.04) saturate(1.02) drop-shadow(0 20px 38px rgba(0, 0, 0, 0.65));
          user-select: none;
          pointer-events: none;
          display: block;
        }

        .hero-portrait-fade {
          position: absolute;
          left: 0;
          right: 0;
          bottom: 0;
          height: 14%;
          background: linear-gradient(to top, rgba(5, 5, 7, 0.55) 0%, rgba(5, 5, 7, 0.2) 45%, transparent 100%);
          pointer-events: none;
          z-index: 3;
        }

        .hero-foot {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          align-items: end;
          gap: clamp(1rem, 3vw, 3rem);
          padding-top: 14px;
          border-top: 1px solid rgba(238, 227, 209, 0.16);
          flex-shrink: 0;
        }

        .hero-stat-link {
          display: flex;
          flex-direction: column;
          gap: 4px;
          min-width: 0;
          color: inherit;
          text-decoration: none;
        }

        .hero-stat-label {
          font-family: var(--font-mono), monospace;
          font-size: 9px;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 0.16em;
          color: rgba(238, 227, 209, 0.54);
          transition: color 200ms ease;
        }

        .hero-stat-value {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          font-family: var(--font-sans), sans-serif;
          font-size: 13.5px;
          font-weight: 500;
          line-height: 1.3;
          color: var(--aths-special);
          transition: color 200ms ease;
        }

        .hero-stat-link:hover .hero-stat-label,
        .hero-stat-link:hover .hero-stat-value {
          color: var(--flamingo);
        }

        .hero-stat-value svg {
          transition: transform 220ms ease, color 200ms ease;
        }

        .hero-stat-link:hover .hero-stat-value svg {
          transform: translate(3px, -3px);
        }

        @media (max-width: 980px) {
          .hero-rail {
            padding-right: 120px;
          }

          .hero-main {
            grid-template-columns: 1fr;
            grid-template-rows: auto minmax(0, 1fr);
            gap: clamp(0.75rem, 2vh, 1.25rem);
            padding-block: 0.5rem;
          }

          .hero-name {
            font-size: clamp(3.3rem, min(13vw, 11vh), 6.75rem);
          }

          .hero-name-mask--offset {
            padding-left: clamp(1rem, 5vw, 3rem);
          }

          .hero-portrait-col {
            max-height: min(38vh, 340px);
          }
        }

        @media (max-width: 760px) {
          .hero-section {
            padding: 1rem var(--pad-x);
          }

          .hero-rail {
            font-size: 9px;
            padding-right: 110px;
            padding-bottom: 10px;
          }

          .hero-rail > span:last-child {
            display: none;
          }

          .hero-foot {
            grid-template-columns: repeat(3, minmax(0, 1fr));
            gap: 0.75rem;
            padding-top: 10px;
          }

          .hero-stat-value {
            font-size: 11.5px;
          }
        }

        @media (max-width: 480px) {
          .hero-name {
            font-size: clamp(2.9rem, min(16vw, 10vh), 4.5rem);
          }

          .hero-actions .rect-btn {
            height: 38px;
            padding: 0 16px;
            font-size: 9.5px;
          }

          .hero-actions .cta-text {
            min-height: 34px;
            font-size: 9.5px;
          }

          .hero-portrait-col {
            max-height: min(34vh, 260px);
          }

          .hero-foot {
            grid-template-columns: 1fr;
            gap: 0;
          }

          .hero-stat-link {
            flex-direction: row;
            align-items: center;
            justify-content: space-between;
            padding-block: 6px;
          }

          .hero-stat-link + .hero-stat-link {
            border-top: 1px solid rgba(238, 227, 209, 0.12);
          }
        }
      `}</style>
    </section>
  )
}
