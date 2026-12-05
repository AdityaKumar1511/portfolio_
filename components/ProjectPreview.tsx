import React from 'react'

interface PreviewProject {
  slug: string
  name: string
  category?: string
  liveUrl?: string | null
  statusLabel?: string
  tech?: string[]
}

interface ProjectPreviewProps {
  project: PreviewProject
  device?: 'laptop' | 'phone'
}

const FLOWS: Record<string, string[]> = {
  arbitrage: ['Exchange feeds', 'Supabase', 'Resend alerts'],
  nexusforce: ['Escrow contract', 'Chainlink VRF tribunal', 'Multi-sig release'],
  skylens: ['Sentinel-5P', 'XGBoost / FastAPI', 'Leaflet map'],
  cipherkit: ['Cipher API', 'C++17 library', 'CMake consumer'],
}

function PreviewContent({
  project,
  compact = false,
}: {
  project: PreviewProject
  compact?: boolean
}) {
  const flow = FLOWS[project.slug] ?? project.tech?.slice(0, 3) ?? ['Input', 'Process', 'Output']

  return (
    <div className={`pp-body${compact ? ' pp-body--compact' : ''}`}>
      <span className="pp-eyebrow">System flow</span>

      <div className="pp-flow">
        {flow.map((node, index) => (
          <span className="pp-step" key={`${node}-${index}`}>
            {index > 0 ? (
              <span className="pp-arrow" aria-hidden="true">
                {compact ? '↓' : '→'}
              </span>
            ) : null}
            <span className="pp-node">{node}</span>
          </span>
        ))}
      </div>

      {project.tech && project.tech.length > 0 ? (
        <span className="pp-tech">{project.tech.slice(0, 5).join(' · ')}</span>
      ) : null}
    </div>
  )
}

