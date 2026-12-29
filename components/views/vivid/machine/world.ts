import type { Projection } from "@/lib/iso-kit/iso-kit"

// Everything the drawing and the moving parts have to agree on. World units: x
// runs down to the right, y down to the left, z up. The machine is drawn put
// together, and its parts are moved from there.
export const VIEW = { width: 640, height: 780 }

// Seen from the corner, so the near edge is on the middle line of the pattern.
export const P: Projection = {
  origin: [VIEW.width / 2, 488],
  scale: 0.93,
  azimuth: 45,
  elevation: 30,
}

// All parts stand on the same square floor.
export const BODY = { x: 0, y: 0, w: 180, d: 180, r: 8 }
export const SLAB = 12

// Each part is a section of the page, from the top down.
export const PART_IDS = [
  "work",
  "playground",
  "experience",
  "about",
  "contact",
] as const

export type PartId = (typeof PART_IDS)[number]

export const isPartId = (id: string): id is PartId =>
  PART_IDS.some((partId) => partId === id)

// Bottom and height of each part.
export const LEVEL: Record<PartId, { z: number; h: number }> = {
  work: { z: 240, h: 102 },
  playground: { z: 180, h: 60 },
  experience: { z: 120, h: 60 },
  about: { z: 60, h: 60 },
  contact: { z: 0, h: 60 },
}

// How far each part is from its place while the machine is apart, in units of
// the view. The gaps are all the same.
const GAP = 63

export const getOffset = (id: PartId) => (PART_IDS.indexOf(id) - 2) * GAP

// Put together, the machine is drawn larger, from the middle of the view.
export const TOGETHER_SCALE = 1.1
export const PIVOT = { x: VIEW.width / 2, y: VIEW.height / 2 }
