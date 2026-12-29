"use client"

import Link from "next/link"
import {
  useEffect,
  useRef,
  useState,
  type MouseEvent,
  type ReactNode,
} from "react"

import { useSound } from "@/components/site-sound"
import { CoverMedia } from "@/components/views/media/cover-media"
import { getCover } from "@/components/views/media/covers"
import {
  sentence,
  type Part,
  type Thing,
} from "@/components/views/boring/variants/sentence-text"
import { ThingPanel } from "@/components/views/boring/variants/thing-panel"
import { useFitText } from "@/components/views/boring/variants/use-fit-text"
import type { PortfolioProject } from "@/constants/types"
import { cn } from "@/lib/utils"
import { getProjectHref } from "@/lib/views"

type WordsProps = {
  text: string
  after?: string
}

// Every word is its own box, so it can travel when the text is set again.
const Words = ({ text, after }: WordsProps) => {
  // A long name may break after its hyphen.
  const words = text.split(/(?<=-)| /)

  return words.map((word, index) => (
    <span key={index}>
      <span
        data-word
        className="inline-block origin-top-left whitespace-nowrap"
      >
        {word}
        {after && index === words.length - 1 && (
          <span aria-hidden="true" className="opacity-50">
            {after}
          </span>
        )}
      </span>
      {word.endsWith("-") || index === words.length - 1 ? "" : " "}
    </span>
  ))
}

const NAME =
  "cursor-pointer rounded-[0.08em] transition-opacity duration-200 outline-offset-2 focus-visible:outline-2 focus-visible:outline-current"

const getHref = (thing: Thing) =>
  thing.kind === "project"
    ? getProjectHref("boring", thing.project.slug)
    : `#${encodeURIComponent(thing.id)}`

export const SentenceVariant = () => {
  const { isEnabled: isSoundOn, toggle: toggleSound } = useSound()
  const panelRef = useRef<HTMLElement>(null)
  const openerRef = useRef<HTMLElement | null>(null)
  const [openThing, setOpenThing] = useState<Thing | null>(null)
  const [hoveredId, setHoveredId] = useState<string | null>(null)
  // Stays after the pointer leaves, so it can fade out.
  const [preview, setPreview] = useState<PortfolioProject | null>(null)
  const { boxRef, textRef, takeSnapshot } = useFitText(openThing?.id ?? null)

  const activeId = openThing?.id ?? hoveredId
  const isPreviewing = !openThing && hoveredId === preview?.slug

  const change = (thing: Thing | null) => {
    takeSnapshot()
    setHoveredId(null)
    setOpenThing(thing)
  }

  const handleClose = () => {
    change(null)
    openerRef.current?.focus({ preventScroll: true })
  }

  const handleThingClick = (
    event: MouseEvent<HTMLAnchorElement>,
    thing: Thing
  ) => {
    // A new tab gets the page of the project.
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) {
      return
    }

    event.preventDefault()

    if (thing.id === openThing?.id) {
      handleClose()
    } else {
      openerRef.current = event.currentTarget
      change(thing)
    }
  }

  const handleHover = (thing: Thing) => {
    setHoveredId(thing.id)

    if (thing.kind === "project") {
      setPreview(thing.project)
    }
  }

  useEffect(() => {
    if (openThing) {
      panelRef.current?.focus({ preventScroll: true })
    }
  }, [openThing])

  const renderPart = (part: Part): ReactNode => {
    switch (part.type) {
      case "text":
        return (
          <span
            className={cn(
              "transition-opacity duration-200",
              activeId ? "opacity-15" : "opacity-50"
            )}
          >
            <Words text={part.text} />
          </span>
        )
      case "name":
        return (
          <h1 className="inline">
            <Words text={part.text} />
          </h1>
        )
      case "thing": {
        const { thing } = part

        return (
          <a
            href={getHref(thing)}
            role="button"
            aria-expanded={thing.id === openThing?.id}
            data-ruido={thing.id === openThing?.id ? "close" : "open"}
            onClick={(event) => handleThingClick(event, thing)}
            onKeyDown={(event) => {
              if (event.key === " ") {
                event.preventDefault()
                event.currentTarget.click()
              }
            }}
            onPointerEnter={(event) => {
              if (event.pointerType === "mouse") {
                handleHover(thing)
              }
            }}
            onPointerLeave={() => setHoveredId(null)}
            className={cn(
              NAME,
              activeId && activeId !== thing.id && "opacity-25 hover:opacity-70"
            )}
          >
            <Words text={part.text} after={part.after} />
          </a>
        )
      }
      case "link":
        return (
          <a
            href={part.href}
            {...(part.href.startsWith("https:") && {
              target: "_blank",
              rel: "noreferrer",
            })}
            data-ruido
            className={cn(NAME, activeId && "opacity-25 hover:opacity-70")}
          >
            <Words text={part.text} after={part.after} />
          </a>
        )
      case "sound":
        return (
          <a
            href="#sound"
            role="button"
            aria-label="Sound effects"
            aria-pressed={isSoundOn}
            onClick={(event) => {
              event.preventDefault()
              toggleSound()
            }}
            className={cn(NAME, activeId && "opacity-25 hover:opacity-70")}
          >
            <Words text={isSoundOn ? "on" : "off"} after={part.after} />
          </a>
        )
      case "view":
        return (
          <Link
            href="/"
            data-ruido="toggle"
            className={cn(NAME, activeId && "opacity-25 hover:opacity-70")}
          >
            <Words text="vivid" after={part.after} />
          </Link>
        )
    }
  }

  return (
    <main
      onKeyDown={(event) => {
        if (event.key === "Escape" && openThing) {
          handleClose()
        }
      }}
      className="relative isolate h-full overflow-hidden bg-background p-4 md:p-6"
    >
      {/* The work itself, behind the words. */}
      {preview && (
        <div
          aria-hidden="true"
          className={cn(
            "pointer-events-none absolute inset-0 transition-opacity duration-300",
            isPreviewing ? "opacity-100" : "opacity-0"
          )}
        >
          <CoverMedia
            cover={getCover(preview)}
            sizes="100vw"
            isDecorative
            className="size-full object-cover"
          />
        </div>
      )}
      <div
        ref={boxRef}
        className={cn(
          "[container-type:size] h-full [scrollbar-width:none] overflow-x-hidden overflow-y-auto",
          // White on difference is black on light pictures, white on dark ones.
          !openThing && "text-white mix-blend-difference"
        )}
      >
        <div
          ref={textRef}
          className="flow-root pb-[0.14em] text-[calc(2.4cqw+3cqh)] leading-[1.02] font-medium tracking-[-0.045em]"
        >
          {openThing && (
            <section
              key={openThing.id}
              ref={panelRef}
              tabIndex={-1}
              aria-label={
                openThing.kind === "project"
                  ? openThing.project.title
                  : "Details"
              }
              className="relative flex animate-in flex-col text-base duration-500 outline-none zoom-in-95 fade-in portrait:mb-3 portrait:h-[46cqh] portrait:w-full landscape:float-end landscape:ms-6 landscape:mb-2 landscape:h-[66cqh] landscape:w-[50cqw]"
            >
              <ThingPanel thing={openThing} />
              <button
                type="button"
                data-ruido="close"
                onClick={handleClose}
                className="absolute end-3 top-3 cursor-pointer rounded-full bg-background px-3.5 py-2 text-sm leading-none tracking-normal text-foreground hover:bg-foreground hover:text-background"
              >
                Close
              </button>
            </section>
          )}
          {sentence.map((part, index) => (
            <span key={index}>{renderPart(part)} </span>
          ))}
        </div>
      </div>
    </main>
  )
}
