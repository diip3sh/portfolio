import type { PortfolioProject, ProjectMedia } from "@/constants/types"

export type Cover = {
  type: "image" | "video"
  src: string
  poster?: string
  alt: string
  width: number
  height: number
  // The colour around the picture, for when it does not fill its box.
  ground?: string
  // The colour of a tall picture's own edge, to fill a wide box beside it.
  backdrop?: string
}

type Pick = {
  index: number
  width: number
  height: number
  ground?: string
  backdrop?: string
}

// The picture that shows a project best, and its real size.
const PICKS: Record<string, Pick> = {
  thrine: { index: 0, width: 3420, height: 2064 },
  "tailwindcss-concentric": {
    index: 0,
    width: 1080,
    height: 1350,
    backdrop: "#0a0a0a",
  },
  feel: { index: 0, width: 1920, height: 1080, ground: "#fafaf7" },
  orbit: { index: 0, width: 1600, height: 2000, backdrop: "#0e0e10" },
  tasteprint: { index: 0, width: 1920, height: 1080, ground: "#121212" },
  canvas: { index: 1, width: 866, height: 1815, backdrop: "#161616" },
  exploded: { index: 0, width: 2160, height: 1350, ground: "#000000" },
  playthrou: { index: 0, width: 600, height: 600, backdrop: "#0d0d0d" },
  code: { index: 0, width: 3420, height: 2143, ground: "#1a1a1a" },
}

export const getCover = (project: PortfolioProject): Cover => {
  const pick = PICKS[project.slug]
  const media = project.media[pick?.index ?? 0]

  if (!pick || !media || media.type === "placeholder") {
    throw new Error(`No cover for project: ${project.slug}`)
  }

  return {
    type: media.type,
    src: media.src,
    poster: media.type === "video" ? media.poster : undefined,
    alt: media.alt,
    width: pick.width,
    height: pick.height,
    ground: pick.ground,
    backdrop: pick.backdrop,
  }
}

// Any other picture of a project, as a cover.
export const toCover = (media: ProjectMedia): Cover | undefined =>
  media.type === "placeholder"
    ? undefined
    : {
        type: media.type,
        src: media.src,
        poster: media.type === "video" ? media.poster : undefined,
        alt: media.alt,
        width: media.width ?? 1600,
        height: media.height ?? 1000,
      }
