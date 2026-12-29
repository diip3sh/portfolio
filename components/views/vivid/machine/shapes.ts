import {
  cylinder,
  iso,
  lineSvg,
  pathOf,
  roundedPlan,
  sideMatrix,
  slabOf,
  solidSvg,
  topMatrix,
} from "@/lib/iso-kit/iso-kit"
import {
  BODY,
  LEVEL,
  P,
  PART_IDS,
  SLAB,
  type PartId,
} from "@/components/views/vivid/machine/world"

type Point3 = [number, number, number]
type Rect = { x0: number; x1: number; z0: number; z1: number; r: number }

export const at = (point: Point3) => iso(point, P)
export const face = (points: Point3[]) => pathOf(points.map(at), true)
export const shade = (level: number, d: string) =>
  `<path class="iso-shade" data-shade="${level}" d="${d}"/>`
export const top = (d: string) => `<path class="iso-top" d="${d}"/>`
export const group = (transform: string, body: string, className = "") =>
  `<g transform="${transform}"${className ? ` class="${className}"` : ""}>${body}</g>`

// Planes to draw on. On the front: x across and -z down. On the right side: -y
// across and -z down.
export const onFront = (body: string, y = BODY.d) =>
  group(sideMatrix([0, y], 0, P, "left"), body)
export const onSide = (body: string, x = BODY.w) =>
  group(sideMatrix([x, 0], 0, P, "right"), body)
export const onFloor = (x: number, y: number, z: number, body: string) =>
  group(topMatrix([x, y], z, P), body)

export const rect = ({ x0, x1, z0, z1, r }: Rect, steps = 5) =>
  pathOf(
    roundedPlan({ x: x0, y: z0, w: x1 - x0, d: z1 - z0, r }, steps).map(
      ([u, z]) => [u, -z]
    ),
    true
  )

export const slab = (
  x: number,
  y: number,
  w: number,
  d: number,
  z: number,
  h: number,
  { r = 1.5, tone = "mid", bevel = 0, className = "", inner = "" } = {}
) =>
  solidSvg(slabOf({ x, y, w, d, r }, z, h, P, 3, bevel), {
    tone: tone as "hi" | "mid" | "lo",
    className: className || undefined,
    inner,
  })

// A cylinder lying along x or y, with the end that faces the viewer.
export const roller = (
  axis: "x" | "y",
  from: number,
  to: number,
  across: number,
  z: number,
  r: number,
  { tone = "mid", steps = 28, className = "", cap = "" } = {}
) => {
  const point = (along: number, angle: number, radius = r): Point3 => {
    const side = across + radius * Math.cos(angle)
    const height = z + radius * Math.sin(angle)

    return axis === "x" ? [along, side, height] : [side, along, height]
  }
  const angles = Array.from(
    { length: steps },
    (_, i) => (i / steps) * Math.PI * 2
  )
  const ends = [from, to].map((along) => angles.map((a) => at(point(along, a))))
  // Which way the viewer is, across the axis.
  const azimuth = ((P.azimuth ?? 45) * Math.PI) / 180
  const elevation = ((P.elevation ?? 30) * Math.PI) / 180
  const toward =
    (axis === "x" ? Math.sin(azimuth) : Math.cos(azimuth)) * Math.cos(elevation)
  const up = Math.sin(elevation)
  const levels: string[] = ["", "", "", ""]
  let silhouette = ""
  const isVisible = (a: number) => Math.cos(a) * toward + Math.sin(a) * up > 0

  angles.forEach((a, i) => {
    const next = angles[(i + 1) % steps] + (i + 1 === steps ? Math.PI * 2 : 0)
    const middle = (a + next) / 2

    if (isVisible(middle)) {
      const light =
        Math.sin(middle) * 0.75 +
        (axis === "x" ? Math.cos(middle) * 0.4 : -Math.cos(middle) * 0.5)
      const level = Math.max(0, Math.min(3, Math.floor((light + 0.75) * 2.3)))

      levels[level] += face([
        point(from, a),
        point(to, a),
        point(to, next),
        point(from, next),
      ])
    }

    if (isVisible(middle) !== isVisible(middle - (Math.PI * 2) / steps)) {
      silhouette += pathOf([at(point(from, a)), at(point(to, a))])
    }
  })

  const isFar = (a: number) => isVisible(a)
  const farArc = angles.filter(isFar)
  // Start the arc where the visible half starts, so it is drawn in one stroke.
  const start = farArc.findIndex((a, i) => i > 0 && a - farArc[i - 1] > 0.5)
  const arc =
    start > 0 ? [...farArc.slice(start), ...farArc.slice(0, start)] : farArc

  return `<g class="iso-solid ${className}">${shade(2, pathOf(ends[0], true) + pathOf(ends[1], true))}${levels
    .map((d, level) => (d ? shade(level, d) : ""))
    .join(
      ""
    )}${lineSvg(silhouette + pathOf(arc.map((a) => at(point(from, a)))), { tone: tone as "mid" })}<path class="iso-shade" data-shade="${axis === "x" ? 1 : 3}" d="${pathOf(ends[1], true)}"/>${lineSvg(pathOf(ends[1], true), { tone: tone as "mid" })}${cap}</g>`
}

