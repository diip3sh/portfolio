import Image from "next/image"
import Link from "next/link"
import type { CSSProperties, ReactNode } from "react"

import { ExternalLink } from "@/components/external-link"
import { CoverMedia } from "@/components/views/media/cover-media"
import { getCover } from "@/components/views/media/covers"
import { LiveDemo } from "@/components/views/media/live-demo"
import {
  DEMO_SPOTS,
  HELLO_SPOT,
  HOBBY_SPOTS,
  JOBS_SPOT,
  NAME_SPOT,
  PRESETS_SPOT,
  projectSpots,
  READS_SPOT,
  TABLE,
  THANKS_SPOT,
} from "@/components/views/boring/variants/table-map"
import {
  TableSurface,
  type MapMark,
  type Place,
} from "@/components/views/boring/variants/table-surface"
import { homeExperience } from "@/constants/home/experience"
import {
  FooterBuildStack,
  footerInspirations,
  sourceCodeHref,
} from "@/constants/home/footer"
import { homeHobbies } from "@/constants/home/hobbies"
import { homeIntro } from "@/constants/home/intro"
import { playgroundItems } from "@/constants/home/selection"
import { homeVault } from "@/constants/home/vault"
import { portfolioContact } from "@/constants/portfolio/contact"
import { portfolioSocialLinks } from "@/constants/portfolio/social"
import { getProjectHref } from "@/lib/views"

// The table is drawn at half size on phones, so its text is twice as large.
const SMALL = "text-[15px] leading-snug max-md:text-[28px]"

const PLACES: Place[] = [
  { id: "home", label: "Start" },
  { id: "thrine", label: "Work" },
  { id: "set-timer", label: "Demos" },
  { id: "jobs", label: "Jobs" },
  { id: "hello", label: "Contact" },
]

const getProjectHeight = (
  spot: { width: number; height?: number },
  ratio: number
) => spot.height ?? spot.width / ratio

const marks: MapMark[] = [
  ...projectSpots.map(({ project, spot }) => {
    const cover = getCover(project)

    return {
      ...spot,
      height: getProjectHeight(spot, cover.width / cover.height),
    }
  }),
  ...Object.values(DEMO_SPOTS).map((spot) => ({
    x: spot.x + spot.width * 0.2,
    y: spot.y + 120,
    width: spot.width * 0.6,
    height: 240,
  })),
  { ...NAME_SPOT, width: 1040, height: 260 },
  { ...JOBS_SPOT, height: 460 },
  { ...HELLO_SPOT, width: 1000, height: 200 },
]

type LyingProps = {
  spot: { x: number; y: number; width?: number }
  place?: string
  className?: string
  children: ReactNode
}

const Lying = ({ spot, place, className = "", children }: LyingProps) => (
  <div
    data-place={place}
    style={
      { left: spot.x, top: spot.y, width: spot.width } satisfies CSSProperties
    }
    className={`absolute ${className}`}
  >
    {children}
  </div>
)

const presets = projectSpots[0].project.media[3]
const hobbyMedia = homeHobbies.flatMap((hobby) => hobby.media)

