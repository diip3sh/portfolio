import {
  bay,
  onFloor,
  onFront,
  post,
  slab,
} from "@/components/views/vivid/machine/shapes"
import { LEVEL, SLAB } from "@/components/views/vivid/machine/world"

// Experience is a staircase with a step for each job. The first one is at the
// bottom, and the present one at the top, with a flag
// at its edge.

const floor = LEVEL.experience.z + SLAB
const WIDTH = 32
const [LOWEST, RISE] = [9, 5]
const [START, NEAR, FAR] = [11, 170, 28]

type Job = { company: string; dates: string }

// The latest job comes first.
export const experience = (jobs: readonly Job[]) => {
  const steps = jobs.map(({ company, dates }, i) => {
    const x = START + i * WIDTH
    const height = LOWEST + (jobs.length - 1 - i) * RISE
    const top = floor + height
    const year = /\d{4}/.exec(dates)?.[0] ?? ""
    const isNow = i === 0

    return [
      slab(x, FAR, WIDTH, NEAR - FAR, floor, height, {
        r: 0.6,
        tone: "hi",
        className: isNow ? "iso-blue" : "",
      }),
      onFloor(
        x,
        FAR,
        top,
        `<text class="iso-text${isNow ? " iso-text-light" : ""}" transform="translate(22 ${NEAR - FAR - (isNow ? 18 : 9)}) rotate(-90)">${company}</text>`
      ),
      onFront(
        `<text class="iso-text iso-text-small${isNow ? " iso-text-light" : ""}" x="${x + WIDTH / 2}" y="${-(floor + 2.6)}">${year}</text>`,
        NEAR
      ),
    ].join("")
  })
  const POLE = NEAR - 10
  const summit = floor + LOWEST + (jobs.length - 1) * RISE
  const x = START + WIDTH / 2

  return bay(
    "experience",
    [
      ...steps,
      post(x, POLE, 1.5, summit, 34, { steps: 10 }),
      onFront(
        `<path class="iso-flag" d="M${x + 1} ${-(summit + 33)}l22 6.5l-22 6.5Z"/>`,
        POLE
      ),
    ].join("")
  )
}
