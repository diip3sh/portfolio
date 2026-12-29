"use client"

import type {
  CSSProperties,
  MouseEvent,
  PointerEvent,
  ReactNode,
  RefObject,
} from "react"
import { useEffect, useRef, useState } from "react"

import { SiteLink } from "@/components/site-link"
import {
  getNearestPart,
  getPartAt,
  getShift,
  toMachine,
} from "@/components/views/vivid/machine/hit"
import styles from "@/components/views/vivid/machine/machine.module.css"
import {
  PART_IDS,
  TOGETHER_SCALE,
  VIEW,
  type PartId,
} from "@/components/views/vivid/machine/world"

// Until the last part has landed.
const CLOSING_MS = 1100

// The words behind the machine fade out before they stop.
const FADE_MS = 350

// The style sheet moves the toys, for as long as they can be seen.
const useInView = (rootRef: RefObject<HTMLElement | null>) => {
  useEffect(() => {
    const root = rootRef.current

    if (!root) {
      return
    }

    const observer = new IntersectionObserver(([entry]) =>
      root.toggleAttribute("data-in-view", entry.isIntersecting)
    )

    observer.observe(root)

    return () => observer.disconnect()
  }, [rootRef])
}

const useWords = (
  rootRef: RefObject<HTMLElement | null>,
  isTogether: boolean
) => {
  useEffect(() => {
    if (isTogether) {
      rootRef.current?.setAttribute("data-words", "")

      return
    }

    const timer = window.setTimeout(
      () => rootRef.current?.removeAttribute("data-words"),
      FADE_MS
    )

    return () => window.clearTimeout(timer)
  }, [rootRef, isTogether])
}

type Item = {
  id: PartId
  label: string
  // Where its floor is.
  top: string
  // How far it goes as the machine closes.
  move: string
}

type WorkbenchProps = { items: Item[]; behind: ReactNode; children: ReactNode }

// The machine closes around the part under the mouse, and each part leads to its
// section. The names beside it are the links; the parts pass their clicks on to
// them.
export const Workbench = ({ items, behind, children }: WorkbenchProps) => {
  const rootRef = useRef<HTMLDivElement>(null)
  const boxRef = useRef<HTMLDivElement>(null)
  const closedAtRef = useRef(0)
  const [active, setActive] = useState<PartId>()
  const [isHovered, setIsHovered] = useState(false)
  const [isPinned, setIsPinned] = useState(false)
  // Where it closes: around which part, and how far from the middle.
  const [place, setPlace] = useState<{ from: PartId; shift: number }>({
    from: "contact",
    shift: 0,
  })
  const isTogether = isHovered || isPinned

  useInView(rootRef)
  useWords(rootRef, isTogether)

  const getPoint = (event: MouseEvent) => {
    const box = boxRef.current?.getBoundingClientRect()

    return box
      ? {
          x: ((event.clientX - box.left) / box.width) * VIEW.width,
          y: ((event.clientY - box.top) / box.height) * VIEW.height,
        }
      : { x: 0, y: 0 }
  }
  const findPart = (event: MouseEvent) =>
    isTogether
      ? getPartAt(toMachine(getPoint(event), place.shift), true)
      : getPartAt(getPoint(event), false)

  const handleEnter = (event: PointerEvent) => {
    if (event.pointerType !== "mouse") {
      return
    }

    setIsHovered(true)

    if (isPinned) {
      setActive(findPart(event))

      return
    }

    const point = getPoint(event)
    const id = getNearestPart(point)

    setActive(id)
    setPlace({ from: id, shift: getShift(id, point) })
    closedAtRef.current = event.timeStamp + CLOSING_MS
  }
  const handleMove = (event: PointerEvent) => {
    // The part it closes around stays the one until all of them have landed.
    if (isHovered && event.timeStamp > closedAtRef.current) {
      setActive(findPart(event))
    }
  }
  const handleLeave = () => {
    setIsHovered(false)
    setActive(undefined)
  }
  const handleClick = (event: MouseEvent) => {
    const id = isHovered ? active : findPart(event)
    const { ctrlKey, metaKey, shiftKey } = event

    // With the same keys held, so it can be opened in a new tab.
    rootRef.current?.querySelector(`li[data-section="${id}"] a`)?.dispatchEvent(
      new window.MouseEvent("click", {
        bubbles: true,
        cancelable: true,
        ctrlKey,
        metaKey,
        shiftKey,
      })
    )
  }
  const handleToggle = () => {
    setPlace({ from: "contact", shift: 0 })
    setIsPinned((current) => !current)
  }

  return (
    <div
      ref={rootRef}
      className={styles.bench}
      data-together={isTogether || undefined}
      data-active={active}
      style={
        {
          "--scale": TOGETHER_SCALE,
          "--from": PART_IDS.indexOf(place.from),
          "--shift": `${((place.shift / VIEW.height) * 100).toFixed(2)}cqh`,
        } as CSSProperties
      }
    >
      {behind}
      <div ref={boxRef} className={styles.box}>
        <div aria-hidden="true" className={styles.machine}>
          {children}
        </div>
        <div
          aria-hidden="true"
          className={styles.region}
          onPointerEnter={handleEnter}
          onPointerMove={handleMove}
          onPointerLeave={handleLeave}
          onClick={handleClick}
        />
        <nav aria-label="Sections">
          <ul>
            {items.map(({ id, label, top, move }) => (
              <li
                key={id}
                data-section={id}
                className={styles.item}
                style={{ top, "--move": move } as CSSProperties}
                onPointerEnter={() => setActive(id)}
                onPointerLeave={() => setActive(undefined)}
                onFocus={() => setActive(id)}
                onBlur={() => setActive(undefined)}
              >
                <i aria-hidden="true" className={styles.leader} />
                <SiteLink href={`/#${id}`} className={styles.link}>
                  {label}
                </SiteLink>
              </li>
            ))}
          </ul>
        </nav>
      </div>
      <button
        type="button"
        aria-pressed={isPinned}
        aria-label="Put the machine together"
        data-ruido="toggle"
        className={styles.toggle}
        onClick={handleToggle}
      >
        {isTogether ? "Take apart" : "Put together"}
      </button>
    </div>
  )
}
