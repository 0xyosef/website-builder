
import Link from "next/link"
import { cn } from "@/lib/utils"

export type HeaderSectionProps = {
  logo?: string;
  navItems?: {
    text: string;
    href: string;
  }[];
className?: string;
}

export function HeaderSection({
  logo = "Acme",
  navItems = [
    { text: "Features", href: "#" },
    { text: "Pricing", href: "#" },
    { text: "About", href: "#" },
  ],
  className,
}: HeaderSectionProps) {
  return (
    <header className={cn("px-4 lg:px-6 h-14 flex items-center bg-background", className)}>
      <Link href="/" className="flex items-center justify-center">
        <span className="text-sm font-semibold">{logo}</span>
        <span className="sr-only">{logo}</span>
      </Link>
      <nav className="ml-auto flex gap-4 sm:gap-6">
        {navItems.map(({ text, href }, index) => (
          <Link key={index} href={href} className="text-sm font-medium hover:underline underline-offset-4">
            {text}
          </Link>
        ))}
      </nav>
    </header>
  )
}