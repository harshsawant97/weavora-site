import Reveal from "@/components/ui/Reveal";
import type { ReactNode } from "react";

export default function PageHeader({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: ReactNode;
  description?: string;
}) {
  return (
    <section className="relative bg-cream pt-40 pb-16 lg:pt-48 lg:pb-24 overflow-hidden">
      <div className="grain-overlay" />
      <div className="container-edge">
        <Reveal>
          <p className="eyebrow mb-5">{eyebrow}</p>
        </Reveal>
        <Reveal delay={0.08}>
          <h1 className="font-display text-forest text-4xl sm:text-5xl lg:text-6xl leading-[1.1] max-w-3xl">
            {title}
          </h1>
        </Reveal>
        {description && (
          <Reveal delay={0.16}>
            <p className="mt-6 font-sans text-lg text-charcoal/65 max-w-xl leading-relaxed">
              {description}
            </p>
          </Reveal>
        )}
      </div>
    </section>
  );
}
