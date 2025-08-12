"use client"

import { useMemo } from "react"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import { Plus, Settings, X } from "lucide-react"
import { useBuilderStore } from "@/store/builder"
import { TEMPLATES } from "@/app/builder/_components/templates"
import type { FieldMeta } from "@/type/section"
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "../ui/sheet"

export function Inspector() {
  return (
    <>
      <DesktopInspector />
      <MobileInspector />
    </>
  )
}

function DesktopInspector() {
  const selectedId = useBuilderStore((s) => s.selectedId)
  const sections = useBuilderStore((s) => s.sections)
  const updateProp = useBuilderStore((s) => s.updateProp)

  const section = sections.find((x) => x.id === selectedId) ?? null
  const template = useMemo(() => (section ? (TEMPLATES.find((t) => t.type === section.type) ?? null) : null), [section])

  if (!selectedId || !section || !template) {
    return (
      <div className="hidden md:flex h-full flex-col">
        <div className="p-3">
          <div className="text-sm font-medium">Inspector</div>
        </div>
        <Separator />
        <div className="flex flex-1 items-center justify-center p-6">
          <div className="text-center text-sm text-muted-foreground">Select a section to edit its properties.</div>
        </div>
      </div>
    )
  }

  return (
    <div className="hidden md:flex h-full flex-col">
      <div className="p-3">
        <div className="text-sm font-medium">Inspector</div>
        <div className="text-xs text-muted-foreground">{template.label}</div>
      </div>
      <Separator />
      <ScrollArea className="flex-1">
        <div className="grid gap-4 p-3">
          {template.fields.map((f) => (
            <FieldEditor
              key={f.key}
              meta={f}
              // @ts-ignore
              value={section.props[f.key]}
              onChange={(val) => updateProp(section.id, f.key, val)}
            />
          ))}
        </div>
      </ScrollArea>
    </div>
  )
}

function MobileInspector() {
  const selectedId = useBuilderStore((s) => s.selectedId)
  const sections = useBuilderStore((s) => s.sections)
  const updateProp = useBuilderStore((s) => s.updateProp)

  const section = sections.find((x) => x.id === selectedId) ?? null
  const template = useMemo(() => (section ? (TEMPLATES.find((t) => t.type === section.type) ?? null) : null), [section])

  return (
    <div className="md:hidden">
      <Sheet>
        <SheetTrigger asChild>
          <Button 
            size="sm" 
            variant="outline"
            className="fixed bottom-4 right-4 z-50 shadow-lg"
            disabled={!selectedId || !section}
          >
            <Settings className="h-4 w-4" />
          </Button>
        </SheetTrigger>
        <SheetContent side="bottom" className="h-[80vh] ">
          <SheetHeader>
            <SheetTitle>Inspector</SheetTitle>
            {template && <div className="text-xs text-muted-foreground">{template.label}</div>}
          </SheetHeader>
          <ScrollArea className="flex-1 mt-4">
            <div className="grid gap-4 p-3">
              {template?.fields.map((f) => (
                <FieldEditor
                  key={f.key}
                  meta={f}
                  // @ts-ignore
                  value={section?.props[f.key]}
                  onChange={(val) => section && updateProp(section.id, f.key, val)}
                />
              ))}
            </div>
          </ScrollArea>
        </SheetContent>
      </Sheet>
    </div>
  )
}

