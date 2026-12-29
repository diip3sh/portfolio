"use client"

import { useId, useState } from "react"

import { ShowcasePreview } from "@/components/showcase/showcase-preview"
import type { PlaygroundItem } from "@/constants/home/selection"

const PlaygroundEntry = ({ title, componentKey }: PlaygroundItem) => {
  const id = useId()
  const [isOpen, setIsOpen] = useState(false)

  return (
    <li>
      <h3>
        <button
          type="button"
          aria-expanded={isOpen}
          aria-controls={id}
          data-ruido="toggle"
          onClick={() => setIsOpen(!isOpen)}
          className="flex cursor-pointer gap-2 py-1.5 text-left hover:underline"
        >
          <span aria-hidden="true" className="w-3">
            {isOpen ? "−" : "+"}
          </span>
          {title}
        </button>
      </h3>
      {/* Demos load only when opened, which keeps this view light. */}
      <div id={id} hidden={!isOpen} className="my-3 border">
        {isOpen && <ShowcasePreview componentKey={componentKey} />}
      </div>
    </li>
  )
}

type PlaygroundListProps = {
  items: PlaygroundItem[]
}

export const PlaygroundList = ({ items }: PlaygroundListProps) => (
  <ul>
    {items.map((item) => (
      <PlaygroundEntry key={item.componentKey} {...item} />
    ))}
  </ul>
)
