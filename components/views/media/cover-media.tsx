"use client"

import Image from "next/image"
import { useEffect, useRef, type CSSProperties } from "react"

import type { Cover } from "@/components/views/media/covers"
import { cn } from "@/lib/utils"

type CoverMediaProps = {
  cover: Cover
  sizes: string
  className?: string
  style?: CSSProperties
  // Beside a text that already names the project.
  isDecorative?: boolean
  isPlaying?: boolean
}

// The real picture or video of a project. Videos play only while on screen.
export const CoverMedia = ({
  cover,
  sizes,
  className,
  style,
  isDecorative = false,
  isPlaying = true,
}: CoverMediaProps) => {
  const videoRef = useRef<HTMLVideoElement>(null)

  useEffect(() => {
    const video = videoRef.current

    if (
      !video ||
      !isPlaying ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return
    }

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        // Rejected when it is paused again before it could start.
        video.play().catch(() => {})
      } else {
        video.pause()
      }
    })

    observer.observe(video)

    return () => {
      observer.disconnect()
      video.pause()
    }
  }, [cover.src, isPlaying])

  if (cover.type === "video") {
    return (
      <video
        key={cover.src}
        ref={videoRef}
        // Without a poster, the first frame stands in for one.
        src={cover.poster ? cover.src : `${cover.src}#t=0.1`}
        poster={cover.poster}
        aria-label={isDecorative ? undefined : cover.alt}
        aria-hidden={isDecorative || undefined}
        width={cover.width}
        height={cover.height}
        muted
        loop
        playsInline
        preload={cover.poster ? "none" : "metadata"}
        className={cn("block", className)}
        style={style}
      />
    )
  }

  return (
    <Image
      src={cover.src}
      alt={isDecorative ? "" : cover.alt}
      width={cover.width}
      height={cover.height}
      sizes={sizes}
      quality={95}
      draggable={false}
      className={cn("block", className)}
      style={style}
    />
  )
}
