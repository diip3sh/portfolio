import { featuredProjects, moreProjects } from "@/constants/home/selection"
import type { PortfolioProject } from "@/constants/types"

// Where everything lies on the table, in pixels.
export const TABLE = { width: 3600, height: 2900 }

export type Spot = { x: number; y: number; width: number }

export type ProjectSpot = Spot & {
  // Cuts empty space off a picture. Its own shape otherwise.
  height?: number
}

const PROJECT_SPOTS: Record<string, ProjectSpot> = {
  thrine: { x: 1330, y: 640, width: 940 },
  "tailwindcss-concentric": { x: 2330, y: 1150, width: 380 },
  feel: { x: 540, y: 800, width: 720 },
  orbit: { x: 240, y: 1400, width: 780, height: 490 },
  tasteprint: { x: 2800, y: 1330, width: 700 },
  canvas: { x: 720, y: 2010, width: 300 },
  exploded: { x: 2800, y: 790, width: 660 },
  playthrou: { x: 1870, y: 1800, width: 400 },
  code: { x: 60, y: 2010, width: 600 },
}

export const projectSpots: { project: PortfolioProject; spot: ProjectSpot }[] =
  [...featuredProjects, ...moreProjects].map((project) => ({
    project,
    spot: PROJECT_SPOTS[project.slug],
  }))

export const DEMO_SPOTS: Record<string, Spot> = {
  "paper-shred": { x: 1440, y: 1760, width: 360 },
  "analog-stick": { x: 2330, y: 1720, width: 360 },
  "liquid-glass-blob": { x: 960, y: 100, width: 360 },
  "polaroid-stack": { x: 1040, y: 1960, width: 400 },
  "scan-document": { x: 560, y: 230, width: 360 },
  "set-timer": { x: 1390, y: 90, width: 400 },
  "card-hover": { x: 1860, y: 30, width: 420 },
  timezone: { x: 2420, y: 180, width: 720 },
}

export const HOBBY_SPOTS: Record<string, Spot> = {
  "Dragon Ball Z": { x: 290, y: 760, width: 210 },
  "One Piece": { x: 60, y: 1060, width: 240 },
  "Formula 1": { x: 2480, y: 2400, width: 300 },
  "The Boys": { x: 3240, y: 420, width: 260 },
  Netflix: { x: 2590, y: 2540, width: 80 },
  "Breaking Bad": { x: 80, y: 480, width: 260 },
}

export const PRESETS_SPOT: Spot = { x: 1080, y: 1310, width: 240 }
export const NAME_SPOT = { x: 1365, y: 1290 }
export const JOBS_SPOT: Spot = { x: 2860, y: 1960, width: 640 }
export const READS_SPOT: Spot = { x: 60, y: 2500, width: 480 }
export const THANKS_SPOT: Spot = { x: 1440, y: 2750, width: 1000 }
export const HELLO_SPOT = { x: 1440, y: 2470 }
