'use client'
import items from '@/data/experience.json'
import FadeIn from './FadeIn'
import { ArrowUpRight } from './ArrowIcon'

export default function Experience() {
  return (
    <section id="experience" className="experience-section">
      <div className="experience-grid">
        {/* Left Column (Sticky) */}
        <div className="experience-left">
          <div>
            <FadeIn>
            <div className="experience-label-container">
              <span className="experience-label-line" />
              <span className="experience-label-text">Achievements</span>
            </div>
            </FadeIn>
            <FadeIn delay={0.1}>
            <h2 className="experience-heading">
              Track record.
            </h2>
            </FadeIn>
          </div>
          {/* Decorative dot at the bottom of the sticky section */}
          <div className="experience-dot" />
        </div>

        {/* Right Column (List of Experience Rows) */}
        <FadeIn delay={0.2}>
        <div className="experience-list">
          {items.map((item, i) => {
            const content = (
              <>
                {/* Number */}
                <span className="experience-num">{item.num}</span>

                {/* Role Title + Evidence */}
                <div className="experience-main">
                  <h3 className="experience-role">
                    {item.role}
                    {item.href ? <ArrowUpRight size={14} className="experience-arrow" /> : null}
                  </h3>
                  {item.detail ? <p className="experience-detail">{item.detail}</p> : null}
                </div>

                {/* Organization */}
                <span className="experience-org">{item.org}</span>

                {/* Period */}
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
        </FadeIn>
      </div>

      {/* Embedded CSS for layout and responsiveness */}
      <style>{`
        .experience-section {
          padding: clamp(4rem, 10vw, 8rem) var(--pad-x);
          border-top: 1px solid var(--border);
          max-width: 1400px;
          margin: 0 auto;
          width: 100%;
          box-sizing: border-box;
        }

        .experience-grid {
          display: grid;
          grid-template-columns: 320px 1fr;
          gap: 4rem;
          align-items: start;
        }

        .experience-left {
          position: sticky;
          top: 120px;
          height: calc(80vh - 120px);
          display: flex;
          flex-direction: column;
          justify-content: space-between;
        }

        .experience-label-container {
          display: flex;
          align-items: center;
          gap: 12px;
          margin-bottom: 2rem;
        }

        .experience-label-line {
          width: 24px;
          height: 1px;
          background: #fa5f34;
        }

        .experience-label-text {
          font-family: var(--font-mono), monospace;
          font-size: 11px;
          text-transform: uppercase;
          letter-spacing: 0.15em;
          color: #fa5f34;
          font-weight: 700;
        }

        .experience-heading {
          font-family: var(--font-display), sans-serif;
          font-size: clamp(2rem, 4vw, 3.5rem);
          font-weight: 700;
          font-stretch: 92%;
          letter-spacing: -0.03em;
          color: var(--text);
          line-height: 1.1;
          margin: 0;
        }

        .experience-dot {
          width: 8px;
          height: 8px;
          background: var(--text);
          border-radius: 50%;
          margin-top: auto;
          margin-left: 36px;
        }

        .experience-list {
          display: flex;
          flex-direction: column;
          gap: 12px;
        }

        .experience-row {
          display: grid;
          grid-template-columns: 50px 1fr 180px 130px;
          gap: 24px;
          align-items: baseline;
          padding: clamp(1.5rem, 3vw, 2.25rem) clamp(1.25rem, 2.4vw, 2rem);
          border: 1px solid var(--rule);
          background: rgba(255, 255, 255, 0.012);
          box-shadow: 3px 3px 0 #000;
          transition: background-color 180ms ease, border-color 180ms ease;
        }

        .experience-row:hover {
          background: rgba(255, 255, 255, 0.022);
          border-color: rgba(212, 206, 199, 0.24);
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
          font-size: 13px;
          font-weight: 600;
          color: #fa5f34; /* Accent red/orange color from screenshot */
        }

        .experience-role {
          display: flex;
          align-items: center;
          gap: 8px;
          font-size: clamp(1.5rem, 3vw, 2.5rem);
          font-weight: 500;
          color: var(--text);
          margin: 0;
          line-height: 1.15;
          letter-spacing: -0.02em;
        }

        .experience-arrow {
          flex-shrink: 0;
          color: #fa5f34;
          transition: transform 180ms ease;
        }

        .experience-row--link:hover .experience-arrow {
          transform: translate(2px, -2px);
        }

        .experience-detail {
          font-family: var(--font-mono), monospace;
          font-size: 11.5px;
          line-height: 1.65;
          color: var(--text-muted);
          margin: 8px 0 0;
          max-width: 56ch;
        }

        .experience-org {
          font-family: var(--font-mono), monospace;
          font-size: 12px;
          text-transform: uppercase;
          color: var(--text-muted);
          letter-spacing: 0.08em;
        }

        .experience-period {
          font-family: var(--font-mono), monospace;
          font-size: 12px;
          color: var(--text-muted);
          text-align: right;
        }

        @media (max-width: 1024px) {
          .experience-grid {
            grid-template-columns: 1fr;
            gap: 3rem;
          }

          .experience-left {
            position: static;
            height: auto;
            gap: 1.5rem;
          }

          .experience-dot {
            display: none;
          }

          .experience-row {
            grid-template-columns: 40px 1fr auto;
            padding: 32px 20px;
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
          .experience-row {
            display: flex;
            flex-direction: column;
            gap: 4px;
            padding: 24px 18px;
          }

          .experience-period {
            text-align: left;
            margin-top: 4px;
          }
        }

        @media (max-width: 480px) {
          .experience-section {
            padding: 3rem var(--pad-x);
          }

          .experience-role {
            font-size: 1.3rem;
          }
        }
      `}</style>
    </section>
  )
}
