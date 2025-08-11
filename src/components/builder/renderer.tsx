"use client"

import type { SectionType } from "@/type/section"
import { memo } from "react"
import { HeaderSection } from "../sections/header"
import HeroSection from "../sections/hero"
import FeaturesSection from "../sections/features-section"
import CallToActionSection from "../sections/cta"
import FooterSection from "../sections/footer"


export const SectionRenderer = memo(function SectionRenderer({
  type,
  props,
  id,
}: {
  type: SectionType
  props: Record<string, any>
  id: string
}) {
  if (type === "header") return <HeaderSection {...props} />
  if (type === "hero") return <HeroSection {...props} />
  if (type === "features") return <FeaturesSection {...props} />
  if (type === "cta") return <CallToActionSection {...props} />
  if (type === "footer") return <FooterSection {...props} />
  return null
})