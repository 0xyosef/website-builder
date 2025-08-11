import CallToActionSection from "@/components/sections/cta";
import FeaturesSection from "@/components/sections/features-section";
import FooterSection from "@/components/sections/footer";
import { HeaderSection } from "@/components/sections/header";
import HeroSection from "@/components/sections/hero";
import { generateId } from "@/components/utils/id";
import type { 
  FieldMeta, 
  Section, 
  SectionInstance, 
  SectionType,
  SectionPropsMap
} from "@/type/section";
import React from "react";

const textField = (key: string, label: string, placeholder: string) => 
  ({ key, label, type: "text" as const, placeholder });

const textareaField = (key: string, label: string, placeholder: string) => 
  ({ key, label, type: "textarea" as const, placeholder });

const linkListField = (key: string, label: string, placeholder: string) => 
  ({ key, label, type: "linkList" as const, placeholder, textLabel: "Link Text", hrefLabel: "Link URL" });

const linkObjectField = (key: string, label: string) => 
  ({ key, label, type: "linkObject" as const, textLabel: "Button Text", hrefLabel: "Button Link" });

const featureListField = (key: string, label: string, placeholder: string) => 
  ({ key, label, type: "featureList" as const, placeholder, titleLabel: "Feature Title", descriptionLabel: "Feature Description" });

// Template factory function
const createTemplate = <T extends SectionType>(
  type: T,
  label: string,
  description: string,
  fields: FieldMeta[],
  defaultProps: SectionPropsMap[T],
  component: React.ComponentType<SectionPropsMap[T]>
): Section<T> => ({
  type,
  label,
  description,
  fields,
  defaultProps,
  render: (props) => React.createElement(component, props),
});

export const TEMPLATES: (
  | Section<"header">
  | Section<"hero">
  | Section<"features">
  | Section<"cta">
  | Section<"footer">
)[] = [
  createTemplate(
    "header",
    "Header",
    "A header section with navigation links.",
    [
      textField("logo", "Logo", "Enter your logo text"),
      linkListField("navItems", "Navigation Items", "Add navigation items")
    ],
    {
      logo: "LOGO",
      navItems: [
        { text: "Features", href: "#features" },
        { text: "Pricing", href: "#pricing" },
        { text: "About", href: "#about" }
      ],
      
    },
    HeaderSection
  ),

  createTemplate(
    "hero",
    "Hero-Section", 
    "A hero section with a title and subtitle.",
    [
      textField("title", "Title", "Enter the hero title"),
      textareaField("description", "Description", "Enter the hero description"),
      linkObjectField("link", "Call to Action"),
      textField("imageUrl", "Image URL", "Enter the URL of the hero image")
    ],
    {
      title: "Welcome to Our Website",
      description: "This is a lightweight website builder with click-to-add sections.",
      link: { href: "#", text: "Get Started" },
      imageUrl: "https://placehold.it/600x400"
    },
    HeroSection
  ),

  createTemplate(
    "features",
    "Features-Section",
    "A section to showcase features of your product.",
    [
      textField("header", "Section Title", "Enter section title"),
      featureListField("features", "Features", "Add features")
    ],
    {
      header: "Everything you need",
      features: [
        { title: "Click-to-add", description: "Add pre-made sections from a library with a single click." },
        { title: "Live Preview", description: "See changes in real-time with our live preview feature." },
        { title: "Customizable Templates", description: "Choose from a variety of templates to kickstart your project." }
      ]
    },
    FeaturesSection
  ),

  createTemplate(
    "cta",
    "Call-to-Action",
    "A section to encourage users to take action.",
    [
      textField("title", "Title", "Enter the call to action title"),
      textareaField("description", "Description", "Enter a description"),
      linkObjectField("cta", "Button")
    ],
    {
      title: "Ready to get started?",
      description: "Join us today and start your journey.",
      cta: { text: "Sign Up Now", href: "/signup" }
    },
    CallToActionSection
  ),

  createTemplate(
    "footer",
    "Footer",
    "A footer section with links and copyright.",
    [
      textField("copyright", "Copyright Text", "Enter copyright text")
    ],
    {
      copyright: "© 2023 Acme Corp. All rights reserved."
    },
    FooterSection
  )
];

export function newInstance(type: SectionType): SectionInstance {
  const tpl = TEMPLATES.find((t) => t.type === type)
  if (!tpl) throw new Error("Unknown template")
  return { id: generateId(), type, props: { ...tpl.defaultProps } }
}