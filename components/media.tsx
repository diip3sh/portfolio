import Image from "next/image"

import type { ProjectMedia, ShowcaseMedia } from "@/constants/types"

type MediaProps = {
  media: ProjectMedia | Extract<ShowcaseMedia, { type: "video" }>
}

// Most entries have no intrinsic size, so this only reserves space until load.
const FALLBACK_WIDTH = 1600
const FALLBACK_HEIGHT = 1000

export const Media = ({ media }: MediaProps) => {
  if (media.type === "placeholder") {
    return (
      <div
        role="img"
        aria-label={media.alt}
        className="aspect-video w-full bg-muted"
      />
    )
  }

  if (media.type === "video") {
    return (
      <video
        src={media.src}
        poster={media.poster}
        aria-label={media.alt}
        width={media.width}
        height={media.height}
        controls
        muted
        playsInline
        preload="metadata"
        className="h-auto w-full"
      />
    )
  }

  return (
    <Image
      src={media.src}
      alt={media.alt}
      width={media.width ?? FALLBACK_WIDTH}
      height={media.height ?? FALLBACK_HEIGHT}
      sizes="(min-width: 768px) 768px, 100vw"
      quality={95}
      className="h-auto w-full"
    />
  )
}
