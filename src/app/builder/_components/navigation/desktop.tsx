"use client"

import type React from "react"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip"
import { Download, Upload, Trash2, Smartphone, Tablet, Monitor, Github, Sun, Moon } from "lucide-react"

type Device = "mobile" | "tablet" | "desktop"

interface DesktopNavigationProps {
  device: Device
  setDevice: (device: Device) => void
  onExport: () => void
  onImportClick: () => void
  onClear: () => void
  fileRef: React.RefObject<HTMLInputElement | null>
  onImportFile: (e: React.ChangeEvent<HTMLInputElement>) => void
}

export default function DesktopNavigation({
  device,
  setDevice,
  onExport,
  onImportClick,
  onClear,
  fileRef,
  onImportFile,
}: DesktopNavigationProps) {
  return (
    <div className="hidden md:flex items-center gap-2">
      {/* Desktop Device Selector */}
      <div className="flex items-center rounded-md border bg-background p-1">
        <Tooltip>
          <TooltipTrigger asChild>
            <Button
              size="icon"
              variant={device === "mobile" ? "default" : "ghost"}
              aria-label="Mobile preview"
              onClick={() => setDevice("mobile")}
            >
              <Smartphone className="h-4 w-4" />
            </Button>
          </TooltipTrigger>
          <TooltipContent>Mobile</TooltipContent>
        </Tooltip>
        <Tooltip>
          <TooltipTrigger asChild>
            <Button
              size="icon"
              variant={device === "tablet" ? "default" : "ghost"}
              aria-label="Tablet preview"
              onClick={() => setDevice("tablet")}
            >
              <Tablet className="h-4 w-4" />
            </Button>
          </TooltipTrigger>
          <TooltipContent>Tablet</TooltipContent>
        </Tooltip>
        <Tooltip>
          <TooltipTrigger asChild>
            <Button
              size="icon"
              variant={device === "desktop" ? "default" : "ghost"}
              aria-label="Desktop preview"
              onClick={() => setDevice("desktop")}
            >
              <Monitor className="h-4 w-4" />
            </Button>
          </TooltipTrigger>
          <TooltipContent>Desktop</TooltipContent>
        </Tooltip>
      </div>

      {/* Desktop Actions */}
      <div className="flex items-center gap-2">
        <Separator orientation="vertical" className="mx-1 h-6" />
        <input ref={fileRef} type="file" accept="application/json" className="hidden" onChange={onImportFile} />
        <Tooltip>
          <TooltipTrigger asChild>
            <Button variant="outline" size="sm" onClick={onImportClick}>
              <Upload className="mr-2 h-4 w-4" />
              Import
            </Button>
          </TooltipTrigger>
          <TooltipContent>Import JSON</TooltipContent>
        </Tooltip>
        <Tooltip>
          <TooltipTrigger asChild>
            <Button variant="default" size="sm" onClick={onExport}>
              <Download className="mr-2 h-4 w-4" />
              Export
            </Button>
          </TooltipTrigger>
          <TooltipContent>Export JSON</TooltipContent>
        </Tooltip>
        <a
          href="https://github.com/"
          target="_blank"
          rel="noreferrer"
          className="inline-flex"
          aria-label="GitHub repo"
        >
          <Button variant="ghost" size="icon">
            <Github className="h-4 w-4" />
          </Button>
        </a>
        <Separator orientation="vertical" className="mx-1 h-6" />
        <Tooltip>
          <TooltipTrigger asChild>
            <Button variant="destructive" size="sm" onClick={onClear}>
              <Trash2 className="mr-2 h-4 w-4" />
              Clear
            </Button>
          </TooltipTrigger>
          <TooltipContent>Clear canvas</TooltipContent>
        </Tooltip>
      </div>
    </div>
  )
}
