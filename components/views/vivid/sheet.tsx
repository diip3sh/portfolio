"use client"

import {
  useEffect,
  useRef,
  type PointerEvent as ReactPointerEvent,
  type ReactNode,
} from "react"

import { Guides } from "@/components/views/vivid/paper"
import styles from "@/components/views/vivid/sheet.module.css"
import { cn } from "@/lib/utils"

const STEP = 100
const range = (from: number, to: number) =>
  Array.from({ length: to - from + 1 }, (_, index) => (from + index) * STEP)

// Enough for very wide screens, and for the longest sheet on a phone.
const NUMBERS_X = range(-14, 28)
const NUMBERS_Y = range(1, 60)

type SheetProps = {
  children: ReactNode
  id?: string
  as?: "section" | "header" | "footer" | "nav"
  tone?: "paper" | "record" | "blueprint"
  // Shown in the margin while the sheet is on screen.
  label?: string
  // Off for a sheet that brings its own lines.
  hasGuides?: boolean
  "aria-label"?: string
  "aria-labelledby"?: string
  className?: string
}

type Pointer = { x: number; y: number; target: Element }

// A sheet of drawing paper with its own rulers. They count from the content
// column and from the top of the sheet, follow the pointer, and measure
// anything marked with `data-measure`.
export const Sheet = ({
  children,
  as: Tag = "section",
  tone = "paper",
  label,
  hasGuides = true,
  className,
  ...props
}: SheetProps) => {
  const sheetRef = useRef<HTMLDivElement>(null)
  const zeroRef = useRef<HTMLElement>(null)
  const markXRef = useRef<HTMLElement>(null)
  const markYRef = useRef<HTMLElement>(null)
  const spanXRef = useRef<HTMLElement>(null)
  const spanYRef = useRef<HTMLElement>(null)
  const selectionRef = useRef<HTMLDivElement>(null)
  const sizeRef = useRef<HTMLSpanElement>(null)
  const pointerRef = useRef<Pointer>(null)

  // Written straight to the elements: this runs on every pointer move.
  const draw = () => {
    const sheet = sheetRef.current
    const zero = zeroRef.current
    const markX = markXRef.current
    const markY = markYRef.current
    const spanX = spanXRef.current
    const spanY = spanYRef.current
    const selection = selectionRef.current
    const size = sizeRef.current

    if (
      !sheet ||
      !zero ||
      !markX ||
      !markY ||
      !spanX ||
      !spanY ||
      !selection ||
      !size
    ) {
      return
    }

    const pointer = pointerRef.current
    const measured = pointer?.target.closest("[data-measure]")

    sheet.toggleAttribute("data-tracking", pointer !== null)
    sheet.toggleAttribute("data-measuring", Boolean(measured))

    if (!pointer) {
      return
    }

    const box = sheet.getBoundingClientRect()
    const zeroX = zero.getBoundingClientRect().left
    const rect = measured?.getBoundingClientRect()

    markX.style.transform = `translateX(${pointer.x - box.left}px)`
    markX.textContent = String(Math.round(pointer.x - zeroX))
    markY.style.transform = `translateY(${pointer.y - box.top}px)`
    markY.textContent = String(Math.round(pointer.y - box.top))

    if (!rect) {
      return
    }

    const left = rect.left - box.left
    const top = rect.top - box.top

    spanX.style.transform = `translateX(${left}px)`
    spanX.style.width = `${rect.width}px`
    spanY.style.transform = `translateY(${top}px)`
    spanY.style.height = `${rect.height}px`
    selection.style.transform = `translate(${left}px, ${top}px)`
    selection.style.width = `${rect.width}px`
    selection.style.height = `${rect.height}px`
    size.textContent = `${Math.round(rect.width)} × ${Math.round(rect.height)}`
  }

  useEffect(() => {
    // The paper moves under a still pointer.
    const handleScroll = () => {
      if (pointerRef.current) {
        draw()
      }
    }

    window.addEventListener("scroll", handleScroll, { passive: true })

    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const handlePointerMove = (event: ReactPointerEvent) => {
    if (event.pointerType !== "mouse" || !(event.target instanceof Element)) {
      return
    }

    pointerRef.current = {
      x: event.clientX,
      y: event.clientY,
      target: event.target,
    }
    draw()
  }

  const handlePointerLeave = () => {
    pointerRef.current = null
    draw()
  }

  return (
    <Tag {...props}>
      <div
        ref={sheetRef}
        data-tone={tone}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        className={cn(styles.sheet, "flex flex-col")}
      >
        <div aria-hidden="true" className={cn(styles.rulerX, "shrink-0")}>
          <i className={styles.ticksX} />
          {NUMBERS_X.map((value) => (
            <span
              key={value}
              className={styles.numberX}
              style={{ left: `calc(var(--zero) + ${value}px)` }}
            >
              {value}
            </span>
          ))}
          <i
            ref={zeroRef}
            className="absolute"
            style={{ left: "var(--zero)" }}
          />
          <i ref={spanXRef} className={styles.spanX} />
          <b ref={markXRef} className={cn(styles.markX, "font-normal")} />
          <i className={styles.corner} />
        </div>
        <div aria-hidden="true" className={styles.rulerY}>
          <i className={styles.ticksY} />
          {NUMBERS_Y.map((value) => (
            <span key={value} className={styles.numberY} style={{ top: value }}>
              {value}
            </span>
          ))}
          <i ref={spanYRef} className={styles.spanY} />
          <b ref={markYRef} className={cn(styles.markY, "font-normal")} />
        </div>
        <div aria-hidden="true">
          {tone === "blueprint" ? (
            hasGuides && <Guides />
          ) : (
            <>
              <i className={styles.grid} />
              <i className={styles.railLeftOuter} />
              <i className={styles.railLeft} />
              <i className={styles.railRight} />
              <i className={styles.railRightOuter} />
            </>
          )}
          {label && (
            <div className={styles.label}>
              <span>{label}</span>
            </div>
          )}
          <div ref={selectionRef} className={styles.selection}>
            <span ref={sizeRef} className={styles.size} />
          </div>
        </div>
        <div className={cn("flex-1", className)}>{children}</div>
      </div>
    </Tag>
  )
}
