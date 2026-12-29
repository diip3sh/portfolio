import {
  featuredProjects,
  moreProjects,
  playgroundItems,
} from "@/constants/home/selection"
import { homeExperience } from "@/constants/home/experience"
import { portfolioContact } from "@/constants/portfolio/contact"
import { portfolioSocialLinks } from "@/constants/portfolio/social"
import type { Experience, PortfolioProject } from "@/constants/types"
import type { PlaygroundItem } from "@/constants/home/selection"

export type Thing =
  | { kind: "project"; id: string; project: PortfolioProject }
  | { kind: "demo"; id: string; item: PlaygroundItem }
  | { kind: "job"; id: string; job: Experience }
  | { kind: "likes" | "reads" | "thanks"; id: string }

export type Part =
  | { type: "text"; text: string }
  | { type: "name"; text: string }
  | { type: "thing"; text: string; after: string; thing: Thing }
  | { type: "link"; text: string; after: string; href: string }
  | { type: "sound" | "view"; after: string }

// How each demo reads inside the sentence.
const DEMO_WORDS: Record<string, string> = {
  "paper-shred": "a paper shredder",
  "analog-stick": "an analog stick",
  "liquid-glass-blob": "liquid glass",
  "polaroid-stack": "polaroids",
  "scan-document": "a scanner",
  "set-timer": "a timer",
  "card-hover": "a holographic card",
  timezone: "timezones",
}

const text = (value: string): Part => ({ type: "text", text: value })

// "A, B and C" with every item as its own part.
const toList = <T>(
  items: T[],
  toThing: (item: T) => { text: string; thing: Thing },
  end = ""
): Part[] =>
  items.flatMap((item, index): Part[] => {
    const fromEnd = items.length - 1 - index
    const part: Part = {
      type: "thing",
      ...toThing(item),
      after: fromEnd === 0 ? end : fromEnd === 1 ? "" : ",",
    }

    return fromEnd === 1 ? [part, text("and")] : [part]
  })

const [currentJob, ...pastJobs] = homeExperience

const toJob = (job: Experience) => ({
  text: job.company === "Freelance" ? "as a freelancer" : job.company,
  thing: { kind: "job", id: job.company, job } as const,
})

// The whole portfolio, as one text.
export const sentence: Part[] = [
  { type: "name", text: "diip3sh" },
  text("is a design engineer at"),
  { type: "thing", ...toJob(currentJob), after: "" },
  text("who built"),
  ...toList(
    [...featuredProjects, ...moreProjects],
    (project) => ({
      text: project.title,
      thing: { kind: "project", id: project.slug, project },
    }),
    ","
  ),
  text("plays with"),
  ...toList(
    playgroundItems,
    (item) => ({
      text: DEMO_WORDS[item.componentKey] ?? item.title,
      thing: { kind: "demo", id: item.componentKey, item },
    }),
    ","
  ),
  text("worked at"),
  ...toList(
    // "as a freelancer" only reads well at the end of the list.
    pastJobs.toSorted(
      (a, b) =>
        Number(a.company === "Freelance") - Number(b.company === "Freelance")
    ),
    toJob,
    ","
  ),
  text("likes"),
  {
    type: "thing",
    text: "anime and Formula 1",
    after: ",",
    thing: { kind: "likes", id: "likes" },
  },
  text("learns from"),
  {
    type: "thing",
    text: "these",
    after: ",",
    thing: { kind: "reads", id: "reads" },
  },
  text("thanks"),
  {
    type: "thing",
    text: "these people",
    after: "",
    thing: { kind: "thanks", id: "thanks" },
  },
  text("and is open to work. Say hello by"),
  {
    type: "link",
    text: "email",
    after: ",",
    href: `mailto:${portfolioContact.email}`,
  },
  text("on"),
  {
    type: "link",
    text: "a call",
    after: ",",
    href: portfolioContact.bookingHref,
  },
  text("or on"),
  ...portfolioSocialLinks.flatMap(({ label, href }, index, links): Part[] => {
    const fromEnd = links.length - 1 - index
    const link: Part = {
      type: "link",
      text: label === "Twitter/X" ? "X" : label,
      after: fromEnd === 0 ? "." : fromEnd === 1 ? "" : ",",
      href,
    }

    return fromEnd === 1 ? [link, text("and")] : [link]
  }),
  text("Sound is"),
  { type: "sound", after: "." },
  text("Too plain? Go"),
  { type: "view", after: "." },
]
