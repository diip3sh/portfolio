"use client"

import {
  useId,
  useRef,
  useState,
  type KeyboardEvent,
  type ReactNode,
} from "react"

import { ExternalLink } from "@/components/external-link"
import { SiteLink } from "@/components/site-link"
import { useSound } from "@/components/site-sound"
import { ViewSwitch } from "@/components/view-switch"
import { CoverMedia } from "@/components/views/media/cover-media"
import { getCover } from "@/components/views/media/covers"
import { LiveDemo } from "@/components/views/media/live-demo"
import { homeExperience } from "@/constants/home/experience"
import { homeIntro } from "@/constants/home/intro"
import {
  featuredProjects,
  moreProjects,
  playgroundItems,
} from "@/constants/home/selection"
import { homeVault } from "@/constants/home/vault"
import { portfolioContact } from "@/constants/portfolio/contact"
import { portfolioSocialLinks } from "@/constants/portfolio/social"
import type { PortfolioProject } from "@/constants/types"
import { cn } from "@/lib/utils"
import { getProjectHref } from "@/lib/views"

// How much of a closed strip shows.
const SPINE =
  "landscape:w-[clamp(30px,3.7vw,60px)] portrait:h-[clamp(28px,4.7svh,56px)]"

const PAGE =
  "flex size-full flex-col justify-between gap-6 overflow-y-auto p-5 md:p-8 landscape:ps-[calc(clamp(30px,3.7vw,60px)+1rem)] portrait:pt-[calc(clamp(28px,4.7svh,56px)+0.5rem)]"

const BIG =
  "text-[clamp(1.75rem,3.4vw,3.75rem)] leading-[1.02] font-medium tracking-[-0.04em]"

const Me = () => {
  const { isEnabled, toggle } = useSound()

  return (
    <div className={PAGE}>
      <h1 className="text-[clamp(4.5rem,15vw,17rem)] leading-[0.8] font-medium tracking-[-0.065em]">
        {homeIntro.name}
      </h1>
      <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-4">
        <p className="max-w-[26ch] text-xl leading-tight tracking-tight text-pretty md:text-3xl">
          {homeIntro.tagline}
        </p>
        <div className="flex items-center gap-5 text-sm">
          <button
            type="button"
            aria-label="Sound effects"
            aria-pressed={isEnabled}
            onClick={toggle}
            className="cursor-pointer py-2"
          >
            Sound {isEnabled ? "on" : "off"}
          </button>
          <ViewSwitch />
        </div>
      </div>
    </div>
  )
}

type ProjectPageProps = {
  project: PortfolioProject
  isOpen: boolean
}

const ProjectStrip = ({ project, isOpen }: ProjectPageProps) => {
  const cover = getCover(project)
  // Wide pictures would lose too much to fill an open strip.
  const isWhole = isOpen && Boolean(cover.ground)

  return (
    <>
      <CoverMedia
        cover={cover}
        sizes="(min-width: 768px) 60vw, 100vw"
        isDecorative
        isPlaying={isOpen}
        className={cn(
          "absolute inset-0 size-full",
          isWhole ? "object-contain object-[50%_38%]" : "object-cover"
        )}
        style={{ backgroundColor: cover.ground }}
      />
      <div
        inert={!isOpen}
        className={cn(
          "absolute inset-x-0 bottom-0 flex flex-wrap items-end justify-between gap-x-8 gap-y-3 bg-background p-4 transition-opacity md:p-6 landscape:ps-[calc(clamp(30px,3.7vw,60px)+1rem)]",
          isOpen
            ? "opacity-100 delay-300 duration-300"
            : "opacity-0 duration-100"
        )}
      >
        <p className="max-w-[34ch] text-lg leading-tight tracking-tight text-pretty md:text-2xl">
          {project.summary}{" "}
          {project.proof && (
            <span className="text-muted-foreground">{project.proof}.</span>
          )}
        </p>
        <p className="flex gap-5">
          <SiteLink href={getProjectHref("boring", project.slug)}>
            Read more
          </SiteLink>
          {project.link && (
            <ExternalLink href={project.link}>Open it</ExternalLink>
          )}
        </p>
      </div>
    </>
  )
}

type DemosProps = {
  isOpen: boolean
}

const Demos = ({ isOpen }: DemosProps) => {
  const [current, setCurrent] = useState(playgroundItems[0])

  return (
    <div className={cn(PAGE, "text-black")}>
      <ul className="flex flex-wrap gap-x-4 gap-y-1 text-lg tracking-tight md:text-2xl">
        {playgroundItems.map((item) => (
          <li key={item.componentKey}>
            <button
              type="button"
              aria-pressed={item === current}
              data-ruido="select"
              onClick={() => setCurrent(item)}
              className={cn(
                "cursor-pointer py-0.5 underline-offset-4 hover:underline",
                item === current ? "underline" : "opacity-60"
              )}
            >
              {item.title}
            </button>
          </li>
        ))}
      </ul>
      {isOpen && (
        <LiveDemo
          key={current.componentKey}
          componentKey={current.componentKey}
          className="min-h-0 flex-1 bg-background text-foreground"
        />
      )}
    </div>
  )
}

const Jobs = () => (
  <ul className={PAGE}>
    {homeExperience.map((job) => (
      <li key={job.company}>
        <h3 className={BIG}>{job.company}</h3>
        <p className="mt-1 max-w-[60ch] text-pretty text-muted-foreground">
          {job.dates}. {job.position}. {job.result}
        </p>
      </li>
    ))}
  </ul>
)

