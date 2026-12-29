import Image from "next/image"
import type { ReactNode } from "react"

import { ExternalLink } from "@/components/external-link"
import { SiteLink } from "@/components/site-link"
import { CoverMedia } from "@/components/views/media/cover-media"
import { getCover } from "@/components/views/media/covers"
import { LiveDemo } from "@/components/views/media/live-demo"
import type { Thing } from "@/components/views/boring/variants/sentence-text"
import {
  FooterBuildStack,
  footerInspirations,
  sourceCodeHref,
} from "@/constants/home/footer"
import { homeHobbies } from "@/constants/home/hobbies"
import { homeVault } from "@/constants/home/vault"
import { getProjectHref } from "@/lib/views"

type NoteProps = {
  children: ReactNode
}

const Note = ({ children }: NoteProps) => (
  <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 pt-3 text-[15px] leading-snug tracking-normal">
    {children}
  </div>
)

type ThingPanelProps = {
  thing: Thing
}

// What opens inside the sentence when a name is picked.
export const ThingPanel = ({ thing }: ThingPanelProps) => {
  switch (thing.kind) {
    case "project": {
      const { project } = thing

      return (
        <>
          <CoverMedia
            cover={getCover(project)}
            sizes="(min-width: 768px) 50vw, 100vw"
            className="min-h-0 w-full flex-1 object-cover"
          />
          <Note>
            <p className="max-w-[48ch] text-pretty">
              {project.summary}
              {project.proof && (
                <span className="text-muted-foreground"> {project.proof}.</span>
              )}
            </p>
            <p className="flex gap-4">
              <SiteLink href={getProjectHref("boring", project.slug)}>
                Read more
              </SiteLink>
              {project.link && (
                <ExternalLink href={project.link}>Open it</ExternalLink>
              )}
            </p>
          </Note>
        </>
      )
    }
    case "demo":
      return (
        <LiveDemo
          componentKey={thing.item.componentKey}
          className="min-h-0 flex-1 bg-muted"
        />
      )
    case "job":
      return (
        <div className="flex min-h-0 flex-1 flex-col justify-between gap-4 overflow-y-auto bg-foreground p-5 tracking-normal text-background md:p-6">
          <p className="text-[15px]">{thing.job.dates}</p>
          <div>
            <p className="text-2xl leading-tight font-medium tracking-tight text-balance md:text-3xl">
              {thing.job.result}
            </p>
            <p className="mt-3 text-[15px]">{thing.job.position}</p>
          </div>
        </div>
      )
    case "likes":
      return (
        <ul className="grid min-h-0 flex-1 grid-cols-3 gap-6 overflow-hidden bg-white p-6">
          {homeHobbies
            .flatMap((hobby) => hobby.media)
            .map((media) => (
              <li key={media.src} className="relative min-h-0">
                <Image
                  src={media.src}
                  alt={media.alt}
                  fill
                  sizes="240px"
                  quality={95}
                  className="object-contain"
                />
              </li>
            ))}
        </ul>
      )
    case "reads":
      return (
        <ul className="flex min-h-0 flex-1 flex-col justify-between gap-2 overflow-y-auto bg-muted p-5 text-lg leading-snug tracking-tight md:p-6 md:text-xl">
          {homeVault.map((item) => (
            <li key={item.link}>
              <ExternalLink href={item.link}>{item.title}</ExternalLink>{" "}
              <span className="text-muted-foreground">by {item.by}</span>
            </li>
          ))}
        </ul>
      )
    case "thanks":
      return (
        <ul className="flex min-h-0 flex-1 flex-col justify-between gap-2 overflow-y-auto bg-muted p-5 text-lg leading-snug tracking-tight md:p-6 md:text-xl">
          {[
            ...footerInspirations,
            ...FooterBuildStack,
            { name: "Source code of this site", href: sourceCodeHref },
          ].map((item) => (
            <li key={item.href}>
              <ExternalLink href={item.href}>{item.name}</ExternalLink>
            </li>
          ))}
        </ul>
      )
  }
}
