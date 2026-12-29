import { Suspense } from "react"

import {
  VariantPicker,
  type Variant,
} from "@/components/views/boring/variants/picker"
import { SentenceVariant } from "@/components/views/boring/variants/sentence"
import { ShelfVariant } from "@/components/views/boring/variants/shelf"
import { TableVariant } from "@/components/views/boring/variants/table"

// Temporary: three layouts to choose from. Back to a single one once chosen.
const variants: Variant[] = [
  { id: "sentence", label: "Sentence", node: <SentenceVariant /> },
  { id: "table", label: "Table", node: <TableVariant /> },
  { id: "shelf", label: "Shelf", node: <ShelfVariant /> },
]

// The root layout already sets "/" as the canonical URL, so this view is not
// indexed as a second home page.
export default function Page() {
  return (
    <Suspense>
      <VariantPicker variants={variants} />
    </Suspense>
  )
}
