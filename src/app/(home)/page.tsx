import type { Metadata } from "next"
import Hero from "./_components/hero"

export const metadata: Metadata = {
  title: "Mini Website Builder",
  description: "Click-to-add sections, live preview, drag-to-reorder, import/export JSON.",
}

export default function Page() {
  return (
    <div className="flex flex-col">
			<Hero />
		</div>
  )
}
