import { describe, expect, it } from "vitest"

import {
  featuredProjects,
  getNextProject,
  moreProjects,
  playgroundItems,
} from "@/constants/home/selection"
import { portfolioProjects } from "@/constants/portfolio/projects"

describe("home selection", () => {
  it("lists every project exactly once", () => {
    const listed = [...featuredProjects, ...moreProjects].map(
      ({ slug }) => slug
    )
    expect(listed.toSorted()).toEqual(
      portfolioProjects.map(({ slug }) => slug).toSorted()
    )
  })

  it("lists eight different demos", () => {
    expect(new Set(playgroundItems.map((item) => item.componentKey)).size).toBe(
      8
    )
  })

  it("links every project to a next one and loops at the end", () => {
    const visited = new Set<string>()
    let slug = featuredProjects[0].slug

    while (!visited.has(slug)) {
      visited.add(slug)
      slug = getNextProject(slug).slug
    }

    expect(slug).toBe(featuredProjects[0].slug)
    expect(visited.size).toBe(portfolioProjects.length)
  })
})
