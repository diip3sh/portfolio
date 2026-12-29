import {
  bay,
  group,
  line,
  onFloor,
  onFront,
  post,
  range,
  rect,
  slab,
} from "@/components/views/vivid/machine/shapes"
import { LEVEL, P, SLAB } from "@/components/views/vivid/machine/world"
import { ring } from "@/lib/iso-kit/iso-kit"

// Work is a desk with a screen, and all projects on it.

const floor = LEVEL.work.z + SLAB
const MONITOR = { x: 8, y: 62, w: 164, d: 10, z: floor + 12, h: 86 }
const GLASS = {
  x0: MONITOR.x + 7,
  x1: MONITOR.x + MONITOR.w - 7,
  z0: MONITOR.z + 12,
  z1: MONITOR.z + MONITOR.h - 6,
  r: 3,
}
// What is on the screen is drawn at this size, and scaled to fit.
const WIDTH = 166
const HEIGHT = 71

// What each project is about, around the middle of its tile.
const GLYPHS: Record<string, string> = {
  // A 3D model.
  thrine: "M0 -7l6 3.5v7l-6 3.5l-6 -3.5v-7ZM-6 -3.5l6 3.5l6 -3.5M0 0v7",
  // Corners inside corners.
  "tailwindcss-concentric":
    "M-7 7v-7a7 7 0 0 1 7 -7h7M-3.5 7v-6a4.5 4.5 0 0 1 4.5 -4.5h6M0 7v-4.5a2.5 2.5 0 0 1 2.5 -2.5h4.5",
  // A spring that settles.
  feel: "M-10 6c2.5 -17 5 -17 7 -4s3.5 5 5 -1s3 2 8 0",
  // A planet and its path.
  orbit:
    "M3 0a3 3 0 1 0 -6 0a3 3 0 1 0 6 0M9 -3c1.6 2.6 -1.5 5.6 -6 7.2c-4.8 1.7 -10.4 1.4 -12 -1.2c-1.6 -2.6 1.5 -5.6 6 -7.2",
  // A fingerprint.
  tasteprint:
    "M-5 5.5c-1.3 -3 -1.3 -6 -.3 -8.5a5.6 5.6 0 0 1 10.6 1.2c.4 2.8 .1 5 -.6 7M-2.3 6.5c-.9 -4 -1 -8.6 1.2 -9.2c2.2 -.6 3.6 1.2 3.6 3.2c0 2.2 -.1 4.2 -.6 6M.3 .3c.2 2.2 .2 4.2 0 6.4",
  // A frame with handles.
  canvas:
    "M-6 -4.5h12v9h-12ZM-7.5 -6h3v3h-3ZM4.5 -6h3v3h-3ZM-7.5 3h3v3h-3ZM4.5 3h3v3h-3Z",
  // Layers.
  exploded: "M0 -7l8 3l-8 3l-8 -3ZM-8 .2l8 3l8 -3M-8 4.2l8 3l8 -3",
  // A demo to play.
  playthrou: "M7 0a7 7 0 1 0 -14 0a7 7 0 1 0 14 0M-2 -3.6l5.6 3.6l-5.6 3.6Z",
  code: "M-4 -5l-5 5l5 5M4 -5l5 5l-5 5M1.6 -6.5l-3.2 13",
}

const block = (
  x: number,
  y: number,
  w: number,
  h: number,
  delay: number,
  className = "",
  r = 1.6
) =>
  `<rect class="ui ${className}" x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" style="--at:${delay}ms"/>`

type Names = readonly { id: string; label: string }[]

