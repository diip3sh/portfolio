import { describe, expect, it } from "vitest"

import {
  getNearestPart,
  getPartAt,
  getShift,
  toMachine,
} from "@/components/views/vivid/machine/hit"

const POINTS = Array.from({ length: 29 }, (_, i) => 180 + i * 10).flatMap((x) =>
  Array.from({ length: 74 }, (_, i) => ({ x, y: 20 + i * 10 }))
)

describe("the parts of the machine", () => {
  it("lie in the order of the page while they are apart", () => {
    const x = 300
    const found = POINTS.filter((point) => point.x === x).map(getNearestPart)

    expect(found.filter((id, i) => id !== found[i - 1])).toEqual([
      "work",
      "playground",
      "experience",
      "about",
      "contact",
    ])
  })

  it("closes around the part that is pointed at", () => {
    for (const point of POINTS) {
      const id = getPartAt(point, false)

      if (id) {
        const landed = toMachine(point, getShift(id, point))

        expect([point, getPartAt(landed, true)]).toEqual([point, id])
      }
    }
  })

  it("has nothing beside the machine", () => {
    expect(getPartAt({ x: 60, y: 200 }, false)).toBeUndefined()
    expect(getPartAt({ x: 560, y: 400 }, true)).toBeUndefined()
  })
})
