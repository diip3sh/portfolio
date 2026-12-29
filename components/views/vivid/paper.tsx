import type { ReactNode } from "react"

import styles from "@/components/views/vivid/sheet.module.css"
import { cn } from "@/lib/utils"

// The parts that go on a Sheet.

type PaperProps = {
  children: ReactNode
  className?: string
}

// Holds the sheets of a page, and sets the grid they share.
export const Paper = ({ children, className }: PaperProps) => (
  <div className={cn(styles.page, className)}>{children}</div>
)

export const Column = ({ children, className }: PaperProps) => (
  <div className={cn(styles.column, className)}>{children}</div>
)

export const Bleed = ({ children, className }: PaperProps) => (
  <div className={cn(styles.bleed, className)}>{children}</div>
)

// Dashed construction lines, in place of the squares on the blue sheets. Counted
// from the content column, and longer than any screen where they cross it.
export const Guides = () => (
  <div aria-hidden="true" className={styles.guides}>
    <svg fill="none" stroke="currentColor" strokeDasharray="9 6">
      {/* Just outside the column, clear of the text that starts on it. */}
      <path d="M-14 -10V9999" />
      <line x1="50%" x2="50%" y1="-10" y2="100%" className="max-md:hidden" />
      <svg x="100%" overflow="visible">
        <path d="M14 -10V9999" />
      </svg>
      <circle cx="0" cy="50%" />
      <circle cx="100%" cy="50%" />
      <line x1="58%" x2="112%" y1="12%" y2="100%" className="max-md:hidden" />
      <svg y="100%" overflow="visible">
        <path d="M-3000 -28H6000" />
      </svg>
    </svg>
  </div>
)
