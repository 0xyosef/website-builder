
"use client"

import { type PropsWithChildren, useMemo } from "react"
import { useSortable } from "@dnd-kit/sortable"
import { CSS } from "@dnd-kit/utilities"
import { Button } from "@/components/ui/button"
import { Trash2, GripVertical, MousePointerIcon as MousePointerSquare } from "lucide-react"
import { cn } from "@/lib/utils"
import { useBuilderStore } from "@/store/builder"

export function SectionRow({ id, index, children }: PropsWithChildren<{ id: string; index: number }>) {
  const selectedId = useBuilderStore((s) => s.selectedId)
  const select = useBuilderStore((s) => s.select)
  const removeSection = useBuilderStore((s) => s.removeSection)

  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({ id })

  const style = useMemo(
    () => ({
      transform: CSS.Transform.toString(transform),
      transition,
    }),
    [transform, transition],
  )

  const isSelected = selectedId === id

  return (
    <div ref={setNodeRef} style={style} className={cn("group relative", isDragging && "z-10")}>
      <div
        className={cn(
          "relative border-b transition-colors",
          isSelected ? "ring-2 ring-primary" : "ring-0 ring-transparent",
        )}
      >
        <Toolbar
          isSelected={isSelected}
          onSelect={() => select(id)}
          onDelete={() => removeSection(id)}
          dragProps={{ attributes, listeners }}
          index={index}
        />
        <div className="cursor-pointer" onClick={() => select(id)}>
          {children}
        </div>
      </div>
    </div>
  )
}

function Toolbar({
  isSelected,
  onSelect,
  onDelete,
  dragProps,
  index,
}: {
  isSelected: boolean
  onSelect: () => void
  onDelete: () => void
  dragProps: { attributes: any; listeners: any }
  index: number
}) {
  return (
    <div className="pointer-events-none absolute left-2 right-2 top-2 z-[1] flex items-center justify-between opacity-0 transition-opacity group-hover:opacity-100">
      <div className="pointer-events-auto flex items-center gap-2">
        <Button
          size="icon"
          variant={isSelected ? "default" : "secondary"}
          aria-label="Select section"
          onClick={onSelect}
        >
          <MousePointerSquare className="h-4 w-4" />
        </Button>
        <div
          className="flex items-center gap-1 rounded-md border bg-background px-2 py-1 text-xs text-muted-foreground"
          aria-label="Section index"
        >
          {"#" + (index + 1)}
        </div>
      </div>
      <div className="pointer-events-auto flex items-center gap-2">
        <Button
          size="icon"
          variant="ghost"
          aria-label="Drag to reorder"
          {...dragProps.attributes}
          {...dragProps.listeners}
        >
          <GripVertical className="h-4 w-4" />
        </Button>
        <Button size="icon" variant="destructive" aria-label="Delete section" onClick={onDelete}>
          <Trash2 className="h-4 w-4" />
        </Button>
      </div>
    </div>
  )
}