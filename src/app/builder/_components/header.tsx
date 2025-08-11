"use client"

import type React from "react"
import { useState, useRef, useCallback } from "react"
import { Separator } from "@/components/ui/separator"
import { TooltipProvider } from "@/components/ui/tooltip"
import { DesktopNavigation, MobileNavigation } from "./navigation"
import { SidebarTrigger } from "@/components/ui/sidebar"
import { useBuilderStore } from "@/store/builder"
import { useHeaderStore } from "@/store/header"
import { exportAsJson, readJsonFile } from "@/lib/downloads"
import { toast } from "sonner"


export default function Header() {
	const sections = useBuilderStore((s) => s.sections);
	const setAll = useBuilderStore((s) => s.setAll);
	const clear = useBuilderStore((s) => s.clear);
	
	const device = useHeaderStore((s) => s.device);
	const setDevice = useHeaderStore((s) => s.setDevice);
	
	const fileRef = useRef<HTMLInputElement>(null);


	const onExport = useCallback(() => {
		exportAsJson({ version: 1, sections }, "website-builder.json");
		toast("Your configuration has been downloaded as JSON.");
	}, [sections]);

	const onImportClick = useCallback(() => fileRef.current?.click(), []);
	
	const onImportFile = useCallback(
		async (e: React.ChangeEvent<HTMLInputElement>) => {
			const file = e.target.files?.[0];
			if (!file) return;
			try {
				const data = await readJsonFile(file);
				if (!data || typeof data !== "object" || !("sections" in data)) {
					throw new Error("Invalid file format");
				}
				const parsedData = data as { sections: unknown };
				setAll(
					Array.isArray(parsedData.sections) ? parsedData.sections : [],
				);
				toast("Configuration loaded successfully.");
			} catch {
				toast.error("Could not parse the file.");
			} finally {
				// allow re-importing the same file
				e.target.value = "";
			}
		},
		[setAll],
	);

	const onClear = useCallback(() => {
		clear();
		toast("Canvas cleared.");
	}, [clear]);

  return (
    <TooltipProvider>
        <header className="flex h-14 items-center gap-3 border-b px-3">
            <SidebarTrigger className="-ml-1" />
          <Separator orientation="vertical" className="mx-1 h-6" />
          <div className="ml-auto flex items-center gap-2">
            <DesktopNavigation
              device={device}
              setDevice={setDevice}
              onExport={onExport}
              onImportClick={onImportClick}
              onClear={onClear}
              fileRef={fileRef}
              onImportFile={onImportFile}
            />
            <MobileNavigation
              device={device}
              setDevice={setDevice}
              onExport={onExport}
              onImportClick={onImportClick}
              onClear={onClear}
            />
          </div>
        </header>
    </TooltipProvider>
  )
}
