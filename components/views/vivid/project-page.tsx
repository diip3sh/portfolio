import { ExternalLink } from "@/components/external-link"
import { SiteLink } from "@/components/site-link"
import { getCover, toCover } from "@/components/views/media/covers"
import { Bleed, Column, Paper } from "@/components/views/vivid/paper"
import { PicturesProvider, Plate } from "@/components/views/vivid/plate"
import { Sheet } from "@/components/views/vivid/sheet"
import { SheetNav } from "@/components/views/vivid/sheet-nav"
import styles from "@/components/views/vivid/sheet.module.css"
import { getNextProject } from "@/constants/home/selection"
import type { PortfolioProject } from "@/constants/types"
import { getProblemPairs, toPlainText } from "@/lib/project-text"
import { cn } from "@/lib/utils"
import { getProjectHref } from "@/lib/views"

type VividProjectPageProps = {
  project: PortfolioProject
}

const TITLE = "text-3xl leading-tight font-medium tracking-[-0.03em]"

// Wireframe of a project in the vivid view.
export const VividProjectPage = ({ project }: VividProjectPageProps) => {
  const [mainMedia, ...moreMedia] = project.media
  const pairs = getProblemPairs(project)
  const nextProject = getNextProject(project.slug)

  return (
    <PicturesProvider>
      <Paper>
        <main>
          <Sheet as="header">
            <SheetNav />
            <Column className="flex flex-col gap-8 pt-10 pb-14 md:pb-20">
              <SiteLink href={`/#${project.slug}`} className="w-fit py-2">
                Back
              </SiteLink>
              <h1
                data-measure
                className="w-fit max-w-full text-[clamp(2.25rem,8vw,7.5rem)] leading-[0.95] font-medium tracking-[-0.05em] break-words"
              >
                {project.title}
              </h1>
              <div className="flex flex-col gap-4 text-lg">
                <p className="max-w-[40ch] text-2xl leading-snug tracking-tight text-pretty">
                  {project.summary}
                </p>
                {(project.link || project.proof) && (
                  <p className="flex flex-wrap gap-x-5 gap-y-2">
                    {project.link && (
                      <ExternalLink href={project.link}>
                        Open {project.title}
                      </ExternalLink>
                    )}
                    {project.proof && (
                      <span className="text-muted-foreground">
                        {project.proof}
                      </span>
                    )}
                  </p>
                )}
              </div>
            </Column>
            <Bleed>
              <Plate
                alt={mainMedia.alt}
                cover={toCover(mainMedia)}
                sizes="100vw"
                className="aspect-[16/10] max-h-[calc(100svh-60px)] w-full border-y"
              />
            </Bleed>
          </Sheet>

          <Sheet
            id="overview"
            label={project.title}
            aria-labelledby="overview-title"
          >
            <Column className="grid gap-6 py-20 md:py-28 lg:grid-cols-[300px_minmax(0,1fr)] lg:gap-0">
              <h2 id="overview-title" data-view-anchor className={TITLE}>
                What it is
              </h2>
              <div className="flex max-w-[65ch] flex-col gap-6 text-lg leading-relaxed text-pretty">
                <p>{toPlainText(project.description)}</p>
                <p className="text-muted-foreground">
                  Built with {project.stack.join(", ")}.
                </p>
              </div>
            </Column>
            {moreMedia.length > 0 && (
              <Bleed>
                <ul
                  id="gallery"
                  data-view-anchor
                  aria-label="More pictures"
                  className="grid border-t md:grid-cols-2"
                >
                  {moreMedia.map((media, index) => (
                    <li
                      key={`${media.alt}-${index}`}
                      className={cn(
                        "border-e border-b",
                        // An odd one out takes the full width.
                        moreMedia.length % 2 === 1 &&
                          index === 0 &&
                          "md:col-span-2"
                      )}
                    >
                      <Plate
                        alt={media.alt}
                        cover={toCover(media)}
                        sizes="(min-width: 768px) 50vw, 100vw"
                        className="aspect-[16/10] max-h-[80svh] w-full"
                      />
                    </li>
                  ))}
                </ul>
              </Bleed>
            )}
          </Sheet>

          {pairs.length > 0 && (
            <Sheet
              id="problems"
              tone="record"
              label="Problems"
              aria-labelledby="problems-title"
              className="py-20 md:py-28"
            >
              <Column>
                <h2 id="problems-title" data-view-anchor className={TITLE}>
                  Problems and what I did
                </h2>
                <ul className="mt-10">
                  {pairs.map(({ problem, solution }) => (
                    <li
                      key={problem}
                      className="grid gap-3 border-t py-8 md:grid-cols-2 md:gap-12"
                    >
                      <p className="max-w-[45ch] text-xl leading-snug text-pretty">
                        {problem}
                      </p>
                      <p className="max-w-[60ch] text-pretty text-muted-foreground">
                        {solution}
                      </p>
                    </li>
                  ))}
                </ul>
              </Column>
            </Sheet>
          )}
        </main>

        <Sheet as="nav" tone="blueprint" aria-label="Next project">
          <SiteLink
            href={getProjectHref("vivid", nextProject.slug)}
            className="block no-underline outline-offset-[-6px] focus-visible:outline-3 focus-visible:outline-foreground"
          >
            <Column className="grid items-center gap-10 py-20 md:py-28 lg:grid-cols-2">
              <span className={cn(styles.guided, "flex flex-col gap-4 py-8")}>
                <span className="text-muted-foreground">Next</span>
                <span className="text-[clamp(2rem,5vw,4.5rem)] leading-none font-medium tracking-[-0.045em] break-words">
                  {nextProject.title}
                </span>
                <span className="max-w-[40ch] text-lg text-pretty">
                  {nextProject.summary}
                </span>
              </span>
              <Plate
                alt={nextProject.title}
                cover={getCover(nextProject)}
                sizes="(min-width: 1024px) 50vw, 100vw"
                isDecorative
                hasCaption={false}
                className="aspect-video border"
              />
            </Column>
          </SiteLink>
        </Sheet>
      </Paper>
    </PicturesProvider>
  )
}
