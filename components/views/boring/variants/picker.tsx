"use client"

import { useSearchParams } from "next/navigation"
import { useEffect, useState, type ReactNode } from "react"

// Temporary: lets us compare layouts of the boring view on the real page.
// Delete this folder's picker once one is chosen.

const PARAM = "__variant"

export type Variant = {
  id: string
  label: string
  node: ReactNode
}

type VariantPickerProps = {
  variants: Variant[]
}

const selectVariant = (id: string) => {
  const url = new URL(window.location.href)
  url.searchParams.set(PARAM, id)
  // Next.js keeps useSearchParams in step with this, without a navigation.
  window.history.replaceState(null, "", url)
}

export const VariantPicker = ({ variants }: VariantPickerProps) => {
  const [isHidden, setIsHidden] = useState(false)
  const requestedId = useSearchParams().get(PARAM)
  const active =
    variants.find((variant) => variant.id === requestedId) ?? variants[0]

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (
        event.defaultPrevented ||
        event.metaKey ||
        event.ctrlKey ||
        event.altKey ||
        (event.target instanceof HTMLElement &&
          event.target.closest("input, textarea, select, [contenteditable]"))
      ) {
        return
      }

      if (event.key.toLowerCase() === "h") {
        setIsHidden((previous) => !previous)
      }

      const variant = variants[Number(event.key) - 1]

      if (variant) {
        selectVariant(variant.id)
      }
    }

    window.addEventListener("keydown", handleKeyDown)

    return () => window.removeEventListener("keydown", handleKeyDown)
  }, [variants])

  return (
    <div className="flex h-dvh flex-col overflow-hidden">
      <div key={active.id} className="min-h-0 flex-1">
        {active.node}
      </div>
      {!isHidden && (
        <nav
          aria-label="Variants"
          className="flex shrink-0 items-center gap-1 bg-[#141414] px-2 py-1 text-[13px] text-white"
        >
          {variants.map((variant, index) => (
            <button
              key={variant.id}
              type="button"
              aria-pressed={variant === active}
              onClick={() => selectVariant(variant.id)}
              className="cursor-pointer rounded-md px-3 py-2 leading-none text-white/65 hover:text-white aria-pressed:bg-white/15 aria-pressed:text-white"
            >
              {index + 1} {variant.label}
            </button>
          ))}
          <span className="ms-auto px-2 text-white/65 max-md:hidden">
            H hides this bar
          </span>
        </nav>
      )}
    </div>
  )
}
