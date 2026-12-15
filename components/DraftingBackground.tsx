'use client'

import VectorGrid from './VectorGrid'

export default function DraftingBackground() {
  return (
    <div className="drafting-bg" aria-hidden="true">
      <VectorGrid color="rgba(238, 227, 209, 0.08)" breaks={4} xGap={36} interactive />
      <div className="drafting-grain" />
    </div>
  )
}
