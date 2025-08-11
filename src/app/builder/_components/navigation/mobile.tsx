"use client"

import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet"
import { Download, Upload, Trash2, Smartphone, Tablet, Monitor, Github, Sun, Moon, Menu } from "lucide-react"

type Device = "mobile" | "tablet" | "desktop"

interface MobileNavigationProps {
  device: Device
  setDevice: (device: Device) => void
  onExport: () => void
  onImportClick: () => void
  onClear: () => void
}

export default function MobileNavigation({
  device,
  setDevice,
  onExport,
  onImportClick,
  onClear,
}: MobileNavigationProps) {
  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button variant="ghost" size="icon" className="md:hidden">
          <Menu className="h-4 w-4" />
          <span className="sr-only">Open menu</span>
        </Button>
      </SheetTrigger>
      <SheetContent className="max-w-xs px-2">
        <SheetHeader>
          <SheetTitle>Menu</SheetTitle>
        </SheetHeader>
        <div className="flex flex-col gap-4 mt-4">
          {/* Mobile Device Selector */}
          <div className="space-y-2">
            <h3 className="text-sm font-medium">Preview Size</h3>
            <div className="grid grid-cols-3 gap-2">
              <Button
                variant={device === "mobile" ? "default" : "outline"}
                size="sm"
                onClick={() => setDevice("mobile")}
              >
                <Smartphone className="mr-2 h-4 w-4" />
                Mobile
              </Button>
              <Button
                variant={device === "tablet" ? "default" : "outline"}
                size="sm"
                onClick={() => setDevice("tablet")}
              >
                <Tablet className="mr-2 h-4 w-4" />
                Tablet
              </Button>
              <Button
                variant={device === "desktop" ? "default" : "outline"}
                size="sm"
                onClick={() => setDevice("desktop")}
              >
                <Monitor className="mr-2 h-4 w-4" />
                Desktop
              </Button>
            </div>
          </div>

          <Separator />

          {/* Mobile Actions */}
          <div className="space-y-3">
            <h3 className="text-sm font-medium">Actions</h3>
            <div className="grid grid-cols-2 gap-2">
              <Button variant="outline" size="sm" onClick={onImportClick}>
                <Upload className="mr-2 h-4 w-4" />
                Import
              </Button>
              <Button variant="default" size="sm" onClick={onExport}>
                <Download className="mr-2 h-4 w-4" />
                Export
              </Button>
            </div>
            <a
              href="https://github.com/"
              target="_blank"
              rel="noreferrer"
              className="w-full"
            >
              <Button variant="ghost" size="sm" className="w-full justify-start">
                <Github className="mr-2 h-4 w-4" />
                GitHub
              </Button>
            </a>
            <Button variant="destructive" size="sm" onClick={onClear} className="w-full">
              <Trash2 className="mr-2 h-4 w-4" />
              Clear
            </Button>
          </div>
        </div>
      </SheetContent>
    </Sheet>
  )
}
