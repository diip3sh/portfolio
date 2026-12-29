import type { ReactNode } from "react"

import { cn } from "@/lib/utils"

type RowProps = {
  id: string
  label: string
  children: ReactNode
  className?: string
}

// The one layout of the boring view: a label on the left, content on the right.
export const Row = ({ id, label, children, className }: RowProps) => (
  <section
    id={id}
    data-view-anchor
    aria-labelledby={`${id}-title`}
    className={cn(
      "grid gap-3 border-t py-6 md:grid-cols-[10rem_1fr] md:gap-8 print:grid-cols-[7rem_1fr] print:gap-4 print:py-3",
      className
    )}
  >
    <h2 id={`${id}-title`} className="font-medium">
      {label}
    </h2>
    <div className="min-w-0">{children}</div>
  </section>
)
