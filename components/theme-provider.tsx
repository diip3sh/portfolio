"use client"

import { usePathname } from "next/navigation"
import * as React from "react"
import { ThemeProvider as NextThemesProvider, useTheme } from "next-themes"

import { getView } from "@/lib/views"

function ThemeProvider({
  children,
  ...props
}: React.ComponentProps<typeof NextThemesProvider>) {
  const view = getView(usePathname())

  return (
    <NextThemesProvider
      attribute="class"
      defaultTheme="dark"
      enableSystem
      // The vivid view has its own colours; only the boring one follows the theme.
      forcedTheme={view === "vivid" ? "light" : undefined}
      disableTransitionOnChange
      {...props}
    >
      <ThemeHotkey />
      {children}
    </NextThemesProvider>
  )
}

function isTypingTarget(target: EventTarget | null) {
  if (!(target instanceof HTMLElement)) {
    return false
  }

  return (
    target.isContentEditable ||
    target.tagName === "INPUT" ||
    target.tagName === "TEXTAREA" ||
    target.tagName === "SELECT"
  )
}

function ThemeHotkey() {
  const { forcedTheme, resolvedTheme, setTheme } = useTheme()

  React.useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if (forcedTheme || event.defaultPrevented || event.repeat) {
        return
      }

      if (event.metaKey || event.ctrlKey || event.altKey) {
        return
      }

      if (event.key.toLowerCase() !== "d") {
        return
      }

      if (isTypingTarget(event.target)) {
        return
      }

      const isDark =
        resolvedTheme === "dark" ||
        (resolvedTheme === undefined &&
          document.documentElement.classList.contains("dark"))

      setTheme(isDark ? "light" : "dark")
    }

    window.addEventListener("keydown", onKeyDown)

    return () => {
      window.removeEventListener("keydown", onKeyDown)
    }
  }, [forcedTheme, resolvedTheme, setTheme])

  return null
}

export { ThemeProvider }
