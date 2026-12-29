'use client'

import { useEffect, useRef, useState } from 'react'
import meta from '@/data/meta.json'
import contactData from '@/data/contact.json'
import socialsData from '@/data/socials.json'
import { SplitReveal, ClipReveal } from './SplitReveal'
import { ArrowUpRight } from './ArrowIcon'
import VectorGrid from './VectorGrid'

export default function Contact() {
  const { email } = meta
  const [copied, setCopied] = useState(false)
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current)
    }
  }, [])

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(email)
    } catch {
      const ta = document.createElement('textarea')
      ta.value = email
      ta.style.position = 'fixed'
      ta.style.opacity = '0'
      document.body.appendChild(ta)
      ta.select()
      document.execCommand('copy')
      document.body.removeChild(ta)
    }
    setCopied(true)
    if (timerRef.current) clearTimeout(timerRef.current)
    timerRef.current = setTimeout(() => setCopied(false), 2200)
  }

  return (
    <section id="contact" className="contact-section" aria-label="Contact information">
      <VectorGrid color="rgba(2, 2, 2, 0.08)" breaks={3} xGap={28} interactive />

      <div className="contact-shell">
        <div className="contact-top">
          <span className="contact-label-text">06 // {contactData.label}</span>
          <span className="contact-location">{meta.location}</span>
        </div>

        <div className="contact-main">
          <div className="contact-left">
            <SplitReveal
              as="h2"
              lines={[contactData.heading1, contactData.heading2]}
              className="contact-heading"
              stagger={0.08}
            />
            <p className="contact-serif-sub">
              Available for internships, research collaborations, and ambitious{' '}
              <em>product builds</em>.
            </p>
          </div>

          <ClipReveal delay={0.1} className="contact-card">
            <div className="contact-card-head">
              <span className="contact-card-tag">DIRECT CHANNEL</span>
              <span className="contact-card-dot" aria-hidden="true" />
            </div>

            <p className="contact-card-note">
              Looking for full-stack engineering or applied-ML work where reliability,
              latency, and interface craft matter.
            </p>

            <button
              type="button"
              onClick={handleCopy}
              className={`rect-btn contact-email-btn ${copied ? 'is-copied' : ''}`}
              data-cursor="COPY"
              aria-live="polite"
            >
              <span>{copied ? 'COPIED TO CLIPBOARD' : email}</span>
              {copied ? (
                <svg width="13" height="13" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                  <path
                    d="M3 8.5L6.5 12L13 4"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="square"
                  />
                </svg>
              ) : (
                <svg width="13" height="13" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                  <rect x="5" y="5" width="8" height="8" stroke="currentColor" strokeWidth="1.5" />
                  <path d="M11 5V3H3V11H5" stroke="currentColor" strokeWidth="1.5" />
                </svg>
              )}
            </button>

            <div className="contact-card-foot">
              <p className="contact-response-time">{contactData.responseTime}</p>
              <a
                href={`mailto:${email}`}
                className="contact-open-mail underline-sweep"
                data-cursor="MAIL"
              >
                <span>OPEN MAIL</span>
                <ArrowUpRight size={11} />
              </a>
            </div>
          </ClipReveal>
        </div>

        <footer className="contact-footer">
          <div className="contact-footer-left">
            <span className="contact-footer-copy">
              © {new Date().getFullYear()} {meta.name}
            </span>
            <span className="contact-footer-edu">
              {meta.college} · {meta.year}
            </span>
          </div>

          <nav className="contact-socials" aria-label="Social links">
            {socialsData.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noreferrer"
                className="contact-social-cell underline-sweep"
                aria-label={s.label}
                data-cursor="OPEN"
              >
                <svg viewBox="0 0 24 24" fill="currentColor" className="contact-social-svg" aria-hidden="true">
                  <path d={s.svgPath} />
                </svg>
                <span>{s.label}</span>
              </a>
            ))}
          </nav>
        </footer>
      </div>

      <style>{`
        .contact-section {
          position: relative;
          height: 100vh;
          height: 100svh;
          max-height: 100vh;
          max-height: 100svh;
          display: flex;
          padding: clamp(1.25rem, 3.5vh, 2.5rem) var(--box-padding);
          background: var(--aths-special);
          color: var(--black);
          width: 100%;
          box-sizing: border-box;
          overflow: hidden;
        }

        .contact-shell {
          position: relative;
          z-index: 2;
          width: 100%;
          max-width: 1640px;
          margin: 0 auto;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          gap: clamp(1.25rem, 3vh, 2.5rem);
          min-height: 0;
        }

        .contact-top {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 1rem;
          padding-bottom: 14px;
          border-bottom: 1px solid var(--rule-dark);
          font-family: var(--font-mono), monospace;
          font-size: 10.5px;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 0.14em;
          flex-shrink: 0;
        }

        .contact-label-text {
          color: var(--flamingo);
        }

        .contact-location {
          color: rgba(2, 2, 2, 0.62);
        }

        .contact-main {
          flex: 0 0 auto;
          margin-block: auto;
          display: grid;
          grid-template-columns: minmax(0, 1.15fr) minmax(300px, 440px);
          align-items: stretch;
          gap: clamp(2rem, 5vw, 5.5rem);
          min-height: 0;
        }

        .contact-left {
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          gap: clamp(1.25rem, 2.5vh, 2rem);
          min-width: 0;
        }

        .contact-heading {
          font-family: var(--font-display), sans-serif;
          font-size: clamp(3.4rem, min(10vw, 18vh), 9.25rem);
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: -0.03em;
          line-height: 0.98;
          color: var(--black);
          margin: -0.06em 0 0;
        }

        .contact-heading .split-line-mask + .split-line-mask {
          margin-top: 0.1em;
        }

        .contact-serif-sub {
          margin: 0;
          font-family: var(--font-sans), sans-serif;
          font-size: clamp(1rem, 1.45vw, 1.35rem);
          color: rgba(2, 2, 2, 0.78);
          max-width: 42ch;
        }

        .contact-serif-sub em {
          font-family: var(--font-serif), serif;
          font-style: italic;
          font-size: 1.24em;
          color: var(--black);
          text-decoration: underline;
          text-decoration-color: var(--flamingo);
          text-underline-offset: 4px;
        }

        /* ── SHARP CONTACT CARD ── */
        .contact-card {
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          height: 100%;
          box-sizing: border-box;
          gap: 1.15rem;
          padding: clamp(1.4rem, 2.5vw, 2.2rem);
          background: #08080a;
          border: 1px solid rgba(2, 2, 2, 0.14);
          border-radius: 0;
          color: var(--aths-special);
          min-width: 0;
        }

        .contact-card-head {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding-bottom: 10px;
          border-bottom: 1px solid rgba(238, 227, 209, 0.14);
        }

        .contact-card-tag {
          font-family: var(--font-mono), monospace;
          font-size: 10.5px;
          font-weight: 700;
          letter-spacing: 0.16em;
          color: var(--tan-hide);
        }

        .contact-card-dot {
          width: 7px;
          height: 7px;
          background: var(--flamingo);
          animation: pulse-dot 2s ease-in-out infinite;
        }

        .contact-card-note {
          margin: 0;
          font-family: var(--font-sans), sans-serif;
          font-size: clamp(0.92rem, 1.1vw, 1.02rem);
          line-height: 1.6;
          color: rgba(238, 227, 209, 0.8);
        }

        .contact-email-btn {
          height: auto;
          min-height: 48px;
          padding: 12px 18px;
          font-size: clamp(9.5px, 0.85vw, 11px);
          width: 100%;
          max-width: 100%;
          min-width: 0;
          gap: 12px;
          justify-content: space-between;
          cursor: pointer;
          white-space: nowrap;
        }

        .contact-email-btn > span {
          overflow: hidden;
          text-overflow: ellipsis;
          min-width: 0;
        }

        .contact-email-btn > svg {
          flex-shrink: 0;
        }

        .contact-email-btn.is-copied {
          background: #eee3d1;
          color: #020202;
        }

        .contact-card-foot {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 1rem;
        }

        .contact-open-mail {
          display: inline-flex;
          align-items: center;
          gap: 5px;
          font-family: var(--font-mono), monospace;
          font-size: 10.5px;
          font-weight: 700;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          color: var(--aths-special);
          text-decoration: none;
          white-space: nowrap;
          transition: color 200ms ease;
        }

        .contact-open-mail:hover {
          color: var(--flamingo);
        }

        .contact-response-time {
          font-family: var(--font-mono), monospace;
          font-size: 10.5px;
          text-transform: uppercase;
          letter-spacing: 0.12em;
          color: rgba(238, 227, 209, 0.62);
          margin: 0;
        }

        .contact-footer {
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          justify-content: space-between;
          gap: 1rem 1.5rem;
          padding-top: 16px;
          border-top: 1px solid var(--rule-dark);
          flex-shrink: 0;
        }

        .contact-footer-left {
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          gap: 0.5rem 1.5rem;
          font-family: var(--font-mono), monospace;
          font-size: 10.5px;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          color: rgba(2, 2, 2, 0.68);
        }

        .contact-socials {
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          gap: 1rem 1.75rem;
        }

        .contact-social-cell {
          display: inline-flex;
          align-items: center;
          gap: 7px;
          color: var(--black);
          text-decoration: none;
          font-family: var(--font-mono), monospace;
          font-size: 10.5px;
          font-weight: 700;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          transition: color 200ms ease;
        }

        .contact-social-cell:hover {
          color: var(--flamingo);
        }

        .contact-social-svg {
          width: 17px;
          height: 17px;
        }

        @media (max-width: 960px) {
          .contact-main {
            grid-template-columns: 1fr;
            align-content: center;
            gap: clamp(1.25rem, 3vh, 2rem);
          }

          .contact-heading {
            font-size: clamp(2.85rem, min(12vw, 12vh), 5.5rem);
          }
        }

        @media (max-width: 640px) {
          .contact-section {
            padding: 1rem var(--pad-x);
          }

          .contact-top {
            padding-bottom: 10px;
          }

          .contact-heading {
            font-size: clamp(2.5rem, min(13vw, 10vh), 3.75rem);
          }

          .contact-serif-sub {
            font-size: 0.92rem;
          }

          .contact-card {
            padding: 1.15rem;
            gap: 0.85rem;
          }

          .contact-card-note {
            display: none;
          }

          .contact-email-btn {
            width: 100%;
            font-size: 10px;
            height: 42px;
          }

          .contact-footer {
            padding-top: 12px;
          }

          .contact-social-cell span {
            display: none;
          }
        }
      `}</style>
    </section>
  )
}
