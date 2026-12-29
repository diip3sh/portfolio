import type { ReactNode } from "react"

import { cn } from "@/lib/utils"

type ExternalLinkProps = {
  href: string
  children: ReactNode
  className?: string
}

export const ExternalLink = ({
  href,
  children,
  className,
}: ExternalLinkProps) => (
  <a
    href={href}
    // Mail links would leave an empty tab behind.
    {...(href.startsWith("https:") && {
      target: "_blank",
      rel: "noreferrer",
    })}
    data-ruido
    data-ruido-emphasis="subtle"
    className={cn("underline underline-offset-4", className)}
  >
    {children}
  </a>
)
