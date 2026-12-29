import {
  at,
  ball,
  bay,
  line,
  onFloor,
  onFront,
  post,
  range,
  rect,
  roller,
  slab,
} from "@/components/views/vivid/machine/shapes"
import { LEVEL, P, SLAB } from "@/components/views/vivid/machine/world"
import { segment } from "@/lib/iso-kit/iso-kit"

// About is a living room with what is there outside of work: series, racing,
// football and anime.

const floor = LEVEL.about.z + SLAB

const television = () => {
  const [x, y, w, d, height] = [16, 102, 70, 22, 36]
  const base = floor + 9
  const front = y + d

  return [
    // The cabinet it stands on.
    slab(x - 8, y - 4, w + 18, d + 10, floor, 9, { r: 2 }),
    slab(x, y, w, d, base, height, { r: 4, bevel: 0.8, tone: "hi" }),
    line(
      segment([x + 36, y + 14, base + height], [x + 16, y + 10, base + 66], P) +
        segment(
          [x + 36, y + 14, base + height],
          [x + 60, y + 18, base + 64],
          P
        ),
      "hi"
    ),
    post(x + 36, y + 14, 5, base + height, 2, { steps: 18 }),
    onFront(
      `<path class="iso-bezel" d="${rect({ x0: x + 5, x1: x + 51, z0: base + 5, z1: base + height - 5, r: 5 })}"/><path class="iso-mark" d="${rect({ x0: x + 8, x1: x + 48, z0: base + 8, z1: base + height - 8, r: 4 })}"/><path class="iso-play" d="M${x + 24} ${-(base + 25)}v14l11 -7Z"/>` +
        line(
          rect({
            x0: x + 5,
            x1: x + 51,
            z0: base + 5,
            z1: base + height - 5,
            r: 5,
          }),
          "mid"
        ) +
        `<circle class="iso-face" cx="${x + 60}" cy="${-(base + 27)}" r="4"/><circle class="iso-face" cx="${x + 60}" cy="${-(base + 17)}" r="4"/>` +
        range(3)
          .map((i) => line(`M${x + 56} ${-(base + 11) + i * 3}h8`))
          .join(""),
      front
    ),
  ].join("")
}

// Pointing down to the right.
const car = () => {
  const [x, y] = [92, 130]
  const wheel = (at: number, from: number, r: number) =>
    roller("y", y + from, y + from + 8, x + at, floor + r, r, {
      tone: "hi",
      cap: "",
    })

  return [
    // The rear wing, then what is on the far side.
    slab(x + 2, y + 9, 3, 2, floor + 5, 12, { tone: "lo" }),
    slab(x + 2, y + 23, 3, 2, floor + 5, 12, { tone: "lo" }),
    wheel(14, 0, 7),
    wheel(62, 0, 6),
    slab(x + 8, y + 8, 48, 18, floor + 3, 3, { r: 3, tone: "mid" }),
    slab(x + 8, y + 12, 44, 10, floor + 6, 6, {
      r: 3,
      className: "iso-blue",
      tone: "hi",
    }),
    slab(x + 48, y + 13.5, 34, 7, floor + 5, 4, {
      r: 2,
      className: "iso-blue",
      tone: "hi",
    }),
    slab(x + 10, y + 14, 16, 6, floor + 12, 5, {
      r: 2,
      className: "iso-blue",
    }),
    ball([x + 33, y + 17, floor + 10], 4),
    slab(x, y + 4, 8, 26, floor + 17, 2, { r: 1, tone: "hi" }),
    slab(x + 78, y + 2, 7, 30, floor + 2, 2, { r: 1, tone: "hi" }),
    wheel(14, 26, 7),
    wheel(62, 26, 6),
  ].join("")
}

const trophy = () => {
  const [x, y] = [156, 30]
  const [cx, cy] = at([x, y, floor + 40])
  const ear = (side: 1 | -1) =>
    `<path class="iso-ear" d="M${(cx + side * 10).toFixed(1)} ${(cy - 7).toFixed(1)}c${side * 17} -9 ${side * 17} 17 ${side * -2} 19"/>`

  return [
    slab(x - 14, y - 14, 28, 28, floor, 8, { r: 2, bevel: 0.6 }),
    ear(1),
    ear(-1),
    post(x, y, 8, floor + 8, 3, { tone: "hi" }),
    post(x, y, 3, floor + 11, 9, { steps: 16 }),
    post(x, y, 8, floor + 20, 5, { tone: "mid", steps: 28 }),
    post(x, y, 11, floor + 25, 22, { tone: "hi", steps: 32 }),
    post(x, y, 12.5, floor + 47, 2.5, { tone: "hi", steps: 32 }),
  ].join("")
}

const star = (cx: number, cy: number, r: number) =>
  `M${range(10)
    .map((i) => {
      const angle = (i * Math.PI) / 5 - Math.PI / 2
      const reach = i % 2 ? r * 0.42 : r

      return `${(cx + reach * Math.cos(angle)).toFixed(1)} ${(cy + reach * Math.sin(angle)).toFixed(1)}`
    })
    .join("L")}Z`

const starBall = () => {
  const [x, y, r] = [128, 74, 16]
  const [cx, cy] = at([x, y, floor + 3 + r])

  return [
    post(x, y, 13, floor, 4, { tone: "mid", steps: 32 }),
    ball([x, y, floor + 3], r, {
      className: "iso-blue",
      inner: [
        [-5, -5, 4.6],
        [5.5, -4, 4.6],
        [-4, 6, 4.6],
        [6, 6.5, 4.2],
      ]
        .map(
          ([dx, dy, size]) =>
            `<path class="iso-star" d="${star(cx + dx, cy + dy, size)}"/>`
        )
        .join(""),
    }),
  ].join("")
}

const rug = () =>
  onFloor(
    84,
    124,
    floor,
    `<rect class="iso-pad" width="90" height="48" rx="8"/><rect class="iso-ring" x="5" y="5" width="80" height="38" rx="5"/>`
  )

export const about = () =>
  bay("about", [trophy(), television(), starBall(), rug(), car()].join(""))
