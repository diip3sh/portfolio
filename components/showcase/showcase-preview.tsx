"use client"

import { showcaseComponentRegistry } from "@/components/showcase/showcase-component-registry"

type ShowcasePreviewProps = {
  componentKey: string
}

export const ShowcasePreview = ({ componentKey }: ShowcasePreviewProps) => {
  const ShowcaseComponent = showcaseComponentRegistry[componentKey]

  if (!ShowcaseComponent) {
    return null
  }

  return (
    <div className="relative flex min-h-[480px] w-full items-center justify-center overflow-hidden font-mono">
      <ShowcaseComponent />
    </div>
  )
}
