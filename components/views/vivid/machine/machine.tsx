import type { CSSProperties, ReactNode } from "react"

import styles from "@/components/views/vivid/machine/machine.module.css"
import { PARTS } from "@/components/views/vivid/machine/parts"
import { at } from "@/components/views/vivid/machine/shapes"
import { Workbench } from "@/components/views/vivid/machine/workbench"
import {
  BODY,
  getOffset,
  isPartId,
  LEVEL,
  PART_IDS,
  PIVOT,
  SLAB,
  TOGETHER_SCALE,
  VIEW,
  type PartId,
} from "@/components/views/vivid/machine/world"
import { homeSections } from "@/constants/home/sections"
import { ringOf } from "@/lib/iso-kit/iso-kit"

const VIEW_BOX = `0 0 ${VIEW.width} ${VIEW.height}`

const toPercent = (y: number) => `${((y / VIEW.height) * 100).toFixed(2)}%`

const toUnits = (y: number) => `${((y / VIEW.height) * 100).toFixed(2)}cqh`

// The left and right ends of the floor. Its corners are rounded, so they are a
// little inside those of the square.
const ends = ringOf(BODY, 8)
  .map(([x, y]) => at([x, y, 0])[0])
  .toSorted((a, b) => a - b)
const [LEFT, RIGHT] = [ends[0], ends[ends.length - 1]]

// The height of those ends, in the middle of the edge of the floor.
const getPlace = (id: PartId) => at([BODY.w, 0, LEVEL[id].z + SLAB / 2])[1]
const getEdge = (id: PartId) => getPlace(id) + getOffset(id)

// How far a name goes to stay beside its floor once the machine is together.
const getMove = (id: PartId) =>
  PIVOT.y + (getPlace(id) - PIVOT.y) * TOGETHER_SCALE - getEdge(id)

const WALL = at([0, 0, SLAB * 1.5])[1] - at([0, 0, LEVEL.contact.h])[1]

const items = homeSections.flatMap(({ id, label }) =>
  isPartId(id)
    ? [{ id, label, top: toPercent(getEdge(id)), move: toUnits(getMove(id)) }]
    : []
)

// Dashed lines down the sides, from each floor to the walls it lands on.
const Guides = () => (
  <svg viewBox={VIEW_BOX} className={styles.guides}>
    {PART_IDS.slice(1).flatMap((id, index) =>
      [LEFT, RIGHT].map((x) => {
        const from = getEdge(PART_IDS[index]) + 12
        const to = getEdge(id) - WALL - 3

        return (
          <g key={`${id}-${x}`}>
            <path
              d={`M${x.toFixed(1)} ${from.toFixed(1)}V${(to - 6).toFixed(1)}`}
              className={styles.dashes}
            />
            <path
              d={`M${x.toFixed(1)} ${to.toFixed(1)}l-4 -8h8Z`}
              className={styles.arrow}
            />
          </g>
        )
      })
    )}
  </svg>
)

// A tower with a floor for each section, which makes it the menu of the page. It
// lies apart, and goes together under the pointer. `behind` is painted first.
export const Machine = ({ behind }: { behind?: ReactNode }) => (
  <Workbench items={items} behind={behind}>
    <Guides />
    {PARTS.map(({ id, markup }) => (
      <svg
        key={id}
        viewBox={VIEW_BOX}
        data-part={id}
        className={styles.part}
        style={
          {
            "--apart": toPercent(getOffset(id)),
            "--index": PART_IDS.indexOf(id),
          } as CSSProperties
        }
        dangerouslySetInnerHTML={{ __html: markup }}
      />
    ))}
  </Workbench>
)
