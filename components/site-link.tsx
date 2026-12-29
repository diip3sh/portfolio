import Link from "next/link"
import type { ReactNode } from "react"

import { cn } from "@/lib/utils"

type SiteLinkProps = {
  href: string
  children: ReactNode
  className?: string
}

export const SiteLink = ({ href, children, className }: SiteLinkProps) => (
  <Link
    href={href}
    data-ruido
    data-ruido-emphasis="subtle"
    className={cn("underline underline-offset-4", className)}
  >
    {children}
  </Link>
)
