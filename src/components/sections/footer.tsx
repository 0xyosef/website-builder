import { cn } from "@/lib/utils"


export type FooterSectionProps = {
  copyright?: string
  className?: string
}

export default function FooterSection({
   copyright = "© 2023 Your Company",
   className,
}: FooterSectionProps) {
 return (
    <footer className={cn("w-full border-t py-6", className)}>
      <div className="container px-4 text-center text-xs text-muted-foreground">{copyright}</div>
    </footer>
  )
}
