"use client"

import { useCallback, useEffect, useLayoutEffect, useRef } from "react"

const MIN_SIZE = 15
const MAX_SIZE = 220
const LINE_HEIGHT = 1.02
const MAX_LINE_HEIGHT = 1.14
const DURATION = 520
const EASING = "cubic-bezier(0.32, 0.72, 0, 1)"

type Snapshot = {
  size: number
  rects: Map<HTMLElement, DOMRect>
}

const getWords = (element: HTMLElement) => [
  ...element.querySelectorAll<HTMLElement>("[data-word]"),
]

// Sets the text as large as its box allows, so it always fills the screen. When
// `layoutKey` changes, the words travel to their new places.
export const useFitText = (layoutKey: string | null) => {
  const boxRef = useRef<HTMLDivElement>(null)
  const textRef = useRef<HTMLDivElement>(null)
  const snapshotRef = useRef<Snapshot | null>(null)

  const fit = useCallback(() => {
    const box = boxRef.current
    const element = textRef.current

    if (!box || !element) {
      return 0
    }

    // A word on its way would count as text that does not fit.
    element
      .getAnimations({ subtree: true })
      .filter((animation) => animation.id === "word")
      .forEach((animation) => animation.cancel())

    const { clientHeight, clientWidth } = box
    element.style.lineHeight = String(LINE_HEIGHT)

    let low = MIN_SIZE
    let high = MAX_SIZE

    while (high - low > 0.25) {
      const middle = (low + high) / 2
      element.style.fontSize = `${middle}px`

      if (
        element.offsetHeight <= clientHeight &&
        element.scrollWidth <= clientWidth
      ) {
        low = middle
      } else {
        high = middle
      }
    }

    element.style.fontSize = `${low}px`

    // Spreads what is left over between the lines.
    const slack = clientHeight / element.offsetHeight
    element.style.lineHeight = String(
      Math.min(MAX_LINE_HEIGHT, Math.max(1, slack) * LINE_HEIGHT)
    )

    if (element.offsetHeight > clientHeight) {
      element.style.lineHeight = String(LINE_HEIGHT)
    }

    return low
  }, [])

  // Call right before the layout changes.
  const takeSnapshot = useCallback(() => {
    const element = textRef.current

    if (element) {
      snapshotRef.current = {
        size: parseFloat(element.style.fontSize),
        rects: new Map(
          getWords(element).map((word) => [word, word.getBoundingClientRect()])
        ),
      }
    }
  }, [])

  useLayoutEffect(() => {
    const element = textRef.current
    const snapshot = snapshotRef.current
    snapshotRef.current = null

    const size = fit()

    if (
      !element ||
      !snapshot ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return
    }

    const moves = getWords(element).flatMap((word) => {
      const from = snapshot.rects.get(word)
      const to = word.getBoundingClientRect()

      return from
        ? [{ word, x: from.left - to.left, y: from.top - to.top }]
        : []
    })

    for (const { word, x, y } of moves) {
      word.animate(
        [
          {
            transform: `translate(${x}px, ${y}px) scale(${snapshot.size / size})`,
          },
          { transform: "none" },
        ],
        { id: "word", duration: DURATION, easing: EASING }
      )
    }
  }, [fit, layoutKey])

  useEffect(() => {
    const box = boxRef.current

    if (!box) {
      return
    }

    const observer = new ResizeObserver(() => fit())
    observer.observe(box)
    void document.fonts.ready.then(fit)

    return () => observer.disconnect()
  }, [fit])

  return { boxRef, textRef, takeSnapshot }
}
