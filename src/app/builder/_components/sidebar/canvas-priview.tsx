"use client";

import { Canvas } from "@/components/builder/canvas";
import { useHeaderStore } from "@/store/header";

export default function CanvasPreview() {
	const device = useHeaderStore((s) => s.device);
	const getFrameWidth = useHeaderStore((s) => s.getFrameWidth);
	const frameWidth = getFrameWidth();
	return (
		<div
			className="relative h-fit rounded-xl border bg-accent/40 shadow-sm transition-all"
			style={{ width: device === "desktop" ? "100%" : frameWidth }}
		>
			<Canvas />
		</div>
	);
}
