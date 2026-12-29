import { ExternalLink } from "@/components/external-link"
import { SiteLink } from "@/components/site-link"
import { getCover } from "@/components/views/media/covers"
import { LiveDemo } from "@/components/views/media/live-demo"
import { Contact } from "@/components/views/vivid/contact"
import { Hero } from "@/components/views/vivid/hero"
import { Bleed, Column, Paper } from "@/components/views/vivid/paper"
import { PicturesProvider, Plate } from "@/components/views/vivid/plate"
import { PushBack } from "@/components/views/vivid/push-back"
import { Sheet } from "@/components/views/vivid/sheet"
import sheet from "@/components/views/vivid/sheet.module.css"
import { SheetNav } from "@/components/views/vivid/sheet-nav"
import { Timeline } from "@/components/views/vivid/timeline"
import { homeCertifications } from "@/constants/home/certification"
import { homeHobbies, homeHobbiesIntro } from "@/constants/home/hobbies"
import {
  featuredProjects,
  moreProjects,
  playgroundItems,
} from "@/constants/home/selection"
import { homeStack } from "@/constants/home/stack"
import { homeVault } from "@/constants/home/vault"
import type { PortfolioProject } from "@/constants/types"
import { cn } from "@/lib/utils"
import { getProjectHref } from "@/lib/views"

const TITLE =
  "text-4xl leading-none font-medium tracking-[-0.035em] md:text-5xl"

const [certification] = homeCertifications

type WorkItemProps = { project: PortfolioProject }

const WorkItem = ({ project }: WorkItemProps) => (
  <li
    id={project.slug}
    data-view-anchor
    className="border-e border-b sm:max-lg:first:col-span-2"
  >
    <SiteLink
      href={getProjectHref("vivid", project.slug)}
      className="group block h-full no-underline outline-offset-[-3px] focus-visible:outline-3 focus-visible:outline-(--mark)"
    >
      <Plate
        alt={project.title}
        cover={getCover(project)}
        sizes="(min-width: 1024px) 34vw, (min-width: 640px) 50vw, 100vw"
        isDecorative
        hasCaption={false}
        className="aspect-video border-b"
      />
      <span className="grid gap-1 p-4 pb-6 md:p-5 md:pb-7">
        <span className="flex items-baseline justify-between gap-4">
          <h3 className="text-xl font-medium tracking-tight underline-offset-4 group-hover:underline">
            {project.title}
          </h3>
          {project.proof && (
            <span className="shrink-0 text-sm text-muted-foreground">
              {project.proof}
            </span>
          )}
        </span>
        <span className="max-w-[44ch] text-pretty text-muted-foreground">
          {project.summary}
        </span>
      </span>
    </SiteLink>
  </li>
)

// Nine projects, edge to edge.
const Work = () => (
  <div id="work" data-view-anchor>
    <h2 className="sr-only">Work</h2>
    <Bleed>
      <ul className="grid border-t bg-background/60 sm:grid-cols-2 lg:grid-cols-3">
        {[...featuredProjects, ...moreProjects].map((project) => (
          <WorkItem key={project.slug} project={project} />
        ))}
      </ul>
    </Bleed>
  </div>
)

const Playground = () => (
  <Sheet
    id="playground"
    label="Playground"
    aria-labelledby="playground-title"
    className="py-20 md:py-28"
  >
    <Column>
      <h2 id="playground-title" data-view-anchor className={TITLE}>
        Playground
      </h2>
      <p className="mt-4 mb-10 max-w-[44ch] text-lg text-pretty text-muted-foreground">
        These all work. Press, drag and pull them.
      </p>
      <ul className="grid border-s border-t border-foreground/40 md:grid-cols-2 lg:grid-cols-3">
        {playgroundItems.map((item) => (
          <li
            key={item.componentKey}
            data-measure
            className={cn(
              "flex min-w-0 flex-col border-e border-b border-foreground/40",
              // The widest demo fills up the last row.
              item.componentKey === "timezone" && "lg:col-span-2"
            )}
          >
            <LiveDemo
              componentKey={item.componentKey}
              className="min-h-[480px] flex-1"
            />
            <h3 className="px-4 pb-4 text-muted-foreground">{item.title}</h3>
          </li>
        ))}
      </ul>
    </Column>
  </Sheet>
)

