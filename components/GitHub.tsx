'use client'

import React, { useEffect, useMemo, useRef, useState } from 'react'
import meta from '@/data/meta.json'
import githubDefaults from '@/data/githubDefaults.json'
import theme from '@/data/theme.json'
import FadeIn from './FadeIn'
import { SplitReveal } from './SplitReveal'
import CursorDots from './CursorDots'
import { ArrowUpRight, ArrowRight } from './ArrowIcon'
import { GithubData } from '@/lib/githubTypes'
import useCountUp from '@/hooks/useCountUp'

const USERNAME = meta.githubUsername || 'AdityaKumar1511'

interface HeatmapDay {
  date: string
  count: number
  weekday: number
  level: number
  tooltip: string
}

interface WeekColumn {
  days: (HeatmapDay | null)[]
}

function useInView<T extends HTMLElement>(threshold = 0.16): [React.RefObject<T | null>, boolean] {
  const ref = useRef<T>(null)
  const [visible, setVisible] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (typeof IntersectionObserver === 'undefined') {
      const frame = requestAnimationFrame(() => setVisible(true))
      return () => cancelAnimationFrame(frame)
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true)
          observer.disconnect()
        }
      },
      { threshold, rootMargin: '0px 0px -6% 0px' }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [threshold])
  return [ref, visible]
}

