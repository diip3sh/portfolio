import type { ReactNode } from "react"

import type { ProjectMedia } from "@/constants/types"
import { cn } from "@/lib/utils"

// Wireframe stand-ins. Replace WireMedia with Media, and delete WireNote, when
// the visual design lands.

const FALLBACK_RATIO = 16 / 10

type WireMediaProps = {
  media: ProjectMedia
  // Fills the height its parent leaves, cropping instead of keeping the ratio.
  isFill?: boolean
  className?: string
}

export const WireMedia = ({
  media,
  isFill = false,
  className,
}: WireMediaProps) => {
  const ratio =
    media.type !== "placeholder" && media.width && media.height
      ? media.width / media.height
      : FALLBACK_RATIO

  return (
    <div
      role="img"
      aria-label={media.alt}
      style={
        isFill
          ? undefined
          : {
              aspectRatio: ratio,
              // Square and tall media would otherwise be taller than the screen.
              maxWidth: ratio <= 1 ? `calc(80svh * ${ratio})` : undefined,
            }
      }
      className={cn(
        "relative flex w-full items-center justify-center overflow-hidden border border-foreground/25 bg-background p-4",
        isFill && "aspect-[16/10] md:aspect-auto md:min-h-[45svh] md:flex-1",
        className
      )}
    >
      <svg
        aria-hidden="true"
        preserveAspectRatio="none"
        viewBox="0 0 100 100"
        className="absolute inset-0 size-full stroke-foreground/15"
      >
        <path
          d="M0 0 100 100M100 0 0 100"
          fill="none"
          vectorEffect="non-scaling-stroke"
        />
      </svg>
      <p
        aria-hidden="true"
        className="relative max-w-[36ch] bg-background px-3 py-1.5 text-center text-sm text-balance text-muted-foreground"
      >
        {media.type === "video" ? "Video" : "Image"}: {media.alt}
      </p>
    </div>
  )
}

type WireNoteProps = {
  children: ReactNode
  className?: string
}

export const WireNote = ({ children, className }: WireNoteProps) => (
  <p
    className={cn(
      "w-fit border border-dashed border-foreground/30 px-2 py-1 text-xs text-muted-foreground",
      className
    )}
  >
    {children}
  </p>
)