const Experience = () => (
  <Sheet
    id="experience"
    tone="record"
    label="Experience"
    aria-labelledby="experience-title"
    className="py-20 md:py-28"
  >
    <Column>
      <h2
        id="experience-title"
        data-view-anchor
        className={cn(TITLE, "mb-10 md:mb-14")}
      >
        Experience
      </h2>
      <Timeline />
    </Column>
  </Sheet>
)

// How far each print is turned and pushed down from its neighbours.
const PRINT_POSES = [
  "-rotate-3 md:mt-6",
  "rotate-2 md:mt-20",
  "-rotate-1 md:mt-2",
  "rotate-4 md:mt-14",
  "-rotate-4 md:mt-8",
  "rotate-1 md:mt-24",
  "-rotate-2 md:mt-4",
]

const About = () => (
  <Sheet
    id="about"
    label="About"
    aria-labelledby="about-title"
    className="py-20 md:py-28"
  >
    <Column className="grid gap-10 lg:grid-cols-2 lg:gap-16">
      <div className="flex flex-col gap-5">
        <h2 id="about-title" data-view-anchor className={TITLE}>
          {homeHobbiesIntro.heading}
        </h2>
        <p className="max-w-[48ch] text-lg text-pretty text-muted-foreground">
          {homeHobbiesIntro.body}
        </p>
      </div>
      <div className="flex flex-col gap-6 text-pretty text-muted-foreground">
        <p className="max-w-[56ch]">
          Works with {homeStack.map((tool) => tool.name).join(", ")}.
        </p>
        <p>
          Certificate:{" "}
          <ExternalLink href={certification.link}>
            {certification.name}
          </ExternalLink>
          , {certification.year}
        </p>
      </div>
    </Column>

    <Bleed className="my-16 px-4 md:my-20 md:px-8">
      <ul className="flex flex-wrap items-start justify-center gap-4 md:flex-nowrap md:gap-3">
        {homeHobbies
          .flatMap((hobby) => hobby.media)
          .map((media, index) => (
            <li
              key={media.src}
              data-measure
              className={cn(
                "w-[44%] max-w-[210px] min-w-0 border bg-background p-2 shadow-[0_6px_16px_rgb(20_22_26/12%)] md:w-auto md:flex-1",
                PRINT_POSES[index]
              )}
            >
              <Plate
                alt={media.alt}
                cover={{
                  type: "image",
                  src: media.src,
                  alt: media.alt,
                  width: 400,
                  height: 400,
                }}
                sizes="210px"
                isDecorative
                hasCaption={false}
                className="aspect-[4/5]"
              />
              <p className="px-1 pt-2 pb-1 text-sm">{media.alt}</p>
            </li>
          ))}
      </ul>
    </Bleed>

    <Column>
      <h3 className="text-2xl font-medium tracking-tight">Worth your time</h3>
      <ul className="mt-4 grid gap-x-16 md:grid-cols-2">
        {homeVault.map((item) => (
          <li
            key={item.link}
            className="flex flex-wrap items-baseline justify-between gap-x-4 border-b py-3"
          >
            <ExternalLink href={item.link}>{item.title}</ExternalLink>
            <span className="text-muted-foreground">by {item.by}</span>
          </li>
        ))}
      </ul>
    </Column>
  </Sheet>
)

// Wireframe of the vivid view, on drawing paper with rulers along the edges.
export const VividHomePage = () => (
  <PicturesProvider>
    <Paper>
      <main>
        <PushBack
          back={
            <Sheet aria-labelledby="intro-title" className={sheet.contained}>
              <SheetNav isHome />
              <Hero />
            </Sheet>
          }
        >
          <Sheet aria-label="Work">
            <Work />
          </Sheet>
        </PushBack>
        <Playground />
        <Experience />
        <About />
      </main>
      <Contact />
    </Paper>
  </PicturesProvider>
)
