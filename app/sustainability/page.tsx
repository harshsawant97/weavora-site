import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import ImpactSection from "@/components/sections/ImpactSection";
import Reveal from "@/components/ui/Reveal";
import CtaBanner from "@/components/sections/CtaBanner";
import { businessProjections } from "@/lib/content";

export const metadata: Metadata = {
  title: "Sustainability",
  description:
    "How Weavora's biofibre packaging turns waste paper, water hyacinth and flower waste into a circular packaging model.",
};

export default function SustainabilityPage() {
  return (
    <>
      <PageHeader
        eyebrow="Sustainability"
        title={
          <>
            Packaging can carry more
            <br />
            than products. <span className="italic text-earth">It can carry purpose.</span>
          </>
        }
      />

      <ImpactSection />

      <section className="bg-ivory py-20 lg:py-28">
        <div className="container-edge max-w-3xl">
          <Reveal>
            <p className="eyebrow mb-4">Looking Ahead</p>
          </Reveal>
          <Reveal delay={0.08}>
            <h2 className="font-display text-forest text-3xl sm:text-4xl leading-tight">
              {businessProjections.label}
            </h2>
          </Reveal>
          <Reveal delay={0.14}>
            <p className="mt-4 font-sans text-sm text-terracotta/90 bg-terracotta/10 border border-terracotta/20 inline-block rounded-full px-4 py-2">
              {businessProjections.note}
            </p>
          </Reveal>

          <div className="mt-10 grid sm:grid-cols-3 gap-6">
            {businessProjections.items.map((item, i) => (
              <Reveal key={item.year} delay={0.1 + i * 0.08}>
                <div className="border border-forest/15 rounded-2xl p-7 text-center">
                  <span className="eyebrow !text-gold">{item.tag}</span>
                  <p className="mt-3 font-display text-2xl text-forest">{item.value}</p>
                  <p className="mt-1 font-sans text-xs text-charcoal/50 uppercase tracking-widest">
                    {item.year}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
