import {
  portfolioProjects,
  portfolioShowcaseComponents,
} from "@/constants/portfolio/projects"
import type { PortfolioProject } from "@/constants/types"

// What the home pages show, and in which order. Both views read from here.
const FEATURED_SLUGS = [
  "thrine",
  "tailwindcss-concentric",
  "feel",
  "orbit",
  "tasteprint",
  "canvas",
]

const MORE_SLUGS = ["exploded", "playthrou", "code"]

const PLAYGROUND_KEYS = [
  "paper-shred",
  "analog-stick",
  "liquid-glass-blob",
  "polaroid-stack",
  "scan-document",
  "set-timer",
  "card-hover",
  "timezone",
]

const findProject = (slug: string) => {
  const project = portfolioProjects.find((item) => item.slug === slug)

  if (!project) {
    throw new Error(`Unknown project in home selection: ${slug}`)
  }

  return project
}

export const featuredProjects = FEATURED_SLUGS.map(findProject)
export const moreProjects = MORE_SLUGS.map(findProject)

export type PlaygroundItem = {
  title: string
  componentKey: string
}

export const playgroundItems: PlaygroundItem[] = PLAYGROUND_KEYS.map((key) => {
  const item = portfolioShowcaseComponents.find(
    ({ media }) => media.type === "component" && media.componentKey === key
  )

  if (!item) {
    throw new Error(`Unknown demo in home selection: ${key}`)
  }

  return { title: item.title, componentKey: key }
})

export const getNextProject = (slug: string): PortfolioProject => {
  const projects = [...featuredProjects, ...moreProjects]
  const index = projects.findIndex((project) => project.slug === slug)

  return projects[(index + 1) % projects.length]
}
