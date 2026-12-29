import { describe, expect, it } from "vitest"

import { compact } from "@/components/views/vivid/machine/compact"
import { P } from "@/components/views/vivid/machine/world"
import { planOutline } from "@/lib/iso-kit/iso-kit"

// Every point of a path, whichever way it is written.
const pointsOf = (d: string) => {
  const points: string[] = []
  let [x, y, startX, startY] = [0, 0, 0, 0]

  for (const [, command, body] of d.matchAll(/([MmLlZz])([^MmLlZz]*)/g)) {
    const values = (body.match(/-?(?:\d+\.\d+|\.\d+|\d+)/g) ?? []).map(Number)

    if (/z/i.test(command)) {
      ;[x, y] = [startX, startY]
      points.push("close")
    }

    for (let i = 0; i < values.length; i += 2) {
      const isRelative = command === "l" || command === "m"

      x = (isRelative ? x : 0) + values[i]
      y = (isRelative ? y : 0) + values[i + 1]

      if (/m/i.test(command)) {
        ;[startX, startY] = [x, y]
      }

      // In whole tenths, past the rounding of the sums.
      points.push(`${Math.round(x * 10)} ${Math.round(y * 10)}`)
    }
  }

  return points
}
const dOf = (markup: string) => /d="([^"]*)"/.exec(markup)?.[1] ?? ""

describe("compact", () => {
  it.each([
    "M10 20L30.5 20L30.5 19.4L10.1 40ZM5 5L5.5 4.5L0 0",
    "M-3.2 100.1L-13 100.5L-12.9 99.6Z",
    "M448.7 1L437.6 2.3M0.4 0.4L0 0.9",
  ])("keeps every point of %s", (d) => {
    const short = dOf(compact(`<path d="${d}"/>`))

    expect(pointsOf(short)).toEqual(pointsOf(d))
  })

  it("is shorter for a long outline", () => {
    const d = planOutline({ x: 0, y: 0, w: 190, d: 140, r: 9 }, 40, P, 6)
    const short = dOf(compact(`<path d="${d}"/>`))

    expect(pointsOf(short)).toEqual(pointsOf(d))
    expect(short.length).toBeLessThan(d.length * 0.8)
  })

  it("leaves curves alone", () => {
    const markup = `<path d="M0 0C1 1 2 2 3 3"/>`

    expect(compact(markup)).toBe(markup)
  })
})
