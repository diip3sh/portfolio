import Link from "next/link"

import { Media } from "@/components/media"
import type { PortfolioProject } from "@/constants/types"

type ProjectPageProps = {
  project: PortfolioProject
}

// Unstyled starting point: every project field is rendered, nothing is designed.
export const ProjectPage = ({ project }: ProjectPageProps) => (
  <main className="mx-auto flex max-w-3xl flex-col gap-8 p-6">
    <Link
      href="/"
      data-ruido
      data-ruido-emphasis="subtle"
      className="underline"
    >
      Back
    </Link>

    <header>
      <h1>{project.title}</h1>
      <p>{project.description}</p>
      {project.link && (
        <a
          href={project.link}
          target="_blank"
          rel="noreferrer"
          data-ruido
          data-ruido-emphasis="subtle"
          className="underline"
        >
          {project.link}
        </a>
      )}
      <p>{project.stack.join(", ")}</p>
    </header>

    {project.challenges && (
      <section>
        <h2>Challenges</h2>
        <ul>
          {project.challenges.map((challenge) => (
            <li key={challenge}>{challenge}</li>
          ))}
        </ul>
      </section>
    )}

    {project.solutions && (
      <section>
        <h2>Solutions</h2>
        <ul>
          {project.solutions.map((solution) => (
            <li key={solution}>{solution}</li>
          ))}
        </ul>
      </section>
    )}

    <section aria-label="Gallery" className="flex flex-col gap-4">
      {project.media.map((media, index) => (
        <Media key={`${media.alt}-${index}`} media={media} />
      ))}
    </section>
  </main>
)