// At rest it shows the projects. Put together, a page lays itself out and a
// pointer uses it. While a section is pointed at, it shows the name.
const screen = (projects: readonly string[], names: Names) =>
  group(
    `translate(${GLASS.x0} ${-GLASS.z1}) scale(${((GLASS.x1 - GLASS.x0) / WIDTH).toFixed(4)} ${((GLASS.z1 - GLASS.z0) / HEIGHT).toFixed(4)})`,
    [
      `<rect class="glass" width="${WIDTH}" height="${HEIGHT}"/>`,
      `<g class="screen-rest">${projects
        .slice(0, 9)
        .map((slug, i) => {
          const [x, y] = [5 + (i % 3) * 53, 4 + Math.floor(i / 3) * 21.7]

          return `<g class="tile" transform="translate(${x} ${y.toFixed(1)})"><rect width="50" height="19.6" rx="2"/><path d="${GLYPHS[slug] ?? "M-6 -3h12M-6 0h12M-6 3h7"}" transform="translate(25 9.8)"/></g>`
        })
        .join("")}</g>`,
      `<g class="screen-on">`,
      `<rect class="screen-light" width="${WIDTH}" height="${HEIGHT}"/>`,
      `<g class="page">`,
      block(10, 7, WIDTH - 20, HEIGHT - 14, 0, "ui-page", 3),
      ...[0, 1, 2].map((i) =>
        block(15 + i * 5, 10.5, 3, 3, 120 + i * 40, "ui-ink", 1.5)
      ),
      block(16, 19, 54, 6.4, 300, "ui-ink"),
      block(16, 28.4, 42, 6.4, 380, "ui-ink"),
      block(16, 39, 48, 2.6, 460, "ui-soft", 1.3),
      block(16, 44, 38, 2.6, 520, "ui-soft", 1.3),
      block(16, 51, 26, 7, 640, "ui-button", 3.5),
      block(80, 19, 70, 22.4, 760, "ui-mark"),
      block(80, 44.4, 33.5, 13.6, 860, "ui-soft"),
      block(116.5, 44.4, 33.5, 13.6, 960, "ui-soft"),
      `<path class="ui-pointer" d="M0 0V9.6L2.6 7.2L4.5 11.2L6.4 10.3L4.6 6.5H8Z"/>`,
      `</g>`,
      `</g>`,
      names
        .map(
          ({ id, label }) =>
            `<g class="screen-name" data-name="${id}"><rect class="screen-light" width="${WIDTH}" height="${HEIGHT}"/><text x="13" y="${HEIGHT - 27}">${label}</text><path d="M15 ${HEIGHT - 17}h${WIDTH - 44}m-6 -4.5l6 4.5l-6 4.5"/></g>`
        )
        .join(""),
    ].join("")
  )

const monitor = (projects: readonly string[], names: Names) => {
  const { x, y, w, d, z, h } = MONITOR
  const front = y + d

  return [
    slab(x + w / 2 - 28, y - 12, 56, 34, floor, 3, { r: 5 }),
    slab(x + w / 2 - 9, y - 2, 18, 8, floor + 3, 16, { r: 1 }),
    slab(x, y, w, d, z, h, { r: 2, bevel: 0.8, tone: "hi" }),
    onFront(screen(projects, names), front),
    onFront(
      line(rect(GLASS), "mid") +
        `<circle class="iso-led" cx="${x + w / 2}" cy="${-(z + 6)}" r="1.8"/>`,
      front
    ),
  ].join("")
}

const keyboard = () => {
  const [x, y] = [20, 108]
  const keys = [13, 13, 12, 5].flatMap((count, row) =>
    range(count).map((i) => {
      const width = 86 / count

      return `<rect class="${(row === 0 && i === 0) || (row === 2 && i === 11) ? "iso-mark" : "iso-face"}" x="${(5 + i * width).toFixed(1)}" y="${5 + row * 7}" width="${(width - 1.4).toFixed(1)}" height="5.4" rx="1.2"/>`
    })
  )

  return [
    slab(x, y, 96, 37, floor, 5, { r: 4, tone: "hi" }),
    onFloor(x, y, floor + 5, keys.join("")),
  ].join("")
}

export const work = (projects: readonly string[], names: Names) =>
  bay(
    "work",
    [
      monitor(projects, names),
      keyboard(),
      slab(128, 112, 17, 27, floor, 6, { r: 8, tone: "hi" }),
      onFloor(128, 112, floor + 6, `<path class="iso-line" d="M8.5 3v7"/>`),
      // Coffee, and a notebook.
      post(158, 90, 9, floor, 16, { tone: "hi", steps: 28 }),
      line(ring(158, 90, 6.6, floor + 16, P, 28)),
      slab(118, 150, 44, 22, floor, 4, { r: 2, className: "iso-blue" }),
      onFloor(
        118,
        150,
        floor + 4,
        `<rect class="iso-label" x="8" y="6" width="20" height="8" rx="1"/>`
      ),
    ].join(""),
    { hasWalls: false }
  )
