'use client'

import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import gsap from 'gsap'
import { useLenis } from 'lenis/react'
import meta from '@/data/meta.json'
import socialsData from '@/data/socials.json'
import VectorGrid from './VectorGrid'
import { ArrowUpRight } from './ArrowIcon'

const NAV_ITEMS = [
  { num: '01', label: 'Hero', href: '/#hero' },
  { num: '02', label: 'About', href: '/#about' },
  { num: '03', label: 'Projects', href: '/#projects' },
  { num: '04', label: 'Experience', href: '/#experience' },
  { num: '05', label: 'GitHub', href: '/#github' },
  { num: '06', label: 'Problem Solving', href: '/#leetcode' },
  { num: '07', label: 'Contact', href: '/#contact' },
]

export default function EdgeChrome() {
  const [menuOpen, setMenuOpen] = useState(false)
  const overlayRef = useRef<HTMLDivElement>(null)
  const panelRef = useRef<HTMLDivElement>(null)
  const linksRef = useRef<HTMLDivElement>(null)
  const lenis = useLenis()
  const pathname = usePathname()
  const router = useRouter()

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && menuOpen) setMenuOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [menuOpen])

  useEffect(() => {
    if (!lenis) return
    if (menuOpen) {
      lenis.stop()
      document.documentElement.style.overflow = 'hidden'
    } else {
      lenis.start()
      document.documentElement.style.overflow = ''
    }
  }, [menuOpen, lenis])

  useEffect(() => {
    const overlay = overlayRef.current
    const panel = panelRef.current
    const linksWrap = linksRef.current
    if (!overlay || !panel) return

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    if (menuOpen) {
      gsap.set(overlay, { display: 'block', pointerEvents: 'all' })
      if (reduced) {
        gsap.set(panel, { clipPath: 'polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)' })
        return
      }

      gsap.fromTo(
        panel,
        {
          clipPath: 'polygon(0% 0%, 100% 0%, 100% 0%, 72% 4%, 38% 0%, 0% 5%)',
        },
        {
          clipPath: 'polygon(0% 0%, 100% 0%, 100% 100%, 72% 100%, 38% 100%, 0% 100%)',
          duration: 0.65,
          ease: 'power4.out',
        }
      )

      if (linksWrap) {
        const items = linksWrap.querySelectorAll('.edge-menu__link-inner')
        gsap.fromTo(
          items,
          { yPercent: 110 },
          {
            yPercent: 0,
            duration: 0.7,
            stagger: 0.045,
            delay: 0.14,
            ease: 'power4.out',
          }
        )
      }
    } else {
      if (reduced) {
        gsap.set(overlay, { display: 'none', pointerEvents: 'none' })
        return
      }
      gsap.to(panel, {
        clipPath: 'polygon(0% 0%, 100% 0%, 100% 0%, 72% 2%, 38% 0%, 0% 2%)',
        duration: 0.45,
        ease: 'power3.inOut',
        onComplete: () => {
          gsap.set(overlay, { display: 'none', pointerEvents: 'none' })
        },
      })
    }
  }, [menuOpen])

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault()
    setMenuOpen(false)

    const [, hash] = href.split('#')
    if (pathname !== '/') {
      router.push(href)
      return
    }

    if (hash) {
      const target = document.getElementById(hash)
      if (target) {
        setTimeout(() => {
          if (lenis) {
            lenis.scrollTo(target, { duration: 1.15 })
          } else {
            target.scrollIntoView({ behavior: 'smooth' })
          }
        }, 220)
      }
    }
  }

  return (
    <>
      {/* ── FLOATING EDGE TOGGLE BAR (Monument navbar__togglebar) ── */}
      <div className="edge-togglebar" data-cursor="none">
        <Link
          href="/#hero"
          onClick={(e) => handleNavClick(e, '/#hero')}
          className="edge-togglebar__logo"
          aria-label={`${meta.name} Home`}
        >
          AK
        </Link>

        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          className="edge-togglebar__btn"
          aria-expanded={menuOpen}
          aria-controls="monument-nav-drawer"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
        >
          <span className="edge-togglebar__btn-label">{menuOpen ? 'CLOSE' : 'MENU'}</span>
          <span className={`edge-togglebar__burger${menuOpen ? ' is-open' : ''}`} aria-hidden="true">
            <span />
            <span />
          </span>
        </button>
      </div>

      {/* ── FULL-SCREEN MONUMENT MENU DRAWER ── */}
      <div
        id="monument-nav-drawer"
        ref={overlayRef}
        className="edge-menu"
        style={{ display: 'none' }}
        aria-hidden={!menuOpen}
      >
        <div ref={panelRef} className="edge-menu__panel">
          <div className="edge-menu__left">
            <VectorGrid color="rgba(2, 2, 2, 0.08)" breaks={3} xGap={34} interactive />

            <div className="edge-menu__header">
              <span className="edge-menu__kicker">DIRECTORY // {meta.name.toUpperCase()}</span>
              <span className="edge-menu__kicker">{meta.college.toUpperCase()} · {meta.year.toUpperCase()}</span>
            </div>

            <nav ref={linksRef} className="edge-menu__nav" aria-label="Primary sections">
              {NAV_ITEMS.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={(e) => handleNavClick(e, item.href)}
                  className="edge-menu__link single-arrow-hover"
                >
                  <span className="edge-menu__link-inner">
                    <span className="edge-menu__num">{item.num}</span>
                    <span className="single-arrow-hover__ic" aria-hidden="true">
                      <ArrowUpRight size={22} strokeWidth={2.4} />
                    </span>
                    <span className="edge-menu__label single-arrow-hover__text">
                      {item.label}
                    </span>
                  </span>
                </Link>
              ))}
            </nav>

            <div className="edge-menu__footer">
              <div className="edge-menu__socials">
                {socialsData.map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noreferrer"
                    className="edge-menu__social underline-sweep"
                  >
                    <span>{s.label}</span>
                  </a>
                ))}
              </div>
              <a
                href={meta.resumeUrl}
                target="_blank"
                rel="noreferrer"
                className="rect-btn rect-btn--dark"
              >
                <span>RESUME PDF</span>
                <ArrowUpRight size={12} />
              </a>
            </div>
          </div>

          <aside className="edge-menu__right">
            <VectorGrid color="rgba(248, 94, 52, 0.28)" breaks={4} xGap={26} interactive={false} />
            <div className="edge-menu__right-inner">
              <span className="edge-menu__right-tag">SYSTEM DOSSIER</span>
              <p className="edge-menu__right-quote">
                Building full-stack products and applied-ML systems that hold up under{' '}
                <em>real load</em>.
              </p>

              <div className="edge-menu__dossier">
                <div className="edge-menu__dossier-row">
                  <span>ROLE</span>
                  <strong>{meta.role}</strong>
                </div>
                <div className="edge-menu__dossier-row">
                  <span>BASE</span>
                  <strong>{meta.location}</strong>
                </div>
                <div className="edge-menu__dossier-row">
                  <span>STATUS</span>
                  <strong>{meta.statusText}</strong>
                </div>
                <div className="edge-menu__dossier-row">
                  <span>EMAIL</span>
                  <a href={`mailto:${meta.email}`} className="underline-sweep">
                    <span>{meta.email}</span>
                  </a>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </div>

      <style>{`
        .edge-togglebar {
          position: fixed;
          top: var(--global-padding);
          right: var(--global-padding);
          z-index: 6000;
          display: inline-flex;
          align-items: center;
          gap: 6px;
          padding: 6px;
          background: var(--black);
          border: 1px solid rgba(238, 227, 209, 0.22);
          clip-path: polygon(0% 6%, 34% 0%, 68% 4%, 100% 0%, 99% 92%, 64% 100%, 28% 95%, 1% 100%);
          box-shadow: 0 12px 32px rgba(0, 0, 0, 0.38);
        }

        .edge-togglebar__logo {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          height: 34px;
          padding-inline: 12px;
          background: var(--flamingo);
          color: var(--black);
          font-family: var(--font-display), sans-serif;
          font-size: 1.2rem;
          font-weight: 700;
          letter-spacing: -0.02em;
          text-decoration: none;
          clip-path: polygon(0% 4%, 100% 0%, 96% 96%, 2% 100%);
          transition: background 220ms ease, transform 220ms cubic-bezier(0.34, 1.56, 0.64, 1);
        }

        .edge-togglebar__logo:hover {
          background: var(--tan-hide);
          transform: scale(1.04);
        }

        .edge-togglebar__btn {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          height: 34px;
          padding: 0 14px;
          background: transparent;
          border: none;
          color: var(--aths-special);
          font-family: var(--font-mono), monospace;
          font-size: 10px;
          font-weight: 700;
          letter-spacing: 0.14em;
          cursor: pointer;
        }

        .edge-togglebar__burger {
          position: relative;
          width: 18px;
          height: 10px;
          display: inline-flex;
          flex-direction: column;
          justify-content: space-between;
        }

        .edge-togglebar__burger span {
          display: block;
          width: 100%;
          height: 2px;
          background: var(--aths-special);
          transition: transform 320ms cubic-bezier(0.25, 1, 0.5, 1), background-color 200ms ease;
        }

        .edge-togglebar__burger.is-open span:first-child {
          transform: translateY(4px) rotate(45deg);
          background: var(--flamingo);
        }

        .edge-togglebar__burger.is-open span:last-child {
          transform: translateY(-4px) rotate(-45deg);
          background: var(--flamingo);
        }

        /* ── FULLSCREEN MONUMENT MENU ── */
        .edge-menu {
          position: fixed;
          inset: 0;
          z-index: 5500;
        }

        .edge-menu__panel {
          width: 100%;
          height: 100vh;
          height: 100svh;
          max-height: 100vh;
          max-height: 100svh;
          display: grid;
          grid-template-columns: minmax(0, 1.35fr) minmax(300px, 0.65fr);
          overflow: hidden;
          background: var(--aths-special);
        }

        .edge-menu__left {
          position: relative;
          height: 100%;
          min-height: 0;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          padding: clamp(1rem, 2.5vh, 2.25rem) clamp(1.25rem, 3vw, 3rem);
          padding-top: calc(var(--global-padding) + 3.1rem);
          background: var(--aths-special);
          color: var(--black);
          overflow: hidden;
        }

        .edge-menu__header {
          position: relative;
          z-index: 2;
          display: flex;
          flex-wrap: wrap;
          justify-content: space-between;
          gap: 0.75rem;
          padding-bottom: 0.75rem;
          border-bottom: 1px solid rgba(2, 2, 2, 0.16);
          flex-shrink: 0;
        }

        .edge-menu__kicker {
          font-family: var(--font-mono), monospace;
          font-size: 10px;
          font-weight: 700;
          letter-spacing: 0.14em;
          color: rgba(2, 2, 2, 0.65);
        }

        .edge-menu__nav {
          position: relative;
          z-index: 2;
          display: flex;
          flex-direction: column;
          justify-content: center;
          gap: clamp(0px, 0.45vh, 4px);
          padding-block: clamp(0.5rem, 1.8vh, 1.5rem);
          min-height: 0;
          flex: 1;
        }

        .edge-menu__link {
          display: block;
          overflow: clip;
          text-decoration: none;
          color: var(--black);
          padding-block: clamp(2px, 0.35vh, 4px);
        }

        .edge-menu__link-inner {
          display: inline-flex;
          align-items: baseline;
          gap: 14px;
          will-change: transform;
        }

        .edge-menu__num {
          font-family: var(--font-mono), monospace;
          font-size: 11px;
          font-weight: 700;
          letter-spacing: 0.14em;
          color: var(--flamingo);
          min-width: 24px;
        }

        .edge-menu__label {
          font-family: var(--font-display), sans-serif;
          font-size: clamp(1.75rem, min(4.4vw, 6.8vh), 3.85rem);
          font-weight: 700;
          line-height: 0.9;
          letter-spacing: -0.02em;
          text-transform: uppercase;
          transition: color 240ms ease;
        }

        .edge-menu__link:hover .edge-menu__label {
          color: var(--flamingo);
        }

        .edge-menu__footer {
          position: relative;
          z-index: 2;
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          justify-content: space-between;
          gap: 0.75rem;
          padding-top: 0.9rem;
          border-top: 1px solid rgba(2, 2, 2, 0.16);
          flex-shrink: 0;
        }

        .edge-menu__socials {
          display: flex;
          flex-wrap: wrap;
          gap: 1.25rem;
        }

        .edge-menu__social {
          font-family: var(--font-mono), monospace;
          font-size: 11px;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 0.12em;
          color: var(--black);
          text-decoration: none;
        }

        .edge-menu__right {
          position: relative;
          height: 100%;
          min-height: 0;
          background: #0b0b0d;
          color: var(--aths-special);
          padding: clamp(1.25rem, 3vw, 3.25rem);
          padding-top: calc(var(--global-padding) + 4rem);
          display: flex;
          flex-direction: column;
          justify-content: flex-end;
          overflow: hidden;
        }

        .edge-menu__right-inner {
          position: relative;
          z-index: 2;
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
        }

        .edge-menu__right-tag {
          font-family: var(--font-mono), monospace;
          font-size: 10px;
          font-weight: 700;
          letter-spacing: 0.18em;
          color: var(--tan-hide);
        }

        .edge-menu__right-quote {
          margin: 0;
          font-family: var(--font-sans), sans-serif;
          font-size: clamp(1.25rem, 2vw, 1.75rem);
          line-height: 1.35;
          letter-spacing: -0.02em;
          color: var(--aths-special);
        }

        .edge-menu__right-quote em {
          font-family: var(--font-serif), serif;
          font-style: italic;
          font-size: 1.2em;
          color: var(--tan-hide);
        }

        .edge-menu__dossier {
          display: flex;
          flex-direction: column;
          border-top: 1px solid rgba(238, 227, 209, 0.2);
        }

        .edge-menu__dossier-row {
          display: flex;
          justify-content: space-between;
          gap: 1rem;
          padding: 12px 0;
          border-bottom: 1px solid rgba(238, 227, 209, 0.16);
          font-family: var(--font-mono), monospace;
          font-size: 10px;
          letter-spacing: 0.1em;
        }

        .edge-menu__dossier-row span {
          color: rgba(238, 227, 209, 0.6);
        }

        .edge-menu__dossier-row strong,
        .edge-menu__dossier-row a {
          color: var(--aths-special);
          font-weight: 700;
          text-align: right;
          text-decoration: none;
        }

        @media (max-width: 960px) {
          .edge-menu__panel {
            grid-template-columns: 1fr;
            grid-template-rows: minmax(0, 1fr) auto;
          }

          .edge-menu__label {
            font-size: clamp(1.5rem, min(6.5vw, 5.4vh), 2.75rem);
          }

          .edge-menu__right {
            height: auto;
            padding: 1.15rem clamp(1.25rem, 3vw, 2rem);
          }

          .edge-menu__right-quote {
            display: none;
          }

          .edge-menu__dossier-row {
            padding: 7px 0;
          }
        }

        @media (max-width: 640px) {
          .edge-menu__right {
            display: none;
          }
        }
      `}</style>
    </>
  )
}
