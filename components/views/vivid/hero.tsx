import type { CSSProperties } from "react"

import { ExternalLink } from "@/components/external-link"
import styles from "@/components/views/vivid/hero.module.css"
import { Machine } from "@/components/views/vivid/machine/machine"
import { Column } from "@/components/views/vivid/paper"
import { PushLayer } from "@/components/views/vivid/push-back"
import sheet from "@/components/views/vivid/sheet.module.css"
import { homeAbout } from "@/constants/home/about"
import { homeIntro } from "@/constants/home/intro"
import { portfolioContact } from "@/constants/portfolio/contact"
import { cn } from "@/lib/utils"

// The pattern is measured in its own units. Its frame is a golden rectangle: a
// square, and a smaller golden rectangle on top. The circles are centred on the
// line between the two,
const WIDTH = 760
const HEIGHT = 1230
const SECTION = HEIGHT - WIDTH
const AXIS = WIDTH / 2

const FAR = 6000

// Each 1.618 times the one before. The second one touches the top of the frame,
// and the third one the bottom.
const RADII = [290, 470, 760, 1230, 1990]

// A line through two points, run on past the edges of the screen.
const getLine = (x1: number, y1: number, x2: number, y2: number) => {
  const slope = (y2 - y1) / (x2 - x1)

  return `M${x1 - FAR} ${y1 - FAR * slope}L${x2 + FAR} ${y2 + FAR * slope}`
}

const LINES = [
  // The diagonals of the frame.
  getLine(0, HEIGHT, WIDTH, 0),
  getLine(0, 0, WIDTH, HEIGHT),
  // The diagonals of the smaller rectangle. They cross the first two at right
  // angles, which is how one is found from the other.
  getLine(0, 0, WIDTH, SECTION),
  getLine(0, SECTION, WIDTH, 0),
  ...[0, SECTION, HEIGHT].map((y) => `M${-FAR} ${y}H${FAR}`),
  ...[0, AXIS, WIDTH].map((x) => `M${x} ${-FAR / 2}V${FAR}`),
]

const Pattern = () => (
  <div aria-hidden="true" className={styles.pattern}>
    <svg viewBox={`0 0 ${WIDTH} ${HEIGHT}`}>
      <g className={styles.lines}>
        {LINES.map((line) => (
          <path key={line} pathLength={1} d={line} />
        ))}
        {RADII.map((radius) => (
          <circle
            key={radius}
            pathLength={1}
            cx={AXIS}
            cy={SECTION}
            r={radius}
          />
        ))}
      </g>
    </svg>
  </div>
)

// What the work is made of. Each word comes out from behind the machine and flies
// off at its own angle, in degrees clockwise from the right.
const WORDS = [
  { text: "spring()", angle: 14, size: 18 },
  { text: ".tsx", angle: 196, size: 18 },
  { text: "60fps", angle: 338, size: 15 },
  { text: "npm publish", angle: 33, size: 13 },
  { text: "ease-out", angle: 159, size: 15 },
  { text: "8px", angle: 212, size: 13 },
  { text: "<canvas>", angle: 172, size: 18 },
  { text: "uniform float", angle: 356, size: 13 },
  { text: ":hover", angle: 152, size: 18 },
  { text: "scale(0.97)", angle: 24, size: 15 },
  { text: ".glb", angle: 326, size: 18 },
  { text: "useRef()", angle: 187, size: 13 },
  { text: "Aa", angle: 72, size: 18 },
  { text: "{ }", angle: 5, size: 18 },
  { text: "rounded-xl", angle: 204, size: 15 },
  { text: "z-index", angle: 112, size: 13 },
  { text: "drag", angle: 347, size: 15 },
  { text: "border-radius", angle: 166, size: 13 },
  { text: "0.618", angle: 19, size: 13 },
  { text: "shader", angle: 220, size: 15 },
  { text: "gap-4", angle: 60, size: 15 },
  { text: "opacity", angle: 180, size: 15 },
  { text: "~/", angle: 317, size: 13 },
  { text: "onClick", angle: 100, size: 13 },
]

// Seconds from behind the machine to the edge, and between one word and the next.
const FLIGHT = 10
const INTERVAL = FLIGHT / WORDS.length

const Words = () => (
  <div aria-hidden="true" className={styles.words}>
    {WORDS.map(({ text, angle, size }, index) => {
      const radians = (angle * Math.PI) / 180

      return (
        <span
          key={text}
          style={
            {
              "--x": Math.cos(radians).toFixed(3),
              "--y": Math.sin(radians).toFixed(3),
              // Leans the way it flies, but only a little.
              "--tilt": `${(Math.sin(radians * 2) * 9).toFixed(1)}deg`,
              fontSize: size,
              animationDuration: `${FLIGHT}s`,
              animationDelay: `${(0.9 + index * INTERVAL).toFixed(2)}s`,
            } as CSSProperties
          }
        >
          {text}
        </span>
      )
    })}
  </div>
)

const HEADLINE = homeIntro.tagline.split(/(?<=\.) /)

// A machine in the middle of the pattern. It lies apart, and when it is put
// together it runs, and words fly out from behind it. When the next sheet comes
// up, the parts sink back one after another, from the bottom to the top.
export const Hero = () => (
  <Column className="@container">
    <div className={styles.stage}>
      <PushLayer
        as="h1"
        from={0.24}
        to={0.95}
        depth={460}
        id="intro-title"
        className={cn(
          sheet.halo,
          styles.headline,
          "leading-[1.08] font-medium tracking-[-0.04em] text-balance"
        )}
      >
        {HEADLINE.map((sentence, index) => (
          <span
            key={sentence}
            className={cn("block", index > 0 && "text-muted-foreground")}
          >
            {sentence}{" "}
          </span>
        ))}
      </PushLayer>
      <PushLayer from={0.1} to={0.85} depth={620} className={styles.figure}>
        <Pattern />
        <Machine behind={<Words />} />
      </PushLayer>
      <PushLayer
        as="p"
        from={0.04}
        to={0.5}
        depth={420}
        className={cn(
          sheet.halo,
          styles.body,
          "text-pretty text-muted-foreground lg:text-sm lg:leading-normal xl:text-base"
        )}
      >
        {homeAbout.body}
      </PushLayer>
      <PushLayer
        as="ul"
        from={0}
        to={0.4}
        depth={420}
        className={cn(
          sheet.halo,
          styles.links,
          "flex flex-wrap gap-x-5 gap-y-1 text-lg"
        )}
      >
        <li>
          <ExternalLink href={`mailto:${portfolioContact.email}`}>
            Email
          </ExternalLink>
        </li>
        <li>
          <ExternalLink href={portfolioContact.bookingHref}>
            Book a call
          </ExternalLink>
        </li>
      </PushLayer>
    </div>
  </Column>
)
