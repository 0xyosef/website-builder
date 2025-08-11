
"use client"

import { useMemo } from "react"
import { DndContext, closestCenter, PointerSensor, useSensor, useSensors, type DragEndEvent } from "@dnd-kit/core"
import { SortableContext, verticalListSortingStrategy } from "@dnd-kit/sortable"
import { useBuilderStore } from "@/store/builder"
import { SectionRow } from "./ section-row"
import { SectionRenderer } from "./renderer"


export function Canvas() {
  const sections = useBuilderStore((s) => s.sections)
  const moveSection = useBuilderStore((s) => s.moveSection)
  const sensors = useSensors(useSensor(PointerSensor, { activationConstraint: { distance: 8 } }))

  const ids = useMemo(() => sections.map((s) => s.id), [sections])

  function onDragEnd(event: DragEndEvent) {
    const { active, over } = event
    if (!over || active.id === over.id) return
    const from = sections.findIndex((s) => s.id === active.id)
    const to = sections.findIndex((s) => s.id === over.id)
    if (from >= 0 && to >= 0) moveSection(from, to)
  }

  return (
    <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={onDragEnd}>
      <SortableContext items={ids} strategy={verticalListSortingStrategy}>
        <div className="w-full">
          {sections.length === 0 ? (
            <EmptyCanvas />
          ) : (
              sections.map((s, idx) => (
              <SectionRow key={s.id} id={s.id} index={idx}>
                <SectionRenderer type={s.type} props={s.props} id={s.id} />
              </SectionRow>
            ))
          )}

        </div>
      </SortableContext>
    </DndContext>
  )
}





function EmptyCanvas() {
  return (
    <div className="flex h-[60vh] items-center justify-center p-8">
      <div className="text-center">
        <div className="text-lg font-medium">Your page is empty</div>
        <div className="text-sm text-muted-foreground">Add sections from the library to start building.</div>
      </div>
    </div>
  )
}