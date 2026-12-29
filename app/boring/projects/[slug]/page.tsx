import type { Metadata } from "next"
import { notFound } from "next/navigation"

import { BoringProjectPage } from "@/components/views/boring/project-page"
import { getAllProjectSlugs, getProjectBySlug } from "@/constants/projects"
import { createProjectMetadata } from "@/lib/project-metadata"

type ProjectRouteProps = {
  params: Promise<{ slug: string }>
}

export async function generateStaticParams() {
  return getAllProjectSlugs().map((slug) => ({ slug }))
}

export async function generateMetadata({
  params,
}: ProjectRouteProps): Promise<Metadata> {
  const { slug } = await params

  return createProjectMetadata(slug)
}

export default async function Page({ params }: ProjectRouteProps) {
  const { slug } = await params
  const project = getProjectBySlug(slug)

  if (!project) {
    notFound()
  }

  return <BoringProjectPage project={project} />
}
