import type { CallToActionProps } from "@/components/sections/cta";
import type { FeaturesSectionProps } from "@/components/sections/features-section";
import type{ FooterSectionProps } from "@/components/sections/footer";
import type { HeaderSectionProps } from "@/components/sections/header";
import type { HeroSectionProps } from "@/components/sections/hero";



export type SectionType = "header" | "hero" | "features" | "cta" | "footer"



export type SectionPropsMap = {
  header: HeaderSectionProps;
  hero: HeroSectionProps;
  features: FeaturesSectionProps;
  cta: CallToActionProps;
  footer: FooterSectionProps;
}

export type FieldMeta =
  | { key: string; label: string; type: "text"; placeholder?: string }
  | { key: string; label: string; type: "textarea"; placeholder?: string; rows?: number }
  | { key: string; label: string; type: "image"; placeholder?: string }
  | { key: string; label: string; type: "link"; placeholder?: string }
  | { key: string; label: string; type: "linkObject"; placeholder?: string; textLabel?: string; hrefLabel?: string }
  | { key: string; label: string; type: "linkList"; placeholder?: string; textLabel?: string; hrefLabel?: string }
  | { key: string; label: string; type: "featureList"; placeholder?: string; titleLabel?: string; descriptionLabel?: string }

export type Section<T extends SectionType = SectionType> = {
    type: T;
    label: string;
    description?: string;
    fields: FieldMeta[];
    defaultProps: SectionPropsMap[T];
    preview?: React.ReactNode
    render: (props: SectionPropsMap[T]) => React.ReactNode
}  

export type SectionInstance<T extends SectionType = SectionType> = {
  id: string
  type: T
  props: SectionPropsMap[T]
}



