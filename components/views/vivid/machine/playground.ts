import {
  at,
  ball,
  bay,
  face,
  hole,
  onFloor,
  onFront,
  post,
  range,
  rect,
  roller,
  slab,
} from "@/components/views/vivid/machine/shapes"
import { LEVEL, SLAB } from "@/components/views/vivid/machine/world"

// Playground is a room with the demos in it, as things: the shredder,
// the timer, the analog stick and the pile of photos. The floor above hides the
// back of a room, so what is in it stands at the sides and at the front.

const floor = LEVEL.playground.z + SLAB

const shredder = () => {
  const [x, y, w, d, h] = [112, 30, 56, 34, 30]
  const top = floor + h
  const slot = y + 17
  const [x0, x1] = [x + 9, x + w - 9]
  // The page is only seen above the slot.
  const above = face([
    [x0 - 4, slot, top],
    [x1 + 4, slot, top],
    [x1 + 4, slot, top + 80],
    [x0 - 4, slot, top + 80],
  ])

  return [
    slab(x, y, w, d, floor, h, { r: 4, bevel: 0.8, tone: "hi" }),
    onFloor(
      x,
      y,
      top,
      `<rect class="iso-hole" x="6" y="14.5" width="${w - 12}" height="5" rx="2.5"/>`
    ),
    `<clipPath id="paper-in"><path d="${above}"/></clipPath>`,
    `<g clip-path="url(#paper-in)"><g class="toy-paper">${onFront(
      `<rect class="iso-face" x="${x0}" y="${-(top + 34)}" width="${x1 - x0}" height="70" rx="1"/><path class="iso-line" data-tone="mid" d="M${x0 + 5} ${-(top + 28)}h16M${x0 + 5} ${-(top + 23)}h28M${x0 + 5} ${-(top + 18)}h24M${x0 + 5} ${-(top + 13)}h28M${x0 + 5} ${-(top + 8)}h20"/>`,
      slot
    )}</g></g>`,
    onFront(
      hole(
        rect({ x0: x + 7, x1: x + w - 7, z0: floor + 2, z1: floor + 12, r: 2 })
      ) +
        `<circle class="iso-mark" cx="${x + w - 11}" cy="${-(floor + 22)}" r="3"/>`,
      y + d
    ),
    // What is left of the page.
    onFloor(
      x + 10,
      y + d,
      floor,
      range(7)
        .map(
          (i) =>
            `<rect class="iso-face" x="${i * 5.2}" y="0" width="3.6" height="${[13, 19, 15, 22, 14, 18, 12][i]}"/>`
        )
        .join("")
    ),
  ].join("")
}

const timer = () => {
  const [x, z, r] = [36, floor + 25, 22]
  const front = 116

  return [
    slab(x - 17, 104, 7, 10, floor, 6, { r: 2 }),
    slab(x + 10, 104, 7, 10, floor, 6, { r: 2 }),
    post(x, 109, 4, z + r - 1, 6, { className: "iso-blue", steps: 16 }),
    roller("y", 102, front, x, z, r, { tone: "hi", steps: 48 }),
    onFront(
      `<g transform="translate(${x} ${-z})"><circle class="iso-face" r="17.5"/><path class="iso-wedge" d="M0 0V-14A14 14 0 0 1 12.1 7Z"/><path class="iso-line" data-tone="mid" d="${range(
        12
      )
        .map((i) => {
          const angle = (i * Math.PI) / 6

          return `M${(15.6 * Math.cos(angle)).toFixed(1)} ${(15.6 * Math.sin(angle)).toFixed(1)}L${(13 * Math.cos(angle)).toFixed(1)} ${(13 * Math.sin(angle)).toFixed(1)}`
        })
        .join(
          ""
        )}"/><g class="toy-hand"><path class="iso-line iso-accent" d="M0 3V-13"/></g><circle class="iso-mark" r="2.2"/></g>`,
      front
    ),
  ].join("")
}

const stick = () => {
  const [x, y, size] = [92, 88, 74]
  const top = floor + 13
  const middle = size / 2
  const [bx, by] = at([x + middle, y + middle, top])
  const [tx, ty] = at([x + middle, y + middle, top + 20])

  return [
    slab(x, y, size, size, floor, 13, { r: 16, bevel: 1, tone: "hi" }),
    onFloor(
      x,
      y,
      top,
      `<circle class="iso-pad" cx="${middle}" cy="${middle}" r="27"/><circle class="iso-ring" cx="${middle}" cy="${middle}" r="20"/>` +
        range(4)
          .map(
            (i) =>
              `<path class="iso-mark" d="M0 -34.5l3.4 4.5h-6.8Z" transform="translate(${middle} ${middle}) rotate(${i * 90})"/>`
          )
          .join("")
    ),
    post(x + middle, y + middle, 11, top, 3, { steps: 28 }),
    `<g class="toy-stick" style="transform-origin:${bx.toFixed(1)}px ${by.toFixed(1)}px"><path class="iso-neck" d="M${bx.toFixed(1)} ${by.toFixed(1)}L${tx.toFixed(1)} ${ty.toFixed(1)}"/>${ball([x + middle, y + middle, top + 13], 15, { className: "iso-blue" })}</g>`,
  ].join("")
}

const photos = () =>
  onFloor(
    38,
    148,
    floor,
    [-16, 13, -3]
      .map(
        (angle, i) =>
          `<g transform="rotate(${angle})"><rect class="iso-face" x="-17" y="-20" width="34" height="40" rx="1.5"/><rect class="iso-${i === 2 ? "mark" : "ghost"}" x="-13.500" y="-16.500" width="27" height="25"/>${i === 2 ? `<path class="iso-label" d="M-13.500 8.500L-5 -4L1 3L6 -2L13.500 8.500Z"/>` : ""}</g>`
      )
      .join("")
      .replaceAll(".500", ".5")
  )

export const playground = () =>
  bay("playground", [shredder(), timer(), stick(), photos()].join(""))
