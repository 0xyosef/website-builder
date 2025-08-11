import {
  Section,
  SectionDescription,
  SectionFooter,
  SectionHeader,
  SectionTitle,
} from "@/components/section";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ArrowRight, Sparkles } from "lucide-react";
import Link from "next/link";

export default function Hero() {
  return (
    <Section className="py-16 md:py-20">
      <SectionHeader>
        <Badge variant="secondary" className="mb-4">
          <Sparkles className="h-3 w-3 mr-1" />
            No-Code Website Builder
        </Badge>
        <SectionTitle >
            Build Beautiful{" "}Websites
        </SectionTitle>
        <SectionDescription className="text-base sm:text-lg md:text-xl">
            Click-to-add sections, live preview, drag-to-reorder components, and export your creation.
        </SectionDescription>
      </SectionHeader>
      <SectionFooter>
        <div className="flex flex-col gap-4 w-full max-w-xs mx-auto sm:max-w-none sm:flex-row sm:justify-center">
          <Link href="/builder" className="w-full sm:w-auto">
            <Button size="lg" className="w-full sm:w-auto">
                Start Building Free
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </Link>
          <Link href="/login" className="w-full sm:w-auto">
            <Button variant="outline" size="lg" className="w-full sm:w-auto">
              Get Started
            </Button>
          </Link>
        </div>
      </SectionFooter>
    </Section>
  );
}