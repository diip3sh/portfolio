import { about } from "@/components/views/vivid/machine/about"
import { compact } from "@/components/views/vivid/machine/compact"
import { contact } from "@/components/views/vivid/machine/contact"
import { experience } from "@/components/views/vivid/machine/experience"
import { playground } from "@/components/views/vivid/machine/playground"
import { work } from "@/components/views/vivid/machine/work"
import type { PartId } from "@/components/views/vivid/machine/world"
import { homeExperience } from "@/constants/home/experience"
import { homeSections } from "@/constants/home/sections"
import { featuredProjects, moreProjects } from "@/constants/home/selection"

type Part = { id: PartId; markup: string }

const projects = [...featuredProjects, ...moreProjects].map(({ slug }) => slug)

// In the order they are painted: from the bottom up.
export const PARTS: Part[] = [
  { id: "contact", markup: compact(contact()) },
  { id: "about", markup: compact(about()) },
  { id: "experience", markup: compact(experience(homeExperience)) },
  { id: "playground", markup: compact(playground()) },
  { id: "work", markup: compact(work(projects, homeSections)) },
]
