"use client"

import { useEffect, useRef, useState } from "react"

import { ShowcasePreview } from "@/components/showcase/showcase-preview"
import { cn } from "@/lib/utils"

// The width each demo needs to show in full.
const DEFAULT_WIDTH = 360
const DEMO_WIDTHS: Record<string, number> = {
  "card-hover": 420,
  "set-timer": 400,
  "polaroid-stack": 420,
  timezone: 720,
}

export const getDemoWidth = (componentKey: string) =>
  DEMO_WIDTHS[componentKey] ?? DEFAULT_WIDTH

type LiveDemoProps = {
  componentKey: string
  className?: string
}

// A working demo that shrinks to fit its box and runs only while on screen.
export const LiveDemo = ({ componentKey, className }: LiveDemoProps) => {
  const boxRef = useRef<HTMLDivElement>(null)
  const [width, setWidth] = useState(0)
  const [isNear, setIsNear] = useState(false)

  useEffect(() => {
    const box = boxRef.current

    if (!box) {
      return
    }

    const resizeObserver = new ResizeObserver(([entry]) =>
      setWidth(entry.contentRect.width)
    )
    const nearObserver = new IntersectionObserver(([entry]) =>
      setIsNear(entry.isIntersecting)
    )

    resizeObserver.observe(box)
    nearObserver.observe(box)

    return () => {
      resizeObserver.disconnect()
      nearObserver.disconnect()
    }
  }, [])

  const needed = getDemoWidth(componentKey)
  const scale = width > 0 ? Math.min(1, width / needed) : 1

  return (
    <div
      ref={boxRef}
      className={cn("flex w-full items-center overflow-hidden", className)}
    >
      {isNear && width > 0 && (
        <div style={{ width: width / scale, zoom: scale }}>
          <ShowcasePreview componentKey={componentKey} />
        </div>
      )}
    </div>
  )
}
