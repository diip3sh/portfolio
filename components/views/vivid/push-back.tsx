"use client"

import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from "motion/react"
import {
  createContext,
  useContext,
  useRef,
  type FocusEvent,
  type ReactNode,
} from "react"
import useMeasure from "react-use-measure"

import styles from "@/components/views/vivid/push-back.module.css"

// How far the sheet in front has come, from 0 to 1.
const ProgressContext = createContext<MotionValue<number> | null>(null)

// Takes the steps out of a mouse wheel, without bouncing.
const SPRING = { stiffness: 260, damping: 40, mass: 0.6, restDelta: 0.0005 }

// Leaves fast and settles, as something pushed does.
const easeOut = (value: number) => 1 - (1 - value) ** 2

// While it moves, the browser scales the picture it has instead of drawing the
// part again for every frame.
const getWillChange = (value: number) =>
  value > 0 && value < 1 ? "transform" : "auto"

type PushBackProps = {
  // The sheet that is pushed back.
  back: ReactNode
  // The sheet that slides over it.
  children: ReactNode
}

export const PushBack = ({ back, children }: PushBackProps) => {
  const frontRef = useRef<HTMLDivElement>(null)
  const [backRef, { height }] = useMeasure({ offsetSize: true })
  const isReduced = useReducedMotion()
  const { scrollYProgress } = useScroll({
    target: frontRef,
    offset: ["start end", "start start"],
  })
  const smooth = useSpring(scrollYProgress, SPRING)
  const progress = useTransform(() => (isReduced ? 0 : smooth.get()))

  // None at rest, so that text is drawn as sharp as anywhere else.
  const transform = useTransform(progress, (value) =>
    value > 0
      ? `perspective(1600px) scale(${1 - 0.14 * value}) rotateX(${7 * value}deg)`
      : "none"
  )
  const willChange = useTransform(progress, getWillChange)
  const shade = useTransform(progress, [0, 1], [0, 0.2])
  const shadow = useTransform(progress, [0, 0.12], [0, 1])

  // The browser takes a covered link for a visible one, as it is on the screen.
  const handleFocus = (event: FocusEvent<HTMLElement>) => {
    const front = frontRef.current

    if (!front || isReduced || !event.target.matches(":focus-visible")) {
      return
    }

    const covered =
      event.target.getBoundingClientRect().bottom -
      front.getBoundingClientRect().top

    if (covered > 0) {
      window.scrollBy({ top: -covered - 24, behavior: "instant" })
    }
  }

  return (
    <ProgressContext value={progress}>
      <div className={styles.desk}>
        <div
          ref={backRef}
          onFocus={handleFocus}
          className={styles.back}
          // A sheet taller than the screen is read to its end first.
          style={{ top: `min(0px, calc(100svh - ${height}px))` }}
        >
          <motion.div
            className={styles.sheet}
            style={{ transform, willChange }}
          >
            {back}
            <motion.div
              aria-hidden="true"
              className={styles.shade}
              style={{ opacity: shade }}
            />
          </motion.div>
        </div>
        <div aria-hidden="true" className={styles.hold} />
        <div ref={frontRef} className={styles.front}>
          <motion.div
            aria-hidden="true"
            className={styles.shadow}
            style={{ opacity: shadow }}
          />
          {children}
        </div>
      </div>
    </ProgressContext>
  )
}

const LAYERS = {
  div: motion.div,
  h1: motion.h1,
  p: motion.p,
  ul: motion.ul,
}

type PushLayerProps = {
  as?: keyof typeof LAYERS
  // When it starts and stops, as parts of the whole push.
  from: number
  to: number
  // How far back it ends up, in pixels. The parent sets the perspective.
  depth: number
  id?: string
  className?: string
  children: ReactNode
}

// A part of the sheet that sinks further than the paper, in its own time.
export const PushLayer = ({
  as = "div",
  from,
  to,
  depth,
  ...props
}: PushLayerProps) => {
  const progress = useContext(ProgressContext)
  const Layer = LAYERS[as] as typeof motion.div
  const pushed = useTransform(() => {
    const value = ((progress?.get() ?? 0) - from) / (to - from)

    return easeOut(Math.min(1, Math.max(0, value)))
  })
  const transform = useTransform(pushed, (value) =>
    value > 0 ? `translateZ(${-depth * value}px)` : "none"
  )
  const willChange = useTransform(pushed, getWillChange)
  const opacity = useTransform(pushed, [0, 0.35, 1], [1, 1, 0.15])

  return <Layer {...props} style={{ transform, willChange, opacity }} />
}
