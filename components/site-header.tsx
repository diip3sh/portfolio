"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"

import { SiteSound } from "@/components/site-sound"
import { ViewSwitch } from "@/components/view-switch"
import { homeIntro } from "@/constants/home/intro"
import { homeSections } from "@/constants/home/sections"
import { getHomeHref, getView } from "@/lib/views"

export const SiteHeader = () => {
  const pathname = usePathname()
  const view = getView(pathname)
  const homeHref = getHomeHref(view)

  // The vivid pages and the boring home page have these controls inside them.
  if (view === "vivid" || pathname === homeHref) {
    return null
  }

  return (
    <header className="sticky top-0 z-50 flex h-14 items-center justify-between gap-4 border-b bg-background px-4 text-sm md:px-8 print:hidden">
      <Link
        href={homeHref}
        data-ruido
        data-ruido-emphasis="subtle"
        className="py-2 font-medium"
      >
        {homeIntro.name}
      </Link>
      <nav aria-label="Sections" className="hidden gap-5 md:flex">
        {homeSections.map((section) => (
          <Link
            key={section.id}
            href={`${homeHref}#${section.id}`}
            data-ruido
            data-ruido-emphasis="subtle"
            className="py-2 text-muted-foreground hover:text-foreground"
          >
            {section.label}
          </Link>
        ))}
      </nav>
      <div className="flex items-center gap-5">
        <SiteSound />
        <ViewSwitch />
      </div>
    </header>
  )
}
