import { cn } from "@/lib/utils";

export type FeatureItem = {
    title: string;
    description: string;
}

export type FeaturesSectionProps = {
    header?: string;
    className?: string;
    features?: FeatureItem[];
}

export default function FeaturesSection(
    props: FeaturesSectionProps & Record<string, unknown>
) {
    const { features, header = "Everything you need", className, ...otherProps } = props;
    
    const defaultFeatures: FeatureItem[] = [
        { title: "Click-to-add", description: "Add pre-made sections from a library with a single click." },
        { title: "Live Preview", description: "See changes in real-time with our live preview feature." },
        { title: "Customizable Templates", description: "Choose from a variety of templates to kickstart your project." },
    ];

    // Use features from props or default features
    const featuresData = features || defaultFeatures;
    const sectionTitle = (otherProps.header as string) || header;

    return (
    <section id="features" className={cn("w-full py-10 md:py-16 lg:py-20 bg-muted/30", className)}>
      <div className="container px-4 md:px-6">
        <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">{sectionTitle}</h2>
        <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {featuresData.map((feature, index) => (
            <Feature key={`feature-${feature.title}-${index}`} title={feature.title} desc={feature.description} />
          ))}
        </div>
      </div>
    </section>
    )
}

function Feature({ title, desc }: { title: string; desc: string }) {
  return (
    <div className="rounded-lg border bg-background p-6 shadow-sm transition hover:shadow-md">
      <div className="text-base font-semibold">{title}</div>
      <div className="mt-1 text-sm text-muted-foreground">{desc}</div>
    </div>
  )
}