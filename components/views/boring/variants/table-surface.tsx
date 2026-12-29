"use client"

import {
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type PointerEvent,
  type ReactNode,
} from "react"

import { useSound } from "@/components/site-sound"
import { ViewSwitch } from "@/components/view-switch"
import { cn } from "@/lib/utils"

const DRAG_START = 5
const FRICTION = 0.94

export type Place = { id: string; label: string }

export type MapMark = { x: number; y: number; width: number; height: number }

type TableSurfaceProps = {
  places: Place[]
  marks: MapMark[]
  size: { width: number; height: number }
  children: ReactNode
}

const prefersReducedMotion = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches

// A surface larger than the screen. It scrolls natively in both directions, and
// a mouse can also drag it.
export const TableSurface = ({
  places,
  marks,
  size,
  children,
}: TableSurfaceProps) => {
  const { isEnabled: isSoundOn, toggle: toggleSound } = useSound()
  const scrollerRef = useRef<HTMLDivElement>(null)
  const lensRef = useRef<HTMLDivElement>(null)
  const frameRef = useRef(0)
  const wasDraggedRef = useRef(false)
  const dragRef = useRef<{
    startX: number
    startY: number
    x: number
    y: number
    speedX: number
    speedY: number
    isMoving: boolean
  } | null>(null)
  const [isDragging, setIsDragging] = useState(false)

  const goTo = (id: string, behavior: ScrollBehavior) => {
    const scroller = scrollerRef.current
    const target = scroller?.querySelector(`[data-place="${id}"]`)

    if (!scroller || !target) {
      return
    }

    cancelAnimationFrame(frameRef.current)

    const view = scroller.getBoundingClientRect()
    const rect = target.getBoundingClientRect()

    scroller.scrollBy({
      left: rect.left + rect.width / 2 - (view.left + view.width / 2),
      top: rect.top + rect.height / 2 - (view.top + view.height / 2),
      behavior: prefersReducedMotion() ? "instant" : behavior,
    })
  }

  useLayoutEffect(() => {
    goTo("home", "instant")
  }, [])

  useEffect(() => {
    const scroller = scrollerRef.current

    if (!scroller) {
      return
    }

    // The outline on the map follows the screen.
    const update = () => {
      const lens = lensRef.current

      if (lens) {
        const { scrollLeft, scrollTop, scrollWidth, scrollHeight } = scroller
        lens.style.left = `${(scrollLeft / scrollWidth) * 100}%`
        lens.style.top = `${(scrollTop / scrollHeight) * 100}%`
        lens.style.width = `${(scroller.clientWidth / scrollWidth) * 100}%`
        lens.style.height = `${(scroller.clientHeight / scrollHeight) * 100}%`
      }
    }

    const observer = new ResizeObserver(update)
    observer.observe(scroller)
    scroller.addEventListener("scroll", update, { passive: true })

    return () => {
      observer.disconnect()
      scroller.removeEventListener("scroll", update)
      cancelAnimationFrame(frameRef.current)
    }
  }, [])

  const handlePointerDown = (event: PointerEvent<HTMLDivElement>) => {
    cancelAnimationFrame(frameRef.current)
    wasDraggedRef.current = false

    // Touch scrolls by itself, and demos need the pointer for themselves.
    if (
      event.pointerType !== "mouse" ||
      event.button !== 0 ||
      (event.target as Element).closest("[data-keep-pointer]")
    ) {
      return
    }

    dragRef.current = {
      startX: event.clientX,
      startY: event.clientY,
      x: event.clientX,
      y: event.clientY,
      speedX: 0,
      speedY: 0,
      isMoving: false,
    }
  }

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    const drag = dragRef.current

    if (!drag) {
      return
    }

    if (!drag.isMoving) {
      const distance = Math.hypot(
        event.clientX - drag.startX,
        event.clientY - drag.startY
      )

      if (distance < DRAG_START) {
        return
      }

      drag.isMoving = true
      wasDraggedRef.current = true
      event.currentTarget.setPointerCapture(event.pointerId)
      setIsDragging(true)
    }

    const moveX = event.clientX - drag.x
    const moveY = event.clientY - drag.y
    drag.x = event.clientX
    drag.y = event.clientY
    drag.speedX = drag.speedX * 0.4 + moveX * 0.6
    drag.speedY = drag.speedY * 0.4 + moveY * 0.6
    event.currentTarget.scrollBy(-moveX, -moveY)
  }

  const handlePointerEnd = () => {
    const drag = dragRef.current
    dragRef.current = null
    setIsDragging(false)

    if (!drag?.isMoving || prefersReducedMotion()) {
      return
    }

    let { speedX, speedY } = drag

    // Slides on a little after letting go.
    const slide = () => {
      scrollerRef.current?.scrollBy(-speedX, -speedY)
      speedX *= FRICTION
      speedY *= FRICTION

      if (Math.hypot(speedX, speedY) > 0.5) {
        frameRef.current = requestAnimationFrame(slide)
      }
    }

    slide()
  }

  return (
    <main className="relative h-full overflow-hidden bg-background">
      <div
        ref={scrollerRef}
        // Lets the arrow keys move the table.
        tabIndex={0}
        role="region"
        aria-label="Table with all the work. Scroll or drag in any direction."
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerEnd}
        onPointerCancel={handlePointerEnd}
        onWheel={() => cancelAnimationFrame(frameRef.current)}
        onDragStart={(event) => event.preventDefault()}
        onClickCapture={(event) => {
          // The end of a drag is not a click.
          if (wasDraggedRef.current) {
            event.preventDefault()
            event.stopPropagation()
            wasDraggedRef.current = false
          }
        }}
        className={cn(
          "size-full scroll-p-24 [scrollbar-width:none] overflow-auto overscroll-contain outline-none select-none focus-visible:inset-ring-2 focus-visible:inset-ring-foreground",
          isDragging ? "cursor-grabbing" : "cursor-grab"
        )}
      >
        <div
          style={size}
          className="relative isolate overflow-hidden max-md:[zoom:0.5]"
        >
          {children}
        </div>
      </div>

      <div className="pointer-events-none absolute inset-x-3 bottom-3 flex items-end justify-between gap-3 text-sm md:inset-x-5 md:bottom-5">
        <nav
          aria-label="Places on the table"
          className="pointer-events-auto flex items-stretch gap-1 bg-foreground p-1 text-background"
        >
          <div
            aria-hidden="true"
            style={{ aspectRatio: `${size.width} / ${size.height}` }}
            className="relative w-20 overflow-hidden bg-background/15 md:w-32"
          >
            {marks.map((mark, index) => (
              <span
                key={index}
                style={{
                  left: `${(mark.x / size.width) * 100}%`,
                  top: `${(mark.y / size.height) * 100}%`,
                  width: `${(mark.width / size.width) * 100}%`,
                  height: `${(mark.height / size.height) * 100}%`,
                }}
                className="absolute bg-background/45"
              />
            ))}
            <div ref={lensRef} className="absolute border-2 border-primary" />
          </div>
          <ul className="flex flex-col justify-between">
            {places.map((place) => (
              <li key={place.id}>
                <button
                  type="button"
                  data-ruido="select"
                  onClick={() => goTo(place.id, "smooth")}
                  className="w-full cursor-pointer px-2.5 py-1 text-start leading-tight hover:bg-background hover:text-foreground focus-visible:bg-background focus-visible:text-foreground focus-visible:outline-none"
                >
                  {place.label}
                </button>
              </li>
            ))}
          </ul>
        </nav>
        <div className="pointer-events-auto flex items-center gap-3 bg-foreground px-3 py-1 whitespace-nowrap text-background md:gap-4 md:px-3.5 [&_.text-muted-foreground]:text-background/60">
          <button
            type="button"
            aria-label="Sound effects"
            aria-pressed={isSoundOn}
            onClick={toggleSound}
            className="cursor-pointer py-2"
          >
            Sound {isSoundOn ? "on" : "off"}
          </button>
          <ViewSwitch />
        </div>
      </div>
    </main>
  )
}
