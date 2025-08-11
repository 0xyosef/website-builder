import Link from "next/link";
import { Button } from "../ui/button";
import { cn } from "@/lib/utils";


export type CallToActionProps = {
  title?: string;
  description?: string;
  cta?: {
    href: string;
    text: string;
  };
  className?: string;
};


export default function CallToActionSection({
  title = "Start building today",
  cta = { href: "#", text: "Get Started" },
  className,
}: CallToActionProps) {
  return (
    <section className={cn("w-full py-12 md:py-16 lg:py-20", className)}>
      <div className="container grid items-center justify-center gap-4 px-4 text-center">
        <h2 className="text-2xl font-bold tracking-tight md:text-3xl">{title}</h2>
        <div>
          <Link href={cta.href || "#"} className="inline-block">
            <Button>{cta.text}</Button>
          </Link>
        </div>
      </div>
    </section>
  )
}