// A floor with two walls at the back. The part above rests on the walls.
export const bay = (
  id: PartId,
  contents: string,
  { hasWalls = true, onWalls = "" } = {}
) => {
  const { z, h } = LEVEL[id]
  const middle = z + SLAB / 2
  const wall = { h: h - SLAB, thick: 5 }

  return [
    solidSvg(slabOf(BODY, z, SLAB, P, 8, 1), { tone: "hi", crease: "lo" }),
    // The edge of the floor: a light for each part from the top, and vents.
    onFront(
      range(PART_IDS.indexOf(id) + 1)
        .map(
          (i) =>
            `<circle class="iso-led" cx="${16 + i * 8}" cy="${-middle}" r="1.9"/>`
        )
        .join("") + vents(BODY.w - 62, 9, 5.6, z + 3, z + SLAB - 3)
    ),
    onSide(
      hole(
        rect(
          { x0: -BODY.d + 14, x1: -BODY.d + 58, z0: z + 4, z1: z + 8, r: 2 },
          4
        )
      ) +
        [-26, -16]
          .map(
            (x) =>
              `<circle class="iso-face" cx="${x}" cy="${-middle}" r="2.6"/>`
          )
          .join("")
    ),
    hasWalls
      ? [
          slab(3, 3, BODY.w - 6, wall.thick, z + SLAB, wall.h, { r: 1 }),
          slab(3, 3, wall.thick, BODY.d - 6, z + SLAB, wall.h, { r: 1 }),
          onWalls,
        ].join("")
      : "",
    contents,
  ].join("")
}

export const range = (count: number) =>
  Array.from({ length: count }, (_, i) => i)

export const post = (
  x: number,
  y: number,
  r: number,
  z: number,
  h: number,
  { tone = "mid", steps = 24, bevel = 0, className = "" } = {}
) =>
  solidSvg(cylinder(x, y, r, z, h, P, steps, bevel), {
    tone: tone as "mid",
    className: className || undefined,
  })

export const line = (d: string, tone = "lo") =>
  lineSvg(d, { tone: tone as "hi" | "mid" | "lo" | "faint" })

export const hole = (d: string) => `<path class="iso-hole" d="${d}"/>`

export const vents = (
  from: number,
  count: number,
  gap: number,
  z0: number,
  z1: number
) =>
  range(count)
    .map((i) =>
      hole(
        rect(
          { x0: from + i * gap, x1: from + i * gap + 1.8, z0, z1, r: 0.9 },
          3
        )
      )
    )
    .join("")

export const circle = (r: number, x = 0, y = 0) =>
  `M${(x + r).toFixed(2)} ${y.toFixed(2)}A${r} ${r} 0 1 1 ${(x - r).toFixed(2)} ${y.toFixed(2)}A${r} ${r} 0 1 1 ${(x + r).toFixed(2)} ${y.toFixed(2)}Z`

// A ball is a circle from every side, with a crescent of shade on it.
export const ball = (
  [x, y, z]: [number, number, number],
  r: number,
  { className = "", inner = "" } = {}
) => {
  const [cx, cy] = at([x, y, z + r])
  const point = (degrees: number) => {
    const angle = (degrees * Math.PI) / 180

    return `${(cx + r * Math.cos(angle)).toFixed(1)} ${(cy + r * Math.sin(angle)).toFixed(1)}`
  }

  return `<g class="iso-ball ${className}"><circle class="iso-ball-fill" cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="${r}"/><path class="iso-ball-shade" d="M${point(-45)}A${r} ${r} 0 0 1 ${point(150)}A${r * 1.2} ${r * 1.2} 0 0 0 ${point(-45)}Z"/>${inner}<circle class="iso-ball-edge" cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="${r}"/></g>`
}
