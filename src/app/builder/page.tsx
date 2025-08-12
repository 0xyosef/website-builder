import { Canvas } from "@/components/builder/canvas";
import { Inspector } from "@/components/builder/inspector";
import CanvasPreview from "./_components/sidebar/canvas-priview";

export default function Page() {


	return (
		<div className="flex flex-col">
			<h1 className="text-2xl font-bold mb-4">Builder Page</h1>
			<section className="min-w-0 bg-muted/20">
				<div className="h-full w-full overflow-auto grid grid-cols-1 md:grid-cols-[7fr_3fr]">
					<CanvasPreview />
                   <div className="hidden md:block border-l border-muted/40">
                        <Inspector />
                   </div>
				</div>
			</section>
			{/* Mobile Inspector - should appear on mobile */}
			<Inspector />
		</div>
	);
}
