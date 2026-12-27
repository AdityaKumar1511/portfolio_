import React from 'react'
import Image from 'next/image'

interface PreviewProject {
  slug: string
  name: string
  category?: string
  liveUrl?: string | null
  statusLabel?: string
  tech?: string[]
  thumbnail?: string | null
  mobileThumbnail?: string | null
}

interface ProjectPreviewProps {
  project: PreviewProject
  device?: 'laptop' | 'phone'
}

const FLOWS: Record<string, { title: string; detail: string }[]> = {
  arbitrage: [
    { title: 'Exchange Feeds', detail: '50+ order books' },
    { title: 'Spread Engine', detail: 'Fee-adjusted delta' },
    { title: 'Supabase + Resend', detail: '<1s edge alerts' },
  ],
  nexusforce: [
    { title: 'Escrow Vault', detail: 'Multi-sig lock' },
    { title: 'Chainlink VRF', detail: 'Unbiased tribunal' },
    { title: 'IPFS + Payout', detail: 'Verifiable settlement' },
  ],
  skylens: [
    { title: 'Sentinel-5P', detail: 'TROPOMI L2 rasters' },
    { title: 'XGBoost / FastAPI', detail: '94% R2 inference' },
    { title: 'Leaflet Choropleth', detail: '10k+ sq km map' },
  ],
  cipherkit: [
    { title: 'Constexpr Tables', detail: 'Compile-time LUT' },
    { title: 'C++17 Core', detail: 'Zero-alloc spans' },
    { title: 'CMake + Matrix CI', detail: 'GCC · Clang · MSVC' },
  ],
}