function LaptopFrame({ project }: { project: PreviewProject }) {
  const url = project.liveUrl
    ? project.liveUrl.replace(/^https?:\/\//, '').replace(/\/$/, '')
    : `/${project.slug}`

  return (
    <div className="pp pp--laptop">
      <div className="pp-laptop" role="img" aria-label={`${project.name} interface preview`}>
        <div className="pp-screen">
          <div className="pp-chrome">
            <span className="pp-dots" aria-hidden="true">
              <span className="pp-dot" />
              <span className="pp-dot" />
              <span className="pp-dot" />
            </span>
            <span className="pp-url">{url}</span>
          </div>

          <div className="pp-viewport">
            <PreviewContent project={project} />
          </div>
        </div>

        <div className="pp-base" aria-hidden="true" />
      </div>

      <PreviewStyles />
    </div>
  )
}

function PhoneFrame({ project }: { project: PreviewProject }) {
  return (
    <div className="pp pp--phone">
      <div className="pp-phone" role="img" aria-label={`${project.name} mobile preview`}>
        <span className="pp-notch" aria-hidden="true" />
        <div className="pp-phone-screen">
          <PreviewContent project={project} compact />
        </div>
      </div>

      <PreviewStyles />
    </div>
  )
}

export default function ProjectPreview({ project, device = 'laptop' }: ProjectPreviewProps) {
  return device === 'phone' ? <PhoneFrame project={project} /> : <LaptopFrame project={project} />
}

function PreviewStyles() {
  return (
    <style>{`
      .pp {
        --pp-accent: #fa5f34;
        width: 100%;
        height: 100%;
        min-height: 0;
        display: flex;
        align-items: center;
        justify-content: center;
        user-select: none;
      }

      /* ── Laptop ── */
      .pp-laptop {
        width: 100%;
        height: 100%;
        min-height: 240px;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
      }

      .pp-screen {
        width: 100%;
        flex: 1;
        min-height: 0;
        display: flex;
        flex-direction: column;
        overflow: hidden;
        background: #0b0c0e;
        border: 1px solid rgba(212, 206, 199, 0.16);
        border-radius: 10px 10px 3px 3px;
        box-shadow:
          0 22px 44px rgba(0, 0, 0, 0.4),
          inset 0 0 0 1px rgba(0, 0, 0, 0.35);
      }

      .pp-chrome {
        height: 32px;
        flex-shrink: 0;
        display: flex;
        align-items: center;
        gap: 12px;
        padding: 0 12px;
        background: #111215;
        border-bottom: 1px solid rgba(255, 255, 255, 0.07);
      }

      .pp-dots {
        display: flex;
        align-items: center;
        gap: 5px;
        flex-shrink: 0;
      }

      .pp-dot {
        width: 6px;
        height: 6px;
        border-radius: 50%;
        background: #3a3c40;
      }

      .pp-url {
        font-family: var(--font-mono), monospace;
        font-size: 9px;
        letter-spacing: 0.1em;
        text-transform: uppercase;
        color: #7a756f;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }

      .pp-viewport {
        flex: 1;
        min-height: 0;
        display: flex;
        flex-direction: column;
        justify-content: center;
        padding: clamp(16px, 2.6vw, 30px);
        box-sizing: border-box;
      }

      .pp-base {
        width: 100%;
        height: 9px;
        flex-shrink: 0;
        border: 1px solid rgba(212, 206, 199, 0.12);
        border-top: none;
        border-radius: 0 0 8px 8px;
        background: linear-gradient(180deg, #26272b, #15161a 55%, #0d0e10);
        position: relative;
      }

      .pp-base::before {
        content: "";
        position: absolute;
        top: 0;
        left: 50%;
        transform: translateX(-50%);
        width: 54px;
        height: 3px;
        border-radius: 0 0 4px 4px;
        background: rgba(0, 0, 0, 0.5);
      }

      /* ── Phone ── */
      .pp--phone {
        padding-block: 4px;
      }

      .pp-phone {
        position: relative;
        width: min(196px, 100%);
        height: 100%;
        min-height: 300px;
        max-height: 420px;
        padding: 7px;
        box-sizing: border-box;
        border: 1px solid rgba(212, 206, 199, 0.18);
        border-radius: 32px;
        background: #0b0c0e;
        box-shadow:
          0 20px 40px rgba(0, 0, 0, 0.4),
          inset 0 0 0 1px rgba(0, 0, 0, 0.5);
      }

      .pp-notch {
        position: absolute;
        top: 13px;
        left: 50%;
        transform: translateX(-50%);
        width: 54px;
        height: 13px;
        border-radius: 9999px;
        background: #050607;
        border: 1px solid rgba(255, 255, 255, 0.05);
        z-index: 2;
      }

      .pp-phone-screen {
        width: 100%;
        height: 100%;
        display: flex;
        flex-direction: column;
        justify-content: center;
        overflow: hidden;
        border-radius: 25px;
        border: 1px solid rgba(255, 255, 255, 0.06);
        background: #0b0c0e;
        padding: 26px 12px 18px;
        box-sizing: border-box;
      }

      /* ── Shared content ── */
      .pp-body {
        display: flex;
        flex-direction: column;
        justify-content: center;
        gap: clamp(14px, 2vw, 22px);
      }

      .pp-eyebrow {
        font-family: var(--font-mono), monospace;
        font-size: 8.5px;
        font-weight: 700;
        letter-spacing: 0.18em;
        text-transform: uppercase;
        color: #7a756f;
      }

      .pp-flow {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        gap: 8px;
      }

      .pp-step {
        display: inline-flex;
        align-items: center;
        gap: 8px;
      }

      .pp-node {
        font-family: var(--font-mono), monospace;
        font-size: 10px;
        line-height: 1.35;
        letter-spacing: 0.03em;
        color: #d4cec7;
        padding: 7px 10px;
        border: 1px solid rgba(255, 255, 255, 0.08);
        border-radius: 3px;
        background: rgba(255, 255, 255, 0.02);
      }

      .pp-arrow {
        flex-shrink: 0;
        font-size: 11px;
        line-height: 1;
        color: var(--pp-accent);
      }

      .pp-tech {
        font-family: var(--font-mono), monospace;
        font-size: 9px;
        letter-spacing: 0.08em;
        text-transform: uppercase;
        color: #6f6a65;
      }

      /* ── Compact / phone content ── */
      .pp-body--compact {
        gap: 14px;
      }

      .pp-body--compact .pp-eyebrow {
        line-height: 1.4;
        text-align: center;
      }

      .pp-body--compact .pp-flow {
        flex-direction: column;
        align-items: stretch;
        flex-wrap: nowrap;
        gap: 6px;
      }

      .pp-body--compact .pp-step {
        flex-direction: column;
        align-items: stretch;
        gap: 5px;
      }

      .pp-body--compact .pp-node {
        text-align: center;
        font-size: 9px;
        padding: 6px 4px;
      }

      .pp-body--compact .pp-arrow {
        text-align: center;
        font-size: 10px;
      }

      .pp-body--compact .pp-tech {
        text-align: center;
        line-height: 1.6;
      }

      @media (max-width: 600px) {
        .pp-url {
          font-size: 8px;
        }

        .pp-node {
          font-size: 9px;
          padding: 6px 8px;
        }
      }
    `}</style>
  )
}
