import {
  bay,
  face,
  onFront,
  onSide,
  range,
  rect,
  roller,
  slab,
} from "@/components/views/vivid/machine/shapes"
import { LEVEL, P, SLAB, BODY } from "@/components/views/vivid/machine/world"
import { haloOf } from "@/lib/iso-kit/iso-kit"

// Contact is a mailbox, a letter, and a calendar to book a call.

const floor = LEVEL.contact.z + SLAB

const mailbox = () => {
  const [x, y, w, d] = [128, 18, 38, 58]
  const base = floor + 16
  const shoulder = base + 18
  const r = w / 2
  // The round top starts where the straight sides end.
  const above = face([
    [x, y + d, shoulder],
    [x + w, y + d, shoulder],
    [x + w, y, shoulder],
    [x + w, y, shoulder + 90],
    [x, y, shoulder + 90],
    [x, y + d, shoulder + 90],
  ])

  return [
    slab(x + 14, y + 24, 12, 12, floor, 17, { r: 1 }),
    slab(x, y, w, d, base, 18, { r: 0.5, tone: "hi" }),
    `<clipPath id="roof-in"><path d="${above}"/></clipPath>`,
    `<g clip-path="url(#roof-in)">${roller("y", y, y + d, x + r, shoulder, r, { tone: "hi", steps: 48 })}</g>`,
    onFront(
      // The door.
      `<path class="iso-face" d="M${x + 4} ${-(base + 3)}V${-shoulder}a${r - 4} ${r - 4} 0 0 1 ${w - 8} 0V${-(base + 3)}Z"/><rect class="iso-hole" x="${x + 10}" y="${-(shoulder + 4)}" width="20" height="4" rx="2"/>`,
      y + d
    ),
    // The flag is up: there is mail.
    onSide(
      `<rect class="iso-mark" x="${-(y + 26)}" y="${-(shoulder + 28)}" width="3.6" height="32" rx="1"/><rect class="iso-mark" x="${-(y + 26)}" y="${-(shoulder + 28)}" width="17" height="11" rx="1"/>`,
      x + w
    ),
  ].join("")
}

const letter = () => {
  const [x, y, w, h] = [10, 126, 84, 54]
  const [left, right, top, bottom] = [x, x + w, -(floor + h), -floor]
  const middle = x + w / 2

  return [
    slab(x, y, w, 6, floor, h, { r: 1, tone: "hi" }),
    onFront(
      `<path class="iso-line" data-tone="mid" d="M${left + 2} ${bottom - 2}L${middle - 12} ${top + 28}M${right - 2} ${bottom - 2}L${middle + 12} ${top + 28}"/><path class="iso-flap" d="M${left + 1} ${top + 1}L${middle} ${top + 36}L${right - 1} ${top + 1}Z"/><circle class="iso-mark" cx="${middle}" cy="${top + 32}" r="10"/><text class="iso-text iso-text-light iso-at" x="${middle}" y="${top + 36}">@</text>`,
      y + 6
    ),
  ].join("")
}

const calendar = () => {
  const [x, y, w, h] = [114, 146, 58, 50]
  const top = -(floor + h)

  return [
    slab(x, y, w, 8, floor, h, { r: 2, tone: "hi" }),
    onFront(
      `<path class="iso-mark" d="${rect({ x0: x + 1, x1: x + w - 1, z0: floor + h - 13, z1: floor + h - 1, r: 1.5 })}"/>` +
        [14, 42]
          .map(
            (dx) =>
              `<rect class="iso-face" x="${x + dx - 1.5}" y="${top - 4}" width="3.6" height="10" rx="1.800"/>`
          )
          .join("")
          .replaceAll(".800", ".8") +
        range(12)
          .map((i) => {
            const [cx, cy] = [
              x + 4.5 + (i % 4) * 12.7,
              top + 17 + Math.floor(i / 4) * 10.5,
            ]

            return `<rect class="iso-${i === 6 ? "mark" : "ghost"}" x="${cx}" y="${cy}" width="11" height="8.4" rx="1.4"/>${i === 6 ? `<path class="iso-check" d="M${cx + 3} ${cy + 4.4}l2 2l3.6 -4"/>` : ""}`
          })
          .join(""),
      y + 8
    ),
  ].join("")
}

export const contact = () =>
  [
    `<path class="iso-halo" d="${haloOf(BODY, LEVEL.contact.z - 6, 8, P)}"/>`,
    bay("contact", [mailbox(), letter(), calendar()].join("")),
  ].join("")