const Reads = () => (
  <ul className={PAGE}>
    {homeVault.map((item) => (
      <li key={item.link}>
        <ExternalLink
          href={item.link}
          className="text-xl tracking-tight no-underline hover:underline md:text-3xl"
        >
          {item.title}
        </ExternalLink>
        <p className="opacity-60">{item.by}</p>
      </li>
    ))}
  </ul>
)

const Hello = () => (
  <ul className={cn(PAGE, "justify-end gap-1")}>
    {[
      { label: "Email", href: `mailto:${portfolioContact.email}` },
      { label: "Book a call", href: portfolioContact.bookingHref },
      ...portfolioSocialLinks,
    ].map((link) => (
      <li key={link.href}>
        <ExternalLink
          href={link.href}
          className="text-[clamp(2.5rem,7vw,7.5rem)] leading-[0.95] font-medium tracking-[-0.055em] no-underline hover:underline"
        >
          {link.label}
        </ExternalLink>
      </li>
    ))}
  </ul>
)

type Strip = {
  id: string
  title: string
  className?: string
  isPicture?: boolean
  render: (isOpen: boolean) => ReactNode
}

const strips: Strip[] = [
  { id: "me", title: homeIntro.role, render: () => <Me /> },
  ...[...featuredProjects, ...moreProjects].map((project) => ({
    id: project.slug,
    title: project.title,
    isPicture: true,
    render: (isOpen: boolean) => (
      <ProjectStrip project={project} isOpen={isOpen} />
    ),
  })),
  {
    id: "demos",
    title: "Demos",
    className: "bg-primary text-black",
    render: (isOpen) => <Demos isOpen={isOpen} />,
  },
  { id: "jobs", title: "Jobs", className: "bg-muted", render: () => <Jobs /> },
  { id: "reads", title: "Worth your time", render: () => <Reads /> },
  {
    id: "hello",
    title: "Say hello",
    className: "bg-foreground text-background",
    render: () => <Hello />,
  },
]

// The screen is a shelf: every strip is a spine, and one of them is open.
export const ShelfVariant = () => {
  const id = useId()
  const shelfRef = useRef<HTMLElement>(null)
  const [openId, setOpenId] = useState(strips[0].id)

  const handleKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
    const step = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[
      event.key
    ]

    if (!step) {
      return
    }

    event.preventDefault()

    const buttons = [
      ...(shelfRef.current?.querySelectorAll<HTMLButtonElement>(
        "[data-spine]"
      ) ?? []),
    ]
    const index = buttons.indexOf(event.currentTarget) + step
    const next = buttons[index]

    if (next) {
      next.focus({ preventScroll: true })
      setOpenId(strips[index].id)
    }
  }

  return (
    <main
      ref={shelfRef}
      className="flex h-full overflow-hidden bg-background portrait:flex-col"
    >
      {strips.map((strip) => {
        const isOpen = strip.id === openId

        return (
          <section
            key={strip.id}
            aria-labelledby={`${id}-${strip.id}`}
            className={cn(
              "group relative isolate min-h-0 min-w-0 overflow-hidden transition-[flex-grow,flex-basis] duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] motion-reduce:transition-none portrait:border-t landscape:border-s",
              isOpen
                ? "grow basis-0"
                : "grow-0 portrait:basis-[clamp(28px,4.7svh,56px)] landscape:basis-[clamp(30px,3.7vw,60px)] landscape:hover:basis-[clamp(44px,6vw,100px)]",
              strip.className
            )}
          >
            <div
              id={`${id}-${strip.id}-page`}
              inert={!isOpen}
              className={cn(
                "absolute inset-0 transition-opacity",
                strip.isPicture || isOpen
                  ? "opacity-100"
                  : "opacity-0 duration-100",
                !strip.isPicture && isOpen && "delay-200 duration-300"
              )}
            >
              {strip.render(isOpen)}
            </div>
            <h2
              id={`${id}-${strip.id}`}
              className={cn(
                "absolute start-0 top-0 z-10",
                isOpen
                  ? cn(SPINE, "portrait:w-full landscape:h-full")
                  : "size-full"
              )}
            >
              <button
                type="button"
                data-spine
                data-ruido="open"
                aria-expanded={isOpen}
                aria-controls={`${id}-${strip.id}-page`}
                onClick={() => setOpenId(strip.id)}
                onKeyDown={handleKeyDown}
                className="flex size-full cursor-pointer items-center text-start text-[clamp(0.95rem,1.35vw,1.35rem)] leading-none font-medium tracking-tight whitespace-nowrap -outline-offset-4 focus-visible:outline-2 focus-visible:outline-current landscape:rotate-180 landscape:[writing-mode:vertical-rl]"
              >
                {/* Its own background, as a picture may have any colour. */}
                <span
                  className={cn(
                    strip.isPicture &&
                      "flex items-center bg-background portrait:h-full portrait:px-4 landscape:w-full landscape:pt-4 landscape:pb-4",
                    !strip.isPicture &&
                      "portrait:px-4 landscape:pt-4 landscape:pb-4"
                  )}
                >
                  {strip.title}
                </span>
              </button>
            </h2>
          </section>
        )
      })}
    </main>
  )
}