function FieldEditor({
  meta,
  value,
  onChange,
}: {
  meta: FieldMeta
  value: unknown
  onChange: (v: unknown) => void
}) {
  if (meta.type === "linkObject") {
    const linkObject = value && typeof value === "object" ? value as { text?: string; href?: string } : { text: "", href: "" }
    const textLabel = meta.textLabel || "Text"
    const hrefLabel = meta.hrefLabel || "Link"
    
    const updateLinkObject = (field: "text" | "href", newValue: string) => {
      onChange({ ...linkObject, [field]: newValue })
    }

    return (
      <div className="grid gap-2">
        <Label>{meta.label}</Label>
        <div className="grid gap-2 p-3 border rounded-md">
          <div className="grid gap-2">
            <Input
              placeholder={`${textLabel} (e.g., Click Here)`}
              value={linkObject.text || ""}
              onChange={(e) => updateLinkObject("text", e.target.value)}
            />
            <Input
              placeholder={`${hrefLabel} (e.g., /home or https://example.com)`}
              value={linkObject.href || ""}
              onChange={(e) => updateLinkObject("href", e.target.value)}
            />
          </div>
        </div>
      </div>
    )
  }

  if (meta.type === "linkList") {
    const items = Array.isArray(value) ? value as Array<{ text?: string; href?: string }> : []
    const textLabel = meta.textLabel || "Text"
    const hrefLabel = meta.hrefLabel || "Link"
    
    const addItem = () => {
      onChange([...items, { text: "", href: "" }])
    }
    
    const updateItem = (index: number, field: "text" | "href", newValue: string) => {
      const updated = [...items]
      updated[index] = { ...updated[index], [field]: newValue }
      onChange(updated)
    }
    
    const removeItem = (index: number) => {
      const updated = items.filter((_, i: number) => i !== index)
      onChange(updated)
    }

    return (
      <div className="grid gap-2">
        <Label>{meta.label}</Label>
        <div className="space-y-3">
          {items.map((item, index: number) => (
            <div key={`${meta.key}-${index}`} className="grid gap-2 p-3 border rounded-md">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium">Item {index + 1}</span>
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  onClick={() => removeItem(index)}
                  className="h-auto p-1"
                >
                  <X className="h-4 w-4" />
                </Button>
              </div>
              <div className="grid gap-2">
                <Input
                  placeholder={`${textLabel} (e.g., Home)`}
                  value={item.text || ""}
                  onChange={(e) => updateItem(index, "text", e.target.value)}
                />
                <Input
                  placeholder={`${hrefLabel} (e.g., /home or https://example.com)`}
                  value={item.href || ""}
                  onChange={(e) => updateItem(index, "href", e.target.value)}
                />
              </div>
            </div>
          ))}
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={addItem}
            className="w-full"
          >
            <Plus className="h-4 w-4 mr-2" />
            Add {meta.label.replace(/s$/, '')}
          </Button>
        </div>
      </div>
    )
  }

  if (meta.type === "featureList") {
    const items = Array.isArray(value) ? value as Array<{ title?: string; description?: string }> : []
    const titleLabel = meta.titleLabel || "Title"
    const descriptionLabel = meta.descriptionLabel || "Description"
    
    const addItem = () => {
      onChange([...items, { title: "", description: "" }])
    }
    
    const updateItem = (index: number, field: "title" | "description", newValue: string) => {
      const updated = [...items]
      updated[index] = { ...updated[index], [field]: newValue }
      onChange(updated)
    }
    
    const removeItem = (index: number) => {
      const updated = items.filter((_, i: number) => i !== index)
      onChange(updated)
    }

    return (
      <div className="grid gap-2">
        <Label>{meta.label}</Label>
        <div className="space-y-3">
          {items.map((item, index: number) => (
            <div key={`${meta.key}-${index}`} className="grid gap-2 p-3 border rounded-md">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium">Feature {index + 1}</span>
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  onClick={() => removeItem(index)}
                  className="h-auto p-1"
                >
                  <X className="h-4 w-4" />
                </Button>
              </div>
              <div className="grid gap-2">
                <Input
                  placeholder={`${titleLabel} (e.g., Click-to-add)`}
                  value={item.title || ""}
                  onChange={(e) => updateItem(index, "title", e.target.value)}
                />
                <Textarea
                  placeholder={`${descriptionLabel} (e.g., Add pre-made sections...)`}
                  value={item.description || ""}
                  rows={2}
                  onChange={(e) => updateItem(index, "description", e.target.value)}
                />
              </div>
            </div>
          ))}
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={addItem}
            className="w-full"
          >
            <Plus className="h-4 w-4 mr-2" />
            Add Feature
          </Button>
        </div>
      </div>
    )
  }

  if (meta.type === "textarea") {
    return (
      <div className="grid gap-2">
        <Label htmlFor={meta.key}>{meta.label}</Label>
        <Textarea
          id={meta.key}
          value={typeof value === "string" ? value : ""}
          rows={meta.rows ?? 3}
          placeholder={meta.placeholder}
          onChange={(e) => onChange(e.target.value)}
        />
      </div>
    )
  }
  return (
    <div className="grid gap-2">
      <Label htmlFor={meta.key}>{meta.label}</Label>
      <Input
        id={meta.key}
        type={meta.type === "image" ? "url" : meta.type === "link" ? "url" : "text"}
        value={typeof value === "string" ? value : ""}
        placeholder={meta.placeholder}
        onChange={(e) => onChange(e.target.value)}
      />
    </div>
  )
}