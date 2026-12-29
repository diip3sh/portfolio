"use client"

import { createContext, useContext, useState, type ReactNode } from "react"

import { CoverMedia } from "@/components/views/media/cover-media"
import type { Cover } from "@/components/views/media/covers"
import { cn } from "@/lib/utils"

// Temporary: wireframe boxes or the real pictures, to judge the layout with
// both. Once the design is settled, keep the pictures and delete the switch.

const PicturesContext = createContext({ isShown: false, toggle: () => {} })

export const PicturesProvider = ({ children }: { children: ReactNode }) => {
  const [isShown, setIsShown] = useState(false)

  return (
    <PicturesContext
      value={{ isShown, toggle: () => setIsShown((previous) => !previous) }}
    >
      {children}
    </PicturesContext>
  )
}

export const PicturesToggle = ({ className }: { className?: string }) => {
  const { isShown, toggle } = useContext(PicturesContext)

  return (
    <button
      type="button"
      aria-label="Pictures"
      aria-pressed={isShown}
      onClick={toggle}
      data-ruido="toggle"
      className={cn("cursor-pointer", className)}
    >
      Pictures {isShown ? "on" : "off"}
    </button>
  )
}

type PlateProps = {
  alt: string
  // Left out when there is nothing to show yet.
  cover?: Cover
  sizes: string
  className?: string
  // Beside a text that already names what is pictured.
  isDecorative?: boolean
  hasCaption?: boolean
}

export const Plate = ({
  alt,
  cover,
  sizes,
  className,
  isDecorative = false,
  hasCaption = true,
}: PlateProps) => {
  const { isShown } = useContext(PicturesContext)

  if (isShown && cover) {
    // Tall pictures would lose most of themselves when cropped to a wide box.
    const isTall = cover.width / cover.height < 1.2

    return (
      <div
        data-measure
        className={cn("relative overflow-hidden bg-muted", className)}
        style={{ backgroundColor: cover.ground ?? cover.backdrop }}
      >
        <CoverMedia
          cover={cover}
          sizes={sizes}
          isDecorative={isDecorative}
          className={cn(
            "absolute inset-0 size-full",
            isTall ? "object-contain" : "object-cover"
          )}
        />
      </div>
    )
  }

  return (
    <div
      data-measure
      role={isDecorative ? undefined : "img"}
      aria-label={isDecorative ? undefined : alt}
      aria-hidden={isDecorative || undefined}
      className={cn(
        "relative flex items-center justify-center overflow-hidden bg-foreground/4 p-6",
        className
      )}
    >
      <svg
        aria-hidden="true"
        preserveAspectRatio="none"
        viewBox="0 0 100 100"
        className="absolute inset-0 size-full stroke-foreground/25"
      >
        <path
          d="M0 0 100 100M100 0 0 100"
          fill="none"
          vectorEffect="non-scaling-stroke"
        />
      </svg>
      {hasCaption && (
        <p
          aria-hidden="true"
          className="relative max-w-[30ch] bg-background px-2 py-1 text-center text-[13px] leading-snug text-balance text-muted-foreground"
        >
          {cover?.type === "video" ? "Video" : "Picture"}: {alt}
        </p>
      )}
    </div>
  )
}
