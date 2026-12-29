"use client"

import { useId, useState } from "react"

const GAP = 24
const MAX_RADIUS = 96

// tailwindcss-concentric in one control: every inner corner is the outer one
// minus the gap.
export const ConcentricDemo = () => {
  const id = useId()
  const [radius, setRadius] = useState(72)
  const inner = Math.max(0, radius - GAP)
  const innermost = Math.max(0, inner - GAP)

  return (
    <div className="flex flex-col gap-6">
      <div
        aria-hidden="true"
        className="aspect-[4/3] border border-foreground/40 bg-background"
        style={{ borderRadius: radius, padding: GAP }}
      >
        <div
          className="size-full border border-foreground/40"
          style={{ borderRadius: inner, padding: GAP }}
        >
          <div
            className="size-full bg-foreground/20"
            style={{ borderRadius: innermost }}
          />
        </div>
      </div>
      <div className="flex flex-col gap-2">
        <label htmlFor={id} className="flex justify-between gap-4">
          Corner radius
          <span className="text-muted-foreground tabular-nums">
            {radius}, {inner}, {innermost} px
          </span>
        </label>
        <input
          id={id}
          type="range"
          min={0}
          max={MAX_RADIUS}
          value={radius}
          data-ruido="tap"
          onChange={(event) => setRadius(event.target.valueAsNumber)}
          className="h-8 w-full cursor-pointer accent-foreground"
        />
      </div>
    </div>
  )
}
