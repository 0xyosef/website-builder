"use client"

import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { useBuilderStore } from "@/store/builder";
import { Plus, Search } from "lucide-react";
import { useMemo, useState } from "react";
import { newInstance, TEMPLATES } from "../templates";
import type { Section } from "@/type/section";
import { Button } from "@/components/ui/button";


export function SidebarContent() {
  const addSection = useBuilderStore((s) => s.addSection)
  const [query, setQuery] = useState("")

  const items = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return TEMPLATES
    return TEMPLATES.filter(
      (t) =>
        t.label.toLowerCase().includes(q) ||
        (t.description?.toLowerCase().includes(q) ?? false) ||
        t.type.includes(q as any),
    )
  }, [query])

  return (
    <div className="flex h-full flex-col">
      <div className="p-3">
        <div className="text-sm font-medium">Section Library</div>
        <div className="mt-2 flex items-center gap-2">
          <div className="relative w-full">
            <Search className="pointer-events-none absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search sections..."
              className="pl-8"
            />
          </div>
        </div>
      </div>
      <ScrollArea className="flex-1">
        <div className="grid gap-2 p-3">
          {items.map((tpl) => (
            <LibraryCard key={tpl.type} template={tpl} onAdd={() => addSection(newInstance(tpl.type))} />
          ))}
        </div>
      </ScrollArea>
    </div>
  )
}


function LibraryCard({ template, onAdd }: { template: Section; onAdd: () => void }) {
  return (
    <div className="group rounded-lg border bg-background p-3 transition-colors hover:bg-accent">
      <div className="flex items-start justify-between gap-3">
        <div>
          <div className="text-sm font-medium">{template.label}</div>
          {template.description ? <div className="text-xs text-muted-foreground">{template.description}</div> : null}
        </div>
        <Button size="icon" variant="secondary" onClick={onAdd} aria-label={`Add ${template.label}`}>
          <Plus className="h-4 w-4" />
        </Button>
      </div>
    </div>
  )
}
