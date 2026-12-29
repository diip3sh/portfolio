import {
  BODY,
  getOffset,
  LEVEL,
  P,
  PART_IDS,
  PIVOT,
  TOGETHER_SCALE,
  type PartId,
} from "@/components/views/vivid/machine/world"
import { iso } from "@/lib/iso-kit/iso-kit"

// Which part a point is on. It is worked out from where the parts are going, not
// from where they are, so nothing slips from under the pointer on its way.

const at = (point: [number, number, number]) => iso(point, P)

// A point in units of the view.
type Point = { x: number; y: number }

const between = (
  x: number,
  from: [number, number],
  to: [number, number]
): number => {
  const share = (x - from[0]) / (to[0] - from[0])

  return from[1] + (to[1] - from[1]) * share
}

// The outline of a part at one place across it, with the machine together.
const getSpan = (id: PartId, x: number) => {
  const { x: x0, y: y0, w, d, z, h } = { ...BODY, ...LEVEL[id] }
  const near = at([x0 + w, y0 + d, z])
  const far = at([x0, y0, z + h])
  const [left, right] = [at([x0, y0 + d, z]), at([x0 + w, y0, z])]
  const rise = at([0, 0, 0])[1] - at([0, 0, h])[1]

  return {
    left: left[0],
    right: right[0],
    rise,
    bottom: x < near[0] ? between(x, left, near) : between(x, near, right),
    top:
      x < far[0]
        ? between(x, [left[0], left[1] - rise], far)
        : between(x, far, [right[0], right[1] - rise]),
  }
}

// The parts higher up are in front of the ones below.
export const getPartAt = ({ x, y }: Point, isTogether: boolean) =>
  PART_IDS.find((id) => {
    const { left, right, top, bottom } = getSpan(id, x)
    const height = y - (isTogether ? 0 : getOffset(id))

    return x >= left && x <= right && height >= top && height <= bottom
  })

// The part that is closest above or below, for a point between two of them.
export const getNearestPart = (point: Point): PartId => {
  const hit = getPartAt(point, false)

  if (hit) {
    return hit
  }

  const getDistance = (id: PartId) => {
    const { left, right } = getSpan(id, point.x)
    const x = Math.min(right, Math.max(left, point.x))
    const { top, bottom } = getSpan(id, x)
    const y = point.y - getOffset(id)

    return Math.max(top - y, y - bottom, 0)
  }

  return PART_IDS.reduce<PartId>(
    (nearest, id) => (getDistance(id) < getDistance(nearest) ? id : nearest),
    "work"
  )
}

// How far to move the machine as it closes, so that the front of this part ends
// up under the point.
export const getShift = (id: PartId, { x, y }: Point) => {
  const across = PIVOT.x + (x - PIVOT.x) / TOGETHER_SCALE
  const { left, right, rise } = getSpan(id, across)
  const { bottom } = getSpan(id, Math.min(right, Math.max(left, across)))
  const height = (bottom - (y - getOffset(id))) / rise
  const target = bottom - rise * Math.min(0.75, Math.max(0.25, height))

  return y - PIVOT.y - TOGETHER_SCALE * (target - PIVOT.y)
}

// From the view to the machine once it is together, larger and moved.
export const toMachine = ({ x, y }: Point, shift: number): Point => ({
  x: PIVOT.x + (x - PIVOT.x) / TOGETHER_SCALE,
  y: PIVOT.y + (y - PIVOT.y - shift) / TOGETHER_SCALE,
})
