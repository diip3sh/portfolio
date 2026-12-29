"use client"

import Link from "next/link"
import { usePathname, useRouter } from "next/navigation"
import type { MouseEvent } from "react"

import { getView, getViewHref, type SiteView } from "@/lib/views"
import { cn } from "@/lib/utils"

const VIEWS: { view: SiteView; label: string }[] = [
  { view: "vivid", label: "Vivid" },
  { view: "boring", label: "Boring" },
]

const HEADER_HEIGHT = 56

// Both views mark the same places with `data-view-anchor`, so switching can land
// on the place the visitor was reading.
const getCurrentAnchor = () => {
  if (window.scrollY < 1) {
    return undefined
  }

  const anchors = [
    ...document.querySelectorAll<HTMLElement>("[data-view-anchor]"),
  ].map((element) => ({
    id: element.id,
    rect: element.getBoundingClientRect(),
  }))

  const isAtBottom =
    window.scrollY + window.innerHeight >=
    document.documentElement.scrollHeight - 1

  // The last sections cannot scroll up to the header, so trust the link that
  // led here while its target is still on screen.
  if (isAtBottom) {
    const linked = anchors.find(
      ({ id, rect }) =>
        id === window.location.hash.slice(1) && rect.bottom > HEADER_HEIGHT
    )

    return (linked ?? anchors.at(-1))?.id
  }

  // A section counts once it is nearly at the header. A tall one may still be
  // further away, because it already fills most of the screen by then.
  const current = anchors.findLast(
    ({ rect }) =>
      rect.top - HEADER_HEIGHT <=
      Math.min(rect.height, window.innerHeight) * 0.25
  )

  // Sections side by side share a top; the first one wins.
  return anchors.find(({ rect }) => rect.top === current?.rect.top)?.id
}

type ViewSwitchProps = {
  className?: string
  linkClassName?: string
}

export const ViewSwitch = ({ className, linkClassName }: ViewSwitchProps) => {
  const pathname = usePathname()
  const router = useRouter()
  const currentView = getView(pathname)

  const handleClick = (event: MouseEvent<HTMLAnchorElement>, href: string) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) {
      return
    }

    const anchor = href === pathname ? undefined : getCurrentAnchor()

    if (anchor) {
      event.preventDefault()
      router.push(`${href}#${anchor}`)
    }
  }

  return (
    <nav aria-label="View" className={cn("flex gap-3", className)}>
      {VIEWS.map(({ view, label }) => {
        const href = getViewHref(pathname, view)
        const isCurrent = view === currentView

        return (
          <Link
            key={view}
            href={href}
            aria-current={isCurrent ? "true" : undefined}
            data-ruido="toggle"
            onClick={(event) => handleClick(event, href)}
            className={cn(
              "py-2",
              isCurrent
                ? "font-medium underline underline-offset-4"
                : "text-muted-foreground hover:text-foreground",
              linkClassName
            )}
          >
            {label}
          </Link>
        )
      })}
    </nav>
  )
}