function PreviewContent({
  project,
  compact = false,
}: {
  project: PreviewProject
  compact?: boolean
}) {
  const flow =
    FLOWS[project.slug] ??
    (project.tech?.slice(0, 3).map((t) => ({ title: t, detail: 'Active stage' })) || [
      { title: 'Input', detail: 'Ingestion' },
      { title: 'Process', detail: 'Core engine' },
      { title: 'Output', detail: 'Delivery' },
    ])

  return (
    <div className={`pp-body${compact ? ' pp-body--compact' : ''}`}>
      <div className="pp-head-row">
        <span className="pp-eyebrow">EXECUTION PIPELINE</span>
        {project.statusLabel ? <span className="pp-status">{project.statusLabel}</span> : null}
      </div>

      <div className="pp-flow">
        {flow.map((node, index) => (
          <div className="pp-step" key={`${node.title}-${index}`}>
            {index > 0 ? (
              <span className="pp-arrow" aria-hidden="true">
                {compact ? '↓' : '→'}
              </span>
            ) : null}
            <div className="pp-node">
              <span className="pp-node-idx">0{index + 1}</span>
              <span className="pp-node-title">{node.title}</span>
              <span className="pp-node-detail">{node.detail}</span>
            </div>
          </div>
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
    : `github.com/adityakumar1511/${project.slug}`
  const hasShot = Boolean(project.thumbnail)

  return (
    <div className="pp pp--laptop">
      <div className="pp-laptop" role="img" aria-label={`${project.name} interface preview`}>
        <div className="pp-screen">
          <div className="pp-chrome">
            <span className="pp-dots" aria-hidden="true">
              <span className="pp-dot pp-dot--accent" />
              <span className="pp-dot" />
              <span className="pp-dot" />
            </span>
            <span className="pp-url">{url}</span>
          </div>

          <div className={`pp-viewport${hasShot ? ' pp-viewport--image' : ''}`}>
            {project.thumbnail ? (
              <Image
                src={project.thumbnail}
                alt={`${project.name} desktop interface preview`}
                fill
                unoptimized
                preload
                sizes="(max-width: 768px) 92vw, 960px"
                className="pp-shot-img pp-shot-img--desktop"
              />
            ) : (
              <PreviewContent project={project} />
            )}
          </div>
        </div>

        <div className="pp-base" aria-hidden="true" />
      </div>

      <PreviewStyles />
    </div>
  )
}

function PhoneFrame({ project }: { project: PreviewProject }) {
  const hasShot = Boolean(project.mobileThumbnail)

  return (
    <div className="pp pp--phone">
      <div className="pp-phone" role="img" aria-label={`${project.name} mobile preview`}>
        <span className="pp-notch" aria-hidden="true" />
        <div className={`pp-phone-screen${hasShot ? ' pp-phone-screen--image' : ''}`}>
          {project.mobileThumbnail ? (
            <div className="pp-phone-shot-wrap">
              <Image
                src={project.mobileThumbnail}
                alt={`${project.name} mobile interface preview`}
                fill
                unoptimized
                preload
                sizes="(max-width: 768px) 72vw, 300px"
                className="pp-shot-img pp-shot-img--mobile"
              />
            </div>
          ) : (
            <PreviewContent project={project} compact />
          )}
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
        --pp-accent: #f85e34;
        --pp-amber: #f8a351;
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
        background: #070709;
        border: 1px solid rgba(238, 227, 209, 0.18);
        clip-path: polygon(0% 0%, calc(100% - 18px) 0%, 100% 18px, 100% 100%, 0% 100%);
        box-shadow: 0 24px 48px rgba(0, 0, 0, 0.45);
      }

      .pp-chrome {
        height: 34px;
        flex-shrink: 0;
        display: flex;
        align-items: center;
        gap: 12px;
        padding: 0 14px;
        background: #0f1014;
        border-bottom: 1px solid rgba(238, 227, 209, 0.12);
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
        background: rgba(238, 227, 209, 0.28);
      }

      .pp-dot--accent {
        background: var(--pp-accent);
      }

      .pp-url {
        font-family: var(--font-mono), monospace;
        font-size: 9px;
        letter-spacing: 0.1em;
        text-transform: uppercase;
        color: rgba(238, 227, 209, 0.6);
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }

      .pp-viewport {
        position: relative;
        flex: 1;
        min-height: 0;
        display: flex;
        flex-direction: column;
        justify-content: center;
        padding: clamp(16px, 2.6vw, 28px);
        box-sizing: border-box;
        background-image:
          linear-gradient(to right, rgba(238, 227, 209, 0.03) 1px, transparent 1px),
          linear-gradient(to bottom, rgba(238, 227, 209, 0.03) 1px, transparent 1px);
        background-size: 28px 28px;
      }

      .pp-viewport--image {
        flex: none;
        width: 100%;
        aspect-ratio: 1920 / 893;
        padding: 0;
        background: #ffffff;
        background-image: none;
      }

      .pp-shot-img {
        object-fit: contain;
        object-position: top center;
      }

      .pp-shot-img--desktop,
      .pp-shot-img--mobile {
        object-fit: cover;
        object-position: top center;
      }

      .pp-base {
        width: 100%;
        height: 8px;
        flex-shrink: 0;
        border: 1px solid rgba(238, 227, 209, 0.14);
        border-top: none;
        background: linear-gradient(180deg, #1f2026, #0d0e11);
        position: relative;
      }

      .pp-base::before {
        content: "";
        position: absolute;
        top: 0;
        left: 50%;
        transform: translateX(-50%);
        width: 56px;
        height: 3px;
        background: var(--pp-accent);
        opacity: 0.7;
      }

      /* ── Phone ── */
      .pp--phone {
        padding-block: 4px;
      }

      .pp-phone {
        position: relative;
        width: min(260px, 100%);
        height: auto;
        padding: 7px;
        box-sizing: border-box;
        border: 1px solid rgba(238, 227, 209, 0.22);
        border-radius: 28px;
        background: #070709;
        box-shadow: 0 20px 40px rgba(0, 0, 0, 0.45);
      }

      .pp-notch {
        position: absolute;
        top: 13px;
        left: 50%;
        transform: translateX(-50%);
        width: 52px;
        height: 11px;
        border-radius: 9999px;
        background: #020202;
        border: 1px solid rgba(238, 227, 209, 0.12);
        z-index: 2;
      }

      .pp-phone-screen {
        width: 100%;
        height: 100%;
        display: flex;
        flex-direction: column;
        justify-content: center;
        overflow: hidden;
        border-radius: 21px;
        border: 1px solid rgba(238, 227, 209, 0.1);
        background: #0b0c0e;
        padding: 28px 12px 16px;
        box-sizing: border-box;
      }

      .pp-phone-screen--image {
        background: #ffffff;
        padding: 22px 0 0;
        justify-content: flex-start;
      }

      .pp-phone-shot-wrap {
        position: relative;
        width: 100%;
        aspect-ratio: 855 / 1600;
        overflow: hidden;
        background: #ffffff;
      }

      /* ── Shared content ── */
      .pp-body {
        display: flex;
        flex-direction: column;
        justify-content: center;
        gap: clamp(14px, 2vw, 22px);
      }

      .pp-head-row {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 8px;
      }

      .pp-eyebrow {
        font-family: var(--font-mono), monospace;
        font-size: 9px;
        font-weight: 700;
        letter-spacing: 0.18em;
        text-transform: uppercase;
        color: var(--pp-amber);
      }

      .pp-status {
        font-family: var(--font-mono), monospace;
        font-size: 8.5px;
        font-weight: 700;
        letter-spacing: 0.12em;
        text-transform: uppercase;
        color: #eee3d1;
        padding: 2px 7px;
        border: 1px solid rgba(238, 227, 209, 0.2);
      }

      .pp-flow {
        display: flex;
        flex-wrap: wrap;
        align-items: stretch;
        gap: 10px;
      }

      .pp-step {
        display: inline-flex;
        align-items: center;
        gap: 10px;
      }

      .pp-node {
        display: flex;
        flex-direction: column;
        gap: 3px;
        padding: 10px 13px;
        border: 1px solid rgba(238, 227, 209, 0.14);
        border-left: 2px solid var(--pp-accent);
        background: rgba(238, 227, 209, 0.03);
      }

      .pp-node-idx {
        font-family: var(--font-mono), monospace;
        font-size: 8px;
        font-weight: 700;
        color: var(--pp-accent);
        letter-spacing: 0.12em;
      }

      .pp-node-title {
        font-family: var(--font-mono), monospace;
        font-size: 10.5px;
        font-weight: 700;
        color: #eee3d1;
        line-height: 1.3;
      }

      .pp-node-detail {
        font-family: var(--font-sans), sans-serif;
        font-size: 11px;
        color: rgba(238, 227, 209, 0.6);
      }

      .pp-arrow {
        flex-shrink: 0;
        font-size: 13px;
        font-weight: 700;
        line-height: 1;
        color: var(--pp-accent);
      }

      .pp-tech {
        font-family: var(--font-mono), monospace;
        font-size: 9px;
        letter-spacing: 0.1em;
        text-transform: uppercase;
        color: rgba(238, 227, 209, 0.52);
      }

      /* ── Compact / phone content ── */
      .pp-body--compact {
        gap: 12px;
      }

      .pp-body--compact .pp-head-row {
        justify-content: center;
      }

      .pp-body--compact .pp-status {
        display: none;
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
        gap: 4px;
      }

      .pp-body--compact .pp-node {
        text-align: center;
        padding: 7px 6px;
      }

      .pp-body--compact .pp-node-title {
        font-size: 9.5px;
      }

      .pp-body--compact .pp-node-detail {
        font-size: 10px;
      }

      .pp-body--compact .pp-arrow {
        text-align: center;
        font-size: 10px;
      }

      .pp-body--compact .pp-tech {
        text-align: center;
        line-height: 1.5;
      }
    `}</style>
  )
}
