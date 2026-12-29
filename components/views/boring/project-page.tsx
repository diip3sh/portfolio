import { ExternalLink } from "@/components/external-link"
import { SiteLink } from "@/components/site-link"
import { Row } from "@/components/views/boring/row"
import { WireMedia } from "@/components/wireframe"
import { getNextProject } from "@/constants/home/selection"
import type { PortfolioProject } from "@/constants/types"
import { getProblemPairs, toPlainText } from "@/lib/project-text"
import { getProjectHref } from "@/lib/views"

type BoringProjectPageProps = {
  project: PortfolioProject
}

// Wireframe of a project in the boring view: same order as the vivid page.
export const BoringProjectPage = ({ project }: BoringProjectPageProps) => {
  const [mainMedia, ...moreMedia] = project.media
  const pairs = getProblemPairs(project)
  const nextProject = getNextProject(project.slug)

  return (
    <main className="mx-auto max-w-5xl px-4 pb-16 md:px-8">
      <header className="grid gap-3 py-10 md:grid-cols-[10rem_1fr] md:gap-8 md:py-16">
        <p>
          <SiteLink href={`/boring#${project.slug}`}>Back</SiteLink>
        </p>
        <div className="flex min-w-0 flex-col gap-4">
          <h1 className="font-medium break-words">{project.title}</h1>
          <p className="max-w-[60ch] text-pretty">{project.summary}</p>
          <p className="flex flex-wrap gap-x-5 gap-y-2">
            {project.link && (
              <ExternalLink href={project.link}>
                Open {project.title}
              </ExternalLink>
            )}
            {project.proof && (
              <span className="text-muted-foreground">{project.proof}</span>
            )}
          </p>
          <WireMedia media={mainMedia} />
        </div>
      </header>

      <Row id="overview" label="What it is">
        <p className="max-w-[65ch] text-pretty">
          {toPlainText(project.description)}
        </p>
      </Row>

      {moreMedia.length > 0 && (
        <Row id="gallery" label="More images">
          <div className="flex flex-col gap-4">
            {moreMedia.map((media, index) => (
              <WireMedia key={`${media.alt}-${index}`} media={media} />
            ))}
          </div>
        </Row>
      )}

      {pairs.length > 0 && (
        <Row id="problems" label="Problems">
          <ul className="flex flex-col gap-6">
            {pairs.map(({ problem, solution }) => (
              <li key={problem} className="grid gap-2 sm:grid-cols-2 sm:gap-8">
                <p className="text-pretty">{problem}</p>
                <p className="text-pretty text-muted-foreground">{solution}</p>
              </li>
            ))}
          </ul>
        </Row>
      )}

      <Row id="stack" label="Built with">
        <p className="text-pretty">{project.stack.join(", ")}</p>
      </Row>

      <Row id="next" label="Next">
        <p>
          <SiteLink href={getProjectHref("boring", nextProject.slug)}>
            {nextProject.title}
          </SiteLink>
          . {nextProject.summary}
        </p>
      </Row>
    </main>
  )
}