// No page: everything lies on one large table, and the visitor moves around it.
export const TableVariant = () => (
  <TableSurface places={PLACES} marks={marks} size={TABLE}>
    <Lying spot={NAME_SPOT} place="home" className="z-10">
      <h1 className="text-[300px] leading-[0.8] font-medium tracking-[-0.065em] whitespace-nowrap max-md:text-[205px]">
        {homeIntro.name}
      </h1>
      <p className="mt-10 max-w-[30ch] ps-3 text-[26px] leading-tight tracking-tight text-pretty max-md:text-[36px]">
        {homeIntro.tagline}
      </p>
      <p className="mt-4 flex gap-6 ps-3 text-[26px] leading-tight tracking-tight max-md:text-[36px]">
        <ExternalLink href={`mailto:${portfolioContact.email}`}>
          Email
        </ExternalLink>
        <ExternalLink href={portfolioContact.bookingHref}>
          Book a call
        </ExternalLink>
      </p>
    </Lying>

    <h2 className="sr-only">Work</h2>
    {projectSpots.map(({ project, spot }) => {
      const cover = getCover(project)

      return (
        <Lying key={project.slug} spot={spot} place={project.slug}>
          <Link
            href={getProjectHref("boring", project.slug)}
            data-ruido="open"
            className="group block outline-offset-8 focus-visible:outline-2 focus-visible:outline-foreground"
          >
            <CoverMedia
              cover={cover}
              sizes={`${spot.width}px`}
              isDecorative
              className="w-full object-cover"
              style={{ height: spot.height }}
            />
            <h3
              className={`mt-3 font-medium underline-offset-4 group-hover:underline ${SMALL}`}
            >
              {project.title}
            </h3>
            <p
              className={`max-w-[40ch] text-pretty text-muted-foreground max-md:hidden ${SMALL}`}
            >
              {project.summary}
            </p>
          </Link>
        </Lying>
      )
    })}
    {presets?.type === "image" && (
      <Lying spot={PRESETS_SPOT}>
        <Image
          src={presets.src}
          alt={presets.alt}
          width={640}
          height={1624}
          sizes="240px"
          quality={95}
          draggable={false}
          className="block w-full"
        />
      </Lying>
    )}

    <h2 className="sr-only">Demos</h2>
    {playgroundItems.map((item) => (
      <Lying
        key={item.componentKey}
        spot={DEMO_SPOTS[item.componentKey]}
        place={item.componentKey}
      >
        <div data-keep-pointer className="cursor-auto">
          <LiveDemo
            componentKey={item.componentKey}
            className="min-h-[480px]"
          />
        </div>
        <h3 className={`text-center text-muted-foreground ${SMALL}`}>
          {item.title}
        </h3>
      </Lying>
    ))}

    <Lying spot={JOBS_SPOT} place="jobs">
      <h2 className="sr-only">Jobs</h2>
      <ul className="flex flex-col gap-5">
        {homeExperience.map((job) => (
          <li key={job.company}>
            <h3 className="text-[44px] leading-none font-medium tracking-[-0.04em]">
              {job.company}
            </h3>
            <p className={`mt-1.5 text-pretty text-muted-foreground ${SMALL}`}>
              {job.dates}. {job.position}. {job.result}
            </p>
          </li>
        ))}
      </ul>
    </Lying>

    {hobbyMedia.map((media) => {
      const spot = HOBBY_SPOTS[media.alt]

      return (
        spot && (
          <Lying key={media.src} spot={spot}>
            <Image
              src={media.src}
              alt={media.alt}
              width={spot.width}
              height={spot.width}
              quality={95}
              draggable={false}
              className="h-auto w-full"
            />
          </Lying>
        )
      )
    })}

    <Lying spot={READS_SPOT}>
      <h2 className={`font-medium ${SMALL}`}>Worth your time</h2>
      <ul className={SMALL}>
        {homeVault.map((item) => (
          <li key={item.link} className="mt-1.5">
            <ExternalLink href={item.link}>{item.title}</ExternalLink>{" "}
            <span className="text-muted-foreground">by {item.by}</span>
          </li>
        ))}
      </ul>
    </Lying>

    <Lying spot={HELLO_SPOT} place="hello">
      <h2 className="text-[200px] leading-[0.8] font-medium tracking-[-0.06em] whitespace-nowrap max-md:text-[150px]">
        Say hello
      </h2>
      <ul className="mt-10 flex flex-wrap gap-x-6 gap-y-2 text-[26px] leading-tight tracking-tight max-md:max-w-[640px] max-md:text-[36px]">
        <li>
          <ExternalLink href={`mailto:${portfolioContact.email}`}>
            Email
          </ExternalLink>
        </li>
        <li>
          <ExternalLink href={portfolioContact.bookingHref}>
            Book a call
          </ExternalLink>
        </li>
        {portfolioSocialLinks.map((link) => (
          <li key={link.href}>
            <ExternalLink href={link.href}>{link.label}</ExternalLink>
          </li>
        ))}
      </ul>
    </Lying>

    <Lying spot={THANKS_SPOT}>
      <p className={`text-pretty text-muted-foreground ${SMALL}`}>
        Thanks to{" "}
        {[...footerInspirations, ...FooterBuildStack].map((item, index) => (
          <span key={item.href}>
            {index > 0 && ", "}
            <ExternalLink href={item.href}>{item.name}</ExternalLink>
          </span>
        ))}
        . <ExternalLink href={sourceCodeHref}>Source code</ExternalLink>
      </p>
    </Lying>
  </TableSurface>
)
