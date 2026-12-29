'use client'

import React, { useRef } from 'react'
import Image from 'next/image'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { useLenis } from 'lenis/react'
import meta from '@/data/meta.json'

gsap.registerPlugin(useGSAP)

const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'GitHub', href: '#github' },
  { label: 'CP', href: '#leetcode' },
]

const PILLARS = [
  { num: '#01', label: 'Full-Stack Web' },
  { num: '#02', label: 'Backend & APIs' },
  { num: '#03', label: 'Applied ML Systems' },
  { num: '#04', label: 'System Design' },
]

export default function Hero() {
  const containerRef = useRef<HTMLElement>(null)
  const lenis = useLenis()

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    const id = href.replace('#', '')
    const target = document.getElementById(id)
    if (!target) return
    e.preventDefault()
    if (lenis) {
      lenis.scrollTo(target, { duration: 1.05 })
    } else {
      target.scrollIntoView({ behavior: 'smooth' })
    }
  }

  useGSAP(
    () => {
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      if (reduced) return

      const preloaderActive =
        Boolean(document.querySelector('.monument-preloader')) &&
        !(window as Window & { __akPreloaderDone?: boolean }).__akPreloaderDone

      const tl = gsap.timeline({
        defaults: { ease: 'power4.out' },
        delay: preloaderActive ? 0.12 : 0.08,
        paused: preloaderActive,
      })

      tl.fromTo(
        '.hr-nav',
        { opacity: 0, y: -10 },
        { opacity: 1, y: 0, duration: 0.6 }
      )
        .fromTo(
          '.hr-portrait-stage',
          { opacity: 0, scale: 1.045, y: 24 },
          { opacity: 1, scale: 1, y: 0, duration: 1.15 },
          '-=0.45'
        )
        .fromTo(
          '.hr-kicker',
          { opacity: 0, y: 14 },
          { opacity: 1, y: 0, duration: 0.6 },
          '-=0.85'
        )
        .fromTo(
          '.hr-title-inner',
          { yPercent: 135 },
          { yPercent: 0, duration: 0.95, stagger: 0.09 },
          '-=0.55'
        )
        .fromTo(
          '.hr-right > *',
          { opacity: 0, y: 18 },
          { opacity: 1, y: 0, duration: 0.7, stagger: 0.08 },
          '-=0.65'
        )
        .fromTo(
          '.hr-pillar',
          { opacity: 0, y: 14 },
          { opacity: 1, y: 0, duration: 0.55, stagger: 0.06 },
          '-=0.5'
        )

      if (!preloaderActive) return

      const startReveal = () => {
        tl.play()
      }

      window.addEventListener('ak:preloader-reveal', startReveal, { once: true })

      // Safety fallback in case the preloader unmounts before event delivery
      const fallbackTimer = window.setTimeout(() => {
        if (!document.querySelector('.monument-preloader')) {
          tl.play()
        }
      }, 5000)

      return () => {
        window.removeEventListener('ak:preloader-reveal', startReveal)
        window.clearTimeout(fallbackTimer)
      }
    },
    { scope: containerRef }
  )

  return (
    <section id="hero" className="hr-section" ref={containerRef} aria-label={`${meta.name} introduction`}>
      {/* Fiery editorial gradient backdrop */}
      <div className="hr-bg" aria-hidden="true" />
      <div className="hr-bg-grain" aria-hidden="true" />

      {/* Centered side-profile portrait */}
      <div className="hr-portrait-layer" aria-hidden="true">
        <div className="hr-portrait-halo" />
        <div className="hr-portrait-stage">
          <Image
            src="/hero-portrait.png"
            alt=""
            width={864}
            height={1152}
            priority
            className="hr-portrait-img"
          />
          <div className="hr-portrait-tint" />
        </div>
      </div>

      {/* Bottom atmospheric vignette for effortless pillar legibility */}
      <div className="hr-bottom-shade" aria-hidden="true" />

      {/* Foreground content */}
      <div className="hr-inner">
        {/* Hero-only navbar */}
        <nav className="hr-nav" aria-label="Primary navigation">
          <a
            href="#hero"
            className="hr-nav-brand"
            onClick={(e) => handleNavClick(e, '#hero')}
          >
            {meta.name}
          </a>

          <div className="hr-nav-right">
            <div className="hr-nav-links">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="hr-nav-link"
                  onClick={(e) => handleNavClick(e, link.href)}
                >
                  {link.label}
                </a>
              ))}
            </div>

            <div className="hr-nav-actions">
              <a
                href={meta.resumeUrl}
                target="_blank"
                rel="noreferrer noopener"
                className="hr-nav-resume"
                data-cursor="PDF"
              >
                <span className="hr-nav-resume-text">Resume</span>
                <span className="hr-nav-resume-circle" aria-hidden="true">
                  <svg
                    className="hr-nav-resume-arrow hr-nav-resume-arrow--out"
                    width="13"
                    height="13"
                    viewBox="0 0 16 16"
                    fill="none"
                  >
                    <path
                      d="M4.5 11.5L11.5 4.5M11.5 4.5H5.5M11.5 4.5V10.5"
                      stroke="currentColor"
                      strokeWidth="1.75"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                  <svg
                    className="hr-nav-resume-arrow hr-nav-resume-arrow--in"
                    width="13"
                    height="13"
                    viewBox="0 0 16 16"
                    fill="none"
                  >
                    <path
                      d="M4.5 11.5L11.5 4.5M11.5 4.5H5.5M11.5 4.5V10.5"
                      stroke="currentColor"
                      strokeWidth="1.75"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </span>
              </a>

              <a
                href="#contact"
                className="hr-nav-cta"
                onClick={(e) => handleNavClick(e, '#contact')}
              >
                <span className="hr-nav-cta-text">Get in touch</span>
                <span className="hr-nav-cta-circle" aria-hidden="true">
                  <svg className="hr-nav-cta-arrow hr-nav-cta-arrow--out" width="14" height="14" viewBox="0 0 16 16" fill="none">
                    <path
                      d="M3 8H13M13 8L8.5 3.5M13 8L8.5 12.5"
                      stroke="currentColor"
                      strokeWidth="1.75"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                  <svg className="hr-nav-cta-arrow hr-nav-cta-arrow--in" width="14" height="14" viewBox="0 0 16 16" fill="none">
                    <path
                      d="M3 8H13M13 8L8.5 3.5M13 8L8.5 12.5"
                      stroke="currentColor"
                      strokeWidth="1.75"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </span>
              </a>
            </div>
          </div>
        </nav>

        <div className="hr-grid">
          {/* Left headline block */}
          <div className="hr-left">
            <p className="hr-kicker">Hey, I&apos;m Aditya</p>
            <h1 className="hr-title" aria-label="Full-Stack Developer">
              <span className="hr-title-mask">
                <span className="hr-title-inner">Full-Stack</span>
              </span>
              <span className="hr-title-mask">
                <span className="hr-title-inner">Developer</span>
              </span>
            </h1>
          </div>

          {/* Center spacer column kept open for the portrait silhouette */}
          <div className="hr-spacer" aria-hidden="true" />

          {/* Right editorial statement */}
          <div className="hr-right">
            <p className="hr-statement">
              Great systems should
              <br />
              feel effortless.
            </p>
            <p className="hr-sub">
              {meta.year} student at {meta.college} building full-stack products and applied-ML
              systems that hold up under real load.
            </p>
          </div>
        </div>

        {/* Bottom 4-column numbered capabilities strip */}
        <div className="hr-pillars" aria-label="Core focus areas">
          {PILLARS.map((pillar) => (
            <div key={pillar.num} className="hr-pillar">
              <span className="hr-pillar-num">{pillar.num}</span>
              <span className="hr-pillar-label">{pillar.label}</span>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        .hr-section {
          position: relative;
          width: 100%;
          height: 100vh;
          height: 100svh;
          display: flex;
          overflow: hidden;
          background: #140403;
          color: #fff8f2;
          box-sizing: border-box;
        }

        /* ── Fiery orange-to-crimson-to-espresso atmospheric gradient ── */
        .hr-bg {
          position: absolute;
          inset: 0;
          z-index: 0;
          pointer-events: none;
          background:
            radial-gradient(ellipse 68% 72% at 22% 24%, #ff6a1f 0%, #f04810 30%, rgba(186, 36, 12, 0.55) 62%, transparent 86%),
            radial-gradient(ellipse 52% 60% at 8% 82%, rgba(214, 118, 28, 0.72) 0%, rgba(146, 52, 16, 0.42) 45%, transparent 78%),
            radial-gradient(ellipse 58% 82% at 92% 48%, #210505 0%, #160303 48%, #0d0202 100%),
            linear-gradient(108deg, #d84312 0%, #8f1d0d 52%, #240505 88%, #0f0202 100%);
        }

        .hr-bg-grain {
          position: absolute;
          inset: 0;
          z-index: 1;
          pointer-events: none;
          opacity: 0.08;
          mix-blend-mode: overlay;
          background-image: var(--grain-url);
          background-size: 180px 180px;
        }

        /* ── Centered portrait silhouette layer (nudged slightly right) ── */
        .hr-portrait-layer {
          position: absolute;
          inset: 0;
          z-index: 2;
          display: flex;
          align-items: flex-end;
          justify-content: center;
          padding-left: clamp(64px, 9vw, 150px);
          box-sizing: border-box;
          pointer-events: none;
        }

        .hr-portrait-halo {
          position: absolute;
          bottom: 8%;
          left: calc(50% + clamp(32px, 4.5vw, 75px));
          transform: translateX(-50%);
          width: clamp(320px, 44vw, 680px);
          height: clamp(320px, 64vh, 720px);
          background: radial-gradient(
            circle at 42% 38%,
            rgba(255, 112, 36, 0.42) 0%,
            rgba(206, 31, 26, 0.24) 40%,
            transparent 72%
          );
          filter: blur(36px);
          pointer-events: none;
        }

        .hr-portrait-stage {
          position: relative;
          height: 93%;
          display: flex;
          align-items: flex-end;
          justify-content: center;
          transform-origin: bottom center;
        }

        .hr-portrait-img {
          height: 100%;
          width: auto;
          max-width: none;
          object-fit: contain;
          object-position: bottom center;
          display: block;
          user-select: none;
          filter:
            contrast(1.18)
            brightness(0.84)
            saturate(0.95)
            drop-shadow(-14px -2px 26px rgba(255, 92, 24, 0.26));
        }

        /* Masked warm-to-dark lighting wash hugging only the portrait pixels */
        .hr-portrait-tint {
          position: absolute;
          inset: 0;
          background: linear-gradient(
            106deg,
            rgba(255, 108, 36, 0.56) 0%,
            rgba(218, 48, 22, 0.34) 26%,
            rgba(54, 10, 8, 0.48) 58%,
            rgba(12, 2, 2, 0.78) 100%
          );
          mix-blend-mode: multiply;
          -webkit-mask-image: url('/hero-portrait.png');
          -webkit-mask-size: contain;
          -webkit-mask-repeat: no-repeat;
          -webkit-mask-position: bottom center;
          mask-image: url('/hero-portrait.png');
          mask-size: contain;
          mask-repeat: no-repeat;
          mask-position: bottom center;
          pointer-events: none;
        }

        .hr-bottom-shade {
          position: absolute;
          left: 0;
          right: 0;
          bottom: 0;
          height: 28%;
          z-index: 3;
          pointer-events: none;
          background: linear-gradient(
            to top,
            rgba(14, 3, 2, 0.74) 0%,
            rgba(14, 3, 2, 0.28) 55%,
            transparent 100%
          );
        }

        /* ── Foreground layout ── */
        .hr-inner {
          position: relative;
          z-index: 4;
          width: 100%;
          max-width: 1640px;
          margin: 0 auto;
          padding: clamp(1.25rem, 2.8vh, 2rem) clamp(1.5rem, 4.4vw, 4.5rem) clamp(1.75rem, 4.2vh, 3.25rem);
          display: flex;
          flex: 1;
          flex-direction: column;
          justify-content: space-between;
          min-width: 0;
          min-height: 0;
          box-sizing: border-box;
        }

        /* ── Hero-only navbar ── */
        .hr-nav {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 1.5rem;
          flex-shrink: 0;
        }

        .hr-nav-brand {
          font-family: var(--font-sans), system-ui, sans-serif;
          font-size: clamp(1.05rem, 1.35vw, 1.3rem);
          font-weight: 700;
          letter-spacing: -0.025em;
          color: #fffaf5;
          text-decoration: none;
          white-space: nowrap;
        }

        .hr-nav-right {
          display: flex;
          align-items: center;
          gap: clamp(1rem, 2.2vw, 2.25rem);
        }

        .hr-nav-links {
          display: flex;
          align-items: center;
          gap: clamp(0.95rem, 1.8vw, 1.85rem);
        }

        .hr-nav-link {
          font-family: var(--font-sans), system-ui, sans-serif;
          font-size: 0.875rem;
          font-weight: 500;
          letter-spacing: -0.01em;
          color: rgba(255, 248, 242, 0.86);
          text-decoration: none;
          white-space: nowrap;
          transition: color 200ms ease;
        }
        .hr-nav-link:hover {
          color: #ffffff;
        }

        .hr-nav-actions {
          display: flex;
          align-items: center;
          gap: 10px;
        }

        .hr-nav-resume {
          position: relative;
          overflow: hidden;
          display: inline-flex;
          align-items: center;
          gap: 10px;
          padding: 4px 4px 4px 18px;
          background: #140604;
          border: 1px solid rgba(255, 248, 242, 0.22);
          color: #fffaf5;
          border-radius: 999px;
          font-family: var(--font-sans), system-ui, sans-serif;
          font-size: 0.82rem;
          font-weight: 600;
          letter-spacing: -0.01em;
          text-decoration: none;
          white-space: nowrap;
          isolation: isolate;
          transition:
            transform 240ms cubic-bezier(0.22, 1, 0.36, 1),
            border-color 320ms cubic-bezier(0.22, 1, 0.36, 1),
            color 320ms cubic-bezier(0.22, 1, 0.36, 1);
        }

        .hr-nav-resume::before {
          content: '';
          position: absolute;
          top: 50%;
          right: 4px;
          width: 30px;
          height: 30px;
          border-radius: 999px;
          background: #f55a14;
          transform: translateY(-50%) scale(1);
          transition:
            width 420ms cubic-bezier(0.22, 1, 0.36, 1),
            height 420ms cubic-bezier(0.22, 1, 0.36, 1),
            right 420ms cubic-bezier(0.22, 1, 0.36, 1);
          z-index: 0;
        }

        .hr-nav-resume:hover {
          color: #fffaf5;
          border-color: #f55a14;
          transform: translateY(-1px);
        }
        .hr-nav-resume:active {
          transform: translateY(0) scale(0.96);
        }
        .hr-nav-resume:hover::before {
          right: 0;
          width: 100%;
          height: 100%;
        }

        .hr-nav-resume-text {
          position: relative;
          z-index: 1;
        }

        .hr-nav-resume-circle {
          position: relative;
          z-index: 1;
          width: 30px;
          height: 30px;
          border-radius: 999px;
          overflow: hidden;
          color: #ffffff;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }

        .hr-nav-resume-arrow {
          position: absolute;
          transition: transform 380ms cubic-bezier(0.22, 1, 0.36, 1), opacity 260ms ease;
        }
        .hr-nav-resume-arrow--out {
          transform: translate(0, 0);
          opacity: 1;
        }
        .hr-nav-resume-arrow--in {
          transform: translate(-140%, 140%);
          opacity: 0;
        }
        .hr-nav-resume:hover .hr-nav-resume-arrow--out {
          transform: translate(140%, -140%);
          opacity: 0;
        }
        .hr-nav-resume:hover .hr-nav-resume-arrow--in {
          transform: translate(0, 0);
          opacity: 1;
        }

        .hr-nav-cta {
          position: relative;
          overflow: hidden;
          display: inline-flex;
          align-items: center;
          gap: 12px;
          padding: 4px 4px 4px 18px;
          background: #fffaf5;
          color: #120604;
          border-radius: 999px;
          font-family: var(--font-sans), system-ui, sans-serif;
          font-size: 0.82rem;
          font-weight: 600;
          letter-spacing: -0.01em;
          text-decoration: none;
          white-space: nowrap;
          isolation: isolate;
          transition: transform 240ms cubic-bezier(0.22, 1, 0.36, 1), color 320ms cubic-bezier(0.22, 1, 0.36, 1);
        }

        /* Liquid orange pill flood expanding out from the arrow circle */
        .hr-nav-cta::before {
          content: '';
          position: absolute;
          top: 50%;
          right: 4px;
          width: 32px;
          height: 32px;
          border-radius: 999px;
          background: #f55a14;
          transform: translateY(-50%) scale(1);
          transition:
            width 420ms cubic-bezier(0.22, 1, 0.36, 1),
            height 420ms cubic-bezier(0.22, 1, 0.36, 1),
            right 420ms cubic-bezier(0.22, 1, 0.36, 1);
          z-index: 0;
        }

        .hr-nav-cta:hover {
          color: #fffaf5;
          transform: translateY(-1px);
        }
        .hr-nav-cta:active {
          transform: translateY(0) scale(0.96);
        }
        .hr-nav-cta:hover::before {
          right: 0;
          width: 100%;
          height: 100%;
        }

        .hr-nav-cta-text {
          position: relative;
          z-index: 1;
        }

        .hr-nav-cta-circle {
          position: relative;
          z-index: 1;
          width: 32px;
          height: 32px;
          border-radius: 999px;
          overflow: hidden;
          color: #ffffff;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }

        /* Dual-arrow relay: outgoing shoots right, incoming snaps in from left */
        .hr-nav-cta-arrow {
          position: absolute;
          transition: transform 380ms cubic-bezier(0.22, 1, 0.36, 1), opacity 260ms ease;
        }
        .hr-nav-cta-arrow--out {
          transform: translateX(0);
          opacity: 1;
        }
        .hr-nav-cta-arrow--in {
          transform: translateX(-160%);
          opacity: 0;
        }
        .hr-nav-cta:hover .hr-nav-cta-arrow--out {
          transform: translateX(160%);
          opacity: 0;
        }
        .hr-nav-cta:hover .hr-nav-cta-arrow--in {
          transform: translateX(0);
          opacity: 1;
        }

        .hr-grid {
          flex: 1;
          display: grid;
          grid-template-columns: minmax(0, 1.15fr) minmax(180px, 0.65fr) minmax(0, 0.85fr);
          align-items: center;
          gap: clamp(1.25rem, 2.5vw, 3rem);
          min-height: 0;
          padding-top: clamp(0.75rem, 2.5vh, 2rem);
        }

        /* Left block */
        .hr-left {
          display: flex;
          flex-direction: column;
          gap: clamp(0.65rem, 1.6vh, 1.1rem);
          min-width: 0;
        }

        .hr-kicker {
          margin: 0;
          font-family: var(--font-sans), system-ui, sans-serif;
          font-size: clamp(1.1rem, 1.7vw, 1.55rem);
          font-weight: 500;
          letter-spacing: -0.02em;
          color: rgba(255, 248, 242, 0.94);
          line-height: 1.2;
        }

        .hr-title {
          margin: 0;
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          font-family: var(--font-sans), system-ui, sans-serif;
          font-size: clamp(3.4rem, 7.6vw, 7.2rem);
          font-weight: 700;
          line-height: 0.96;
          letter-spacing: -0.045em;
          color: #fffaf5;
        }

        .hr-title-mask {
          display: block;
          overflow: clip;
          padding-bottom: 0.16em;
          margin-bottom: -0.16em;
        }

        .hr-title-inner {
          display: block;
        }

        .hr-spacer {
          min-width: 0;
        }

        /* Right block */
        .hr-right {
          display: flex;
          flex-direction: column;
          gap: clamp(0.8rem, 1.6vh, 1.15rem);
          max-width: 380px;
          justify-self: end;
          padding-top: clamp(0.5rem, 4vh, 3.2rem);
        }

        .hr-statement {
          margin: 0;
          font-family: var(--font-sans), system-ui, sans-serif;
          font-size: clamp(1.35rem, 2.25vw, 2.15rem);
          font-weight: 700;
          line-height: 1.14;
          letter-spacing: -0.03em;
          color: #fffaf5;
        }

        .hr-sub {
          margin: 0;
          font-family: var(--font-sans), system-ui, sans-serif;
          font-size: clamp(0.84rem, 1.02vw, 0.96rem);
          font-weight: 400;
          line-height: 1.62;
          letter-spacing: -0.01em;
          color: rgba(255, 236, 222, 0.7);
          max-width: 36ch;
        }

        /* Bottom 4-column pillars row */
        .hr-pillars {
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          gap: clamp(1rem, 3vw, 3.5rem);
          padding-top: clamp(1rem, 2.2vh, 1.75rem);
          flex-shrink: 0;
        }

        .hr-pillar {
          display: flex;
          flex-direction: column;
          gap: 6px;
          min-width: 0;
        }

        .hr-pillar-num {
          font-family: var(--font-mono), monospace;
          font-size: 11px;
          font-weight: 700;
          letter-spacing: 0.04em;
          color: #ff6e30;
        }

        .hr-pillar-label {
          font-family: var(--font-sans), system-ui, sans-serif;
          font-size: clamp(0.85rem, 1.05vw, 0.98rem);
          font-weight: 500;
          letter-spacing: -0.01em;
          color: rgba(255, 248, 242, 0.9);
          white-space: nowrap;
        }

        /* ── Tablet ── */
        @media (max-width: 1024px) {
          .hr-grid {
            grid-template-columns: 1fr;
            align-content: start;
            padding-top: clamp(2.5rem, 6vh, 4.5rem);
            gap: clamp(1.25rem, 2.8vh, 2rem);
          }

          .hr-spacer {
            display: none;
          }

          .hr-right {
            justify-self: start;
            padding-top: 0;
            max-width: 440px;
          }

          .hr-portrait-layer {
            padding-left: 0;
          }

          .hr-portrait-halo {
            left: 50%;
          }

          .hr-portrait-stage {
            height: 76%;
          }

          .hr-portrait-img {
            opacity: 0.86;
          }

          .hr-pillars {
            grid-template-columns: repeat(2, minmax(0, 1fr));
            gap: 1.1rem 2rem;
          }
        }

        @media (max-width: 900px) {
          .hr-nav-links {
            display: none;
          }
        }

        /* ── Mobile ── */
        @media (max-width: 640px) {
          .hr-section {
            height: 100vh;
            height: 100svh;
          }

          .hr-inner {
            padding: 1.15rem var(--pad-x) 1.5rem;
          }

          .hr-nav-links {
            display: none;
          }

          .hr-nav-actions {
            gap: 8px;
          }

          .hr-nav-resume {
            padding: 3px 3px 3px 14px;
            font-size: 0.78rem;
            gap: 8px;
          }

          .hr-nav-resume-circle {
            width: 26px;
            height: 26px;
          }

          .hr-nav-resume::before {
            width: 26px;
            height: 26px;
            right: 3px;
          }

          .hr-nav-cta {
            padding: 3px 3px 3px 14px;
            font-size: 0.78rem;
            gap: 8px;
          }

          .hr-nav-cta-circle {
            width: 28px;
            height: 28px;
          }

          .hr-nav-cta::before {
            width: 28px;
            height: 28px;
            right: 3px;
          }

          .hr-grid {
            padding-top: 1.25rem;
            gap: 1rem;
          }

          .hr-kicker {
            font-size: 1rem;
          }

          .hr-title {
            font-size: clamp(2.75rem, 13.5vw, 4.25rem);
          }

          .hr-statement {
            font-size: 1.25rem;
          }

          .hr-sub {
            font-size: 0.84rem;
            max-width: 32ch;
          }

          .hr-portrait-stage {
            height: 60%;
          }

          .hr-portrait-layer {
            justify-content: flex-end;
            padding-right: 0;
          }

          .hr-portrait-tint {
            opacity: 0.82;
          }

          .hr-pillars {
            grid-template-columns: repeat(2, minmax(0, 1fr));
            gap: 0.9rem 1.25rem;
            padding-top: 1rem;
          }

          .hr-pillar-label {
            font-size: 0.82rem;
            white-space: normal;
          }
        }

        /* ── Reduced motion ── */
        @media (prefers-reduced-motion: reduce) {
          .hr-nav,
          .hr-portrait-stage,
          .hr-kicker,
          .hr-title-inner,
          .hr-right > *,
          .hr-pillar {
            opacity: 1 !important;
            transform: none !important;
          }
          .hr-nav-link,
          .hr-nav-resume,
          .hr-nav-resume::before,
          .hr-nav-resume-arrow,
          .hr-nav-resume-circle,
          .hr-nav-cta,
          .hr-nav-cta::before,
          .hr-nav-cta-arrow,
          .hr-nav-cta-circle {
            transition: none !important;
          }
        }
      `}</style>
    </section>
  )
}
