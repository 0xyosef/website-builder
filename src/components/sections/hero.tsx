import Link from "next/link"
import { Button } from "../ui/button"
import Image from "next/image"
import { cn } from "@/lib/utils";


export type HeroSectionProps= {
  title?: string;
  description?: string;
  link?:{
    href: string;
    text: string;
  }
  primaryCta?: string;
  imageUrl?: string;
  className?: string;
}


export default function HeroSection({
  title = "Build better websites",
  description = "A lightweight website builder with click-to-add sections.",
  link = { href: "#", text: "Get Started" },
  imageUrl = "https://placehold.net/400x400.png",
  className,
}: HeroSectionProps & Record<string, unknown>) {
    return (
    <section id="hero" className={cn("w-full py-8 sm:py-12 md:py-16 lg:py-20", className)}>
      <div className="container mx-auto px-4 sm:px-6 md:px-8">
        <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-12">
          <div className="space-y-4 text-center lg:text-left">
            <h1 className="text-2xl font-bold tracking-tight sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl">
              {title}
            </h1>
            <p className="text-sm text-muted-foreground sm:text-base md:text-lg lg:text-xl max-w-2xl mx-auto lg:mx-0">
              {description}
            </p>
            <div className="pt-2 sm:pt-4">
              <Link href={link?.href || "#"} className="inline-block">
                <Button size="lg" className="w-full sm:w-auto">
                  {link?.text}
                </Button>
              </Link>
            </div>
          </div>
          <div className="order-first lg:order-last">
            <div className="relative w-full max-w-lg mx-auto lg:max-w-none">
              <Image
                src={imageUrl || "https://placehold.net/400x400.png"}
                alt="Hero image"
                width={720}
                height={480}
                className="w-full h-auto aspect-video rounded-lg sm:rounded-xl object-cover shadow-lg"
                priority
              />
            </div>
          </div>
        </div>
      </div>
    </section>
    )
}