export default function GitHub({ initialData }: { initialData?: GithubData | null }) {
  const [data, setData] = useState<GithubData | null>(() => initialData ?? null)
  const [isOfflineCopy, setIsOfflineCopy] = useState(false)

  // Local storage caching safety net
  useEffect(() => {
    let frame = 0

    try {
      if (initialData) {
        localStorage.setItem('gh-last-good', JSON.stringify(initialData))
        frame = requestAnimationFrame(() => {
          setData(initialData)
          setIsOfflineCopy(false)
        })
      } else {
        const saved = localStorage.getItem('gh-last-good')
        if (saved) {
          const parsed = JSON.parse(saved) as GithubData
          if (parsed && Array.isArray(parsed.days) && parsed.days.length > 0) {
            frame = requestAnimationFrame(() => {
              setData(parsed)
              setIsOfflineCopy(true)
            })
          }
        }
      }
    } catch {
      // Ignore localStorage failures
    }

    return () => cancelAnimationFrame(frame)
  }, [initialData])

  const [sectionRef, inView] = useInView<HTMLElement>(0.12)

  // Synced time label derived strictly from fetchedAt, refreshed every minute
  const [syncedTime, setSyncedTime] = useState<string | null>(null)
  useEffect(() => {
    if (!data?.fetchedAt) return

    const update = () => {
      const diffMinutes = Math.max(1, Math.floor((Date.now() - data.fetchedAt) / 60000))
      setSyncedTime(diffMinutes < 60 ? `${diffMinutes}m` : `${Math.floor(diffMinutes / 60)}h`)
    }

    const frame = requestAnimationFrame(update)
    const interval = setInterval(update, 60000)
    return () => {
      cancelAnimationFrame(frame)
      clearInterval(interval)
    }
  }, [data?.fetchedAt])

  const stats = data
    ? {
        contributions: data.total,
        currentStreak: data.currentStreak,
        longestStreak: data.longestStreak,
        commits: data.commits,
      }
    : githubDefaults.stats

  // Count up animations reading from normalized data, with saved totals as fallback
  const countContributions = useCountUp(stats.contributions, inView)
  const countCurrentStreak = useCountUp(stats.currentStreak, inView)
  const countLongestStreak = useCountUp(stats.longestStreak, inView)
  const countCommits = useCountUp(stats.commits, inView)

  // Formatted displays (single source of truth with toLocaleString)
  const displayContributions = (countContributions ?? stats.contributions).toLocaleString('en-US')
  const displayCurrentStreak = (countCurrentStreak ?? stats.currentStreak).toLocaleString('en-US')
  const displayLongestStreak = (countLongestStreak ?? stats.longestStreak).toLocaleString('en-US')
  const displayCommits = (countCommits ?? stats.commits).toLocaleString('en-US')

  // Heatmap calculation
  const { weekColumns, monthLabels } = useMemo(() => {
    if (!data || !data.days || data.days.length === 0) {
      return { weekColumns: [], monthLabels: [] }
    }

    // 1. Calculate quartiles of non-zero counts
    const nonZero = data.days
      .map((d) => d.contributionCount)
      .filter((c) => c > 0)
      .sort((a, b) => a - b)

    let q1 = 1
    let q2 = 2
    let q3 = 3
    if (nonZero.length > 0) {
      q1 = nonZero[Math.floor(nonZero.length * 0.25)] || 1
      q2 = nonZero[Math.floor(nonZero.length * 0.5)] || Math.max(q1 + 1, 2)
      q3 = nonZero[Math.floor(nonZero.length * 0.75)] || Math.max(q2 + 1, 3)

      if (q2 <= q1) q2 = q1 + 1
      if (q3 <= q2) q3 = q2 + 1
    }

    const getLevel = (count: number): number => {
      if (count <= 0) return 0
      if (count <= q1) return 1
      if (count <= q2) return 2
      if (count <= q3) return 3
      return 4
    }

    const formatTooltip = (count: number, dateStr: string): string => {
      const [y, m, d] = dateStr.split('-').map(Number)
      const dt = new Date(Date.UTC(y, m - 1, d))
      const weekdayShort = dt.toLocaleDateString('en-US', { weekday: 'short', timeZone: 'UTC' })
      const monthShort = dt.toLocaleDateString('en-US', { month: 'short', timeZone: 'UTC' })
      const dayNum = dt.getUTCDate()
      const year = dt.getUTCFullYear()
      const word = count === 1 ? 'contribution' : 'contributions'
      return `${count} ${word} on ${weekdayShort}, ${monthShort} ${dayNum}, ${year}`
    }

    // 2. Group into weeks, padding first week so row = weekday (Sun=0..Sat=6)
    const columns: WeekColumn[] = []
    let currentWeek: (HeatmapDay | null)[] = new Array(7).fill(null)

    for (const day of data.days) {
      const level = getLevel(day.contributionCount)
      const heatmapDay: HeatmapDay = {
        date: day.date,
        count: day.contributionCount,
        weekday: day.weekday,
        level,
        tooltip: formatTooltip(day.contributionCount, day.date),
      }

      currentWeek[day.weekday] = heatmapDay

      if (day.weekday === 6) {
        columns.push({ days: currentWeek })
        currentWeek = new Array(7).fill(null)
      }
    }

    if (currentWeek.some((d) => d !== null)) {
      columns.push({ days: currentWeek })
    }

    // 3. Month labels: placed over the first week column where the month starts
    const labels: Array<{ weekIndex: number; label: string }> = []
    let lastLabeledCol = -4
    let currentMonthStr = ''

    columns.forEach((week, colIdx) => {
      for (const d of week.days) {
        if (d) {
          const [y, m] = d.date.split('-').map(Number)
          const dt = new Date(Date.UTC(y, m - 1, 1))
          const mStr = dt.toLocaleDateString('en-US', { month: 'short', timeZone: 'UTC' })
          if (mStr !== currentMonthStr) {
            currentMonthStr = mStr
            if (colIdx - lastLabeledCol >= 3 && colIdx <= columns.length - 2) {
              labels.push({ weekIndex: colIdx, label: mStr })
              lastLabeledCol = colIdx
            }
            break
          }
        }
      }
    })

    return { weekColumns: columns, monthLabels: labels }
  }, [data])

  // Skeleton placeholders when data is unavailable
  const skeletonWeeks = useMemo(() => {
    return Array.from({ length: 53 }, (_, col) => col)
  }, [])

  const getCellColor = (level: number) => {
    const hc = theme.heatmapColors
    switch (level) {
      case 1:
        return hc.level1
      case 2:
        return hc.level2
      case 3:
        return hc.level3
      case 4:
        return hc.level4
      default:
        return hc.empty
    }
  }

  return (
    <section id="github" ref={sectionRef} className="github-redesign-section">
      <CursorDots color="rgba(238, 227, 209, 0.85)" radius={160} gap={26} />
      <div className="github-shell">
      {/* Upper header segment */}
      <FadeIn>
        <div className="section-header">
          <div className="section-label-container">
            <span className="section-label-line" />
            <span className="section-label-text">04 // {githubDefaults.sectionLabel}</span>
          </div>

          {/* Right-aligned meta details */}
          <div className="header-meta">
            {data ? (
              <div className="meta-sync">
                <span className="meta-sync-dot" />
                <span>SYNCED {syncedTime ? `${syncedTime.toUpperCase()} AGO` : 'RECENTLY'}</span>
                {isOfflineCopy && <span className="meta-offline-tag">OFFLINE COPY</span>}
              </div>
            ) : (
              <div className="meta-sync">
                <span className="meta-unavailable-dot" />
                <span className="meta-offline-tag">SAVED SNAPSHOT</span>
              </div>
            )}
          </div>
        </div>
      </FadeIn>

      {/* Main header title */}
      <SplitReveal
        as="h2"
        lines={[githubDefaults.sectionHeading.toUpperCase()]}
        className="main-heading"
      />

      {/* Profile link below the headline */}
      <FadeIn>
        <div className="profile-link-row">
          <a
            href={`https://github.com/${USERNAME}`}
            target="_blank"
            rel="noreferrer"
            className="rect-btn rect-btn--cream"
            data-cursor="GITHUB"
          >
            <span>@{USERNAME.toUpperCase()}</span>
            <ArrowUpRight size={12} />
          </a>
        </div>
      </FadeIn>

      {/* Content grid containing stats on left and heatmap on right */}
      <div className="github-content-grid">
        <FadeIn delay={0.2}>
          <div className="stats-side">
            <div className="stats-grid-2x2">
              <div className="stat-col">
                <span className="stat-val">{displayContributions}</span>
                <span className="stat-lbl">Contributions · {data ? '1y' : 'snapshot'}</span>
              </div>
              <div className="stat-col">
                <span className="stat-val accent-val">{displayCurrentStreak}</span>
                <span className="stat-lbl">Current Streak</span>
              </div>
              <div className="stat-col">
                <span className="stat-val">{displayLongestStreak}</span>
                <span className="stat-lbl">Longest Streak</span>
              </div>
              <div className="stat-col">
                <span className="stat-val">{displayCommits}</span>
                <span
                  className="stat-lbl"
                  title="Direct commit contributions to default branches over the past 365 days"
                >
                  Commits · {data ? '1y' : 'snapshot'} (Default Branches)
                </span>
              </div>
            </div>
          </div>
        </FadeIn>

        <FadeIn delay={0.3}>
          <div className="heatmap-side">
            {/* Grid label */}
            <div className="grid-summary-label">
              {data
                ? `${data.total.toLocaleString('en-US')} Contributions · Last Year`
                : `${stats.contributions.toLocaleString('en-US')} Contributions · Saved Snapshot`}
            </div>

            {/* Heatmap Area */}
            <div className="heatmap-container">
              {/* Y-axis labels strictly placed on rows 1, 3, and 5 (gridRow 2, 4, 6) */}
              <div className="heatmap-y-axis" aria-hidden="true">
                <span className="y-axis-label" style={{ gridRow: 2 }}>
                  Mon
                </span>
                <span className="y-axis-label" style={{ gridRow: 4 }}>
                  Wed
                </span>
                <span className="y-axis-label" style={{ gridRow: 6 }}>
                  Fri
                </span>
              </div>

              <div className="heatmap-scroller">
                <div className="heatmap-inner">
                  {/* Month labels */}
                  <div
                    className="heatmap-months"
                    style={
                      {
                        '--col-count': weekColumns.length || 53,
                      } as React.CSSProperties
                    }
                  >
                    {monthLabels.map(({ weekIndex, label }) => (
                      <span
                        key={`${weekIndex}-${label}`}
                        className="heatmap-month-label"
                        style={{ gridColumnStart: weekIndex + 1 }}
                      >
                        {label}
                      </span>
                    ))}
                  </div>

                  {/* Heatmap Grid */}
                  <div
                    className="heatmap-grid"
                    role="grid"
                    aria-label="GitHub Contributions Heatmap"
                  >
                    {weekColumns.length > 0 ? (
                      weekColumns.map((col, colIdx) => (
                        <div key={colIdx} className="heatmap-column" role="row">
                          {col.days.map((day, rowIdx) =>
                            day ? (
                              <div
                                key={`${colIdx}-${rowIdx}`}
                                className="heatmap-cell"
                                tabIndex={0}
                                role="gridcell"
                                aria-label={day.tooltip}
                                title={day.tooltip}
                                style={{
                                  backgroundColor: getCellColor(day.level),
                                }}
                              />
                            ) : (
                              <div
                                key={`${colIdx}-${rowIdx}`}
                                className="heatmap-cell heatmap-cell-pad"
                                aria-hidden="true"
                              />
                            )
                          )}
                        </div>
                      ))
                    ) : (
                      /* Skeleton empty state */
                      skeletonWeeks.map((colIdx) => (
                        <div key={colIdx} className="heatmap-column">
                          {Array.from({ length: 7 }, (_, rowIdx) => (
                            <div
                              key={rowIdx}
                              className="heatmap-cell heatmap-cell-skeleton"
                              style={{ backgroundColor: theme.heatmapColors.empty }}
                            />
                          ))}
                        </div>
                      ))
                    )}
                  </div>

                  {/* Heatmap Footer: Scroll Indicator + Legend */}
                  <div className="heatmap-footer">
                    <span className="heatmap-scroll-tip">
                      {data
                        ? (<>Swipe/Scroll to view <ArrowRight size={9} /></>)
                        : 'Calendar unavailable · totals from saved snapshot'}
                    </span>
                    <div className="heatmap-legend" aria-hidden="true">
                      <span>Less</span>
                      <span className="legend-cell" style={{ background: theme.heatmapColors.empty }} />
                      <span className="legend-cell" style={{ background: theme.heatmapColors.level1 }} />
                      <span className="legend-cell" style={{ background: theme.heatmapColors.level2 }} />
                      <span className="legend-cell" style={{ background: theme.heatmapColors.level3 }} />
                      <span className="legend-cell" style={{ background: theme.heatmapColors.level4 }} />
                      <span>More</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </FadeIn>
      </div>
      </div>

      {/* CSS Styles */}
      <style>{`
        .github-redesign-section {
          position: relative;
          padding: clamp(5rem, 11vh, 9rem) var(--box-padding);
          background: var(--ming);
          color: var(--aths-special);
          width: 100%;
          box-sizing: border-box;
          overflow: hidden;
        }

        .github-shell {
          position: relative;
          z-index: 2;
          max-width: 1640px;
          margin: 0 auto;
        }

        .section-header {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          gap: 1rem;
          padding-bottom: 16px;
          border-bottom: 1px solid rgba(238, 227, 209, 0.24);
          margin-bottom: 2rem;
        }

        .section-label-container {
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .section-label-line {
          width: 28px;
          height: 2px;
          background: var(--tan-hide);
        }

        .section-label-text {
          font-family: var(--font-mono), monospace;
          font-size: 10.5px;
          text-transform: uppercase;
          letter-spacing: 0.16em;
          color: var(--tan-hide);
          font-weight: 700;
        }

        .header-meta {
          display: flex;
          flex-direction: column;
          align-items: flex-end;
          gap: 8px;
        }

        .meta-sync {
          display: flex;
          align-items: center;
          gap: 6px;
          font-family: var(--font-mono), monospace;
          font-size: 10px;
          color: rgba(238, 227, 209, 0.84);
        }

        .meta-sync-dot {
          width: 6px;
          height: 6px;
          border-radius: 50%;
          background: var(--tan-hide);
          display: inline-block;
        }

        .meta-unavailable-dot {
          width: 6px;
          height: 6px;
          border-radius: 50%;
          background: rgba(238, 227, 209, 0.5);
          display: inline-block;
        }

        .meta-offline-tag {
          font-size: 9px;
          letter-spacing: 0.08em;
          color: var(--tan-hide);
          border: 1px solid rgba(248, 163, 81, 0.45);
          padding: 1px 6px;
          margin-left: 4px;
        }

        .meta-unavailable-tag {
          font-size: 9px;
          letter-spacing: 0.08em;
          color: rgba(238, 227, 209, 0.7);
          border: 1px solid rgba(238, 227, 209, 0.3);
          padding: 1px 5px;
        }

        .main-heading {
          font-family: var(--font-display), sans-serif;
          font-size: clamp(3rem, 7vw, 6.5rem);
          font-weight: 700;
          letter-spacing: -0.025em;
          color: var(--aths-special);
          line-height: 0.88;
          margin: 0 0 3.5rem 0;
        }

        .profile-link-row {
          display: flex;
          justify-content: flex-end;
          margin: -1.5rem 0 2rem;
        }

        .github-content-grid {
          display: grid;
          grid-template-columns: minmax(300px, 0.85fr) minmax(0, 1.65fr);
          gap: clamp(1.5rem, 4vw, 3.5rem);
          align-items: stretch;
          margin-bottom: 1rem;
          min-width: 0;
        }

        .github-content-grid > .fade-in {
          min-width: 0;
          height: 100%;
        }

        .stats-side {
          height: 100%;
        }

        .heatmap-side {
          position: relative;
          height: 100%;
          padding: 1.5rem;
          border: 1px solid rgba(238, 227, 209, 0.2);
          background: rgba(8, 24, 31, 0.82);
          clip-path: polygon(0% 0%, 100% 0%, 100% 98%, 96% 100%, 0% 100%);
          display: flex;
          flex-direction: column;
          justify-content: center;
          gap: 1.25rem;
          box-sizing: border-box;
        }

        .stats-grid-2x2 {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          grid-auto-rows: 1fr;
          gap: 12px;
          height: 100%;
        }

        .stat-col {
          display: flex;
          flex-direction: column;
          justify-content: center;
          gap: 8px;
          padding: 1.25rem;
          border: 1px solid rgba(238, 227, 209, 0.2);
          background: rgba(8, 24, 31, 0.82);
          clip-path: polygon(0% 0%, 98% 2%, 100% 100%, 2% 98%);
          min-width: 0;
          box-sizing: border-box;
          transition: transform 240ms var(--easing-monument), border-color 220ms ease;
        }

        .stat-col:hover {
          transform: translateY(-3px);
          border-color: var(--tan-hide);
        }

        .stat-val {
          font-family: var(--font-display), sans-serif;
          font-size: clamp(2.5rem, 4.5vw, 4rem);
          font-weight: 700;
          color: var(--aths-special);
          line-height: 0.92;
          font-variant-numeric: tabular-nums;
        }

        .accent-val {
          color: var(--tan-hide);
        }

        .stat-lbl {
          font-family: var(--font-mono), monospace;
          font-size: 9.5px;
          text-transform: uppercase;
          letter-spacing: 0.1em;
          color: rgba(238, 227, 209, 0.72);
          line-height: 1.35;
        }

        .heatmap-side {
          min-width: 0;
        }

        .grid-summary-label {
          font-family: var(--font-mono), monospace;
          font-size: 11px;
          text-transform: uppercase;
          letter-spacing: 0.08em;
          color: var(--text-muted);
          margin-bottom: 0;
        }

        .heatmap-container {
          display: flex;
          gap: 12px;
          align-items: flex-start;
          width: 100%;
          min-width: 0;
        }

        /* Y-axis labels strictly placed on rows 1, 3, 5 */
        .heatmap-y-axis {
          display: grid;
          grid-template-rows: repeat(7, 10px);
          gap: 2.5px;
          align-items: center;
          font-family: var(--font-mono), monospace;
          font-size: 9px;
          color: var(--text-muted);
          padding-top: 20px;
        }

        .y-axis-label {
          line-height: 10px;
          display: block;
        }

        .heatmap-scroller {
          flex: 1;
          overflow-x: auto;
          min-width: 0;
          scrollbar-width: thin;
          scrollbar-color: #333 transparent;
        }

        .heatmap-scroller::-webkit-scrollbar {
          height: 4px;
        }

        .heatmap-scroller::-webkit-scrollbar-track {
          background: transparent;
        }

        .heatmap-scroller::-webkit-scrollbar-thumb {
          background: #333;
          border-radius: 2px;
        }

        .heatmap-inner {
          width: max-content;
        }

        .heatmap-months {
          display: grid;
          grid-template-columns: repeat(var(--col-count, 53), 10px);
          gap: 2.5px;
          height: 14px;
          margin-bottom: 6px;
          font-family: var(--font-mono), monospace;
          font-size: 9px;
          color: var(--text-muted);
        }

        .heatmap-month-label {
          white-space: nowrap;
          line-height: 14px;
        }

        .heatmap-grid {
          display: flex;
          gap: 2.5px;
          margin-bottom: 12px;
          width: max-content;
        }

        .heatmap-column {
          display: grid;
          grid-template-rows: repeat(7, 10px);
          gap: 2.5px;
        }

        .heatmap-cell {
          width: 10px;
          height: 10px;
          border-radius: 2px;
          outline: none;
          transition: transform 140ms ease, box-shadow 140ms ease;
          box-sizing: border-box;
        }

        .heatmap-cell-pad {
          background-color: transparent;
          pointer-events: none;
        }

        .heatmap-cell:hover,
        .heatmap-cell:focus-visible {
          transform: scale(1.35);
          z-index: 5;
          box-shadow: 2px 2px 0 #000;
          border: 1px solid rgba(243, 238, 232, 0.4);
        }

        .heatmap-footer {
          display: flex;
          align-items: center;
          justify-content: space-between;
          width: 100%;
          margin-top: 8px;
        }

        .heatmap-scroll-tip {
          font-family: var(--font-mono), monospace;
          font-size: 9px;
          color: var(--text-muted);
          display: none;
        }

        .heatmap-legend {
          display: flex;
          align-items: center;
          justify-content: flex-end;
          gap: 6px;
          font-family: var(--font-mono), monospace;
          font-size: 9px;
          color: var(--text-muted);
        }

        .legend-cell {
          width: 10px;
          height: 10px;
          border-radius: 2px;
        }

        @media (max-width: 1024px) {
          .github-content-grid {
            grid-template-columns: 1fr;
            gap: 3rem;
          }
        }

        @media (max-width: 768px) {
          .heatmap-scroll-tip {
            display: inline;
          }
        }

        @media (hover: none) {
          .heatmap-scroll-tip {
            display: inline;
          }
        }

        @media (max-width: 480px) {
          .section-header {
            gap: 0.75rem;
          }

          .meta-link {
            font-size: 10px;
            padding: 7px 14px;
            letter-spacing: 0.08em;
          }

          .stats-grid-2x2 {
            gap: 10px;
          }

          .stat-col {
            padding: 0.9rem;
          }

          .stat-val {
            font-size: clamp(1.5rem, 8vw, 2rem);
          }

          .heatmap-cell {
            width: 8px;
            height: 8px;
          }

          .heatmap-months {
            grid-template-columns: repeat(var(--col-count, 53), 8px);
            gap: 2px;
          }

          .heatmap-column {
            grid-template-rows: repeat(7, 8px);
            gap: 2px;
          }

          .heatmap-grid {
            gap: 2px;
          }

          .heatmap-y-axis {
            grid-template-rows: repeat(7, 8px);
            gap: 2px;
          }

          .y-axis-label {
            line-height: 8px;
          }

          .github-redesign-section {
            padding: 3rem var(--pad-x);
          }
        }
      `}</style>
    </section>
  )
}
