import type { Metadata } from "next"

import { getProjectBySlug } from "@/constants/projects"
import {
  DEFAULT_SOCIAL_IMAGE,
  SITE_LOCALE,
  SITE_NAME,
  X_HANDLE,
  createMetadataDescription,
} from "@/lib/seo"

// Shared by both views. The vivid page is canonical, so search engines see one
// page per project.
export const createProjectMetadata = (slug: string): Metadata => {
  const project = getProjectBySlug(slug)

  if (!project) {
    return {
      title: "Project not found",
      robots: { index: false, follow: false },
    }
  }

  const canonicalPath = `/projects/${project.slug}`
  const description = createMetadataDescription(project.description)
  const projectImage = project.media.find(
    (media) =>
      media.type === "image" ||
      (media.type === "video" && Boolean(media.poster))
  )
  const socialImage =
    projectImage?.type === "image"
      ? { url: projectImage.src, alt: projectImage.alt }
      : projectImage?.type === "video" && projectImage.poster
        ? { url: projectImage.poster, alt: projectImage.alt }
        : DEFAULT_SOCIAL_IMAGE

  return {
    title: project.title,
    description,
    alternates: {
      canonical: canonicalPath,
    },
    openGraph: {
      type: "article",
      locale: SITE_LOCALE,
      url: canonicalPath,
      siteName: SITE_NAME,
      title: `${project.title} | ${SITE_NAME}`,
      description,
      images: [socialImage],
    },
    twitter: {
      card: "summary_large_image",
      site: X_HANDLE,
      creator: X_HANDLE,
      title: `${project.title} | ${SITE_NAME}`,
      description,
      images: [socialImage],
    },
  }
}
