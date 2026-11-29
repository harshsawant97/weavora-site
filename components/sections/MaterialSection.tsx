"use client";

import Image from "next/image";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import Button from "@/components/ui/Button";
import { wasteStreams, binders } from "@/lib/content";

export default function MaterialSection() {
  return (
    <section className="relative bg-cream py-24 lg:py-32">
      <div className="container-edge">
        <div className="grid lg:grid-cols-2 gap-14 items-center">
          <div>
            <SectionHeading
              eyebrow="One Material, Three Streams"
              title={
                <>
                  Three Waste Streams.
                  <br />
                  <span className="italic text-earth">One New Material.</span>
                </>
              }
              description="Weavora's biofibre is not just recycled paper — it's a blend of multiple waste streams, engineered into a single usable material."
            />

            <Reveal delay={0.2}>
              <ul className="mt-10 space-y-6">
                {wasteStreams.map((s) => (
                  <li key={s.id} className="flex gap-4 border-b border-forest/10 pb-6">
                    <span className="font-display text-2xl text-gold/70 shrink-0 w-8">
                      {s.id === "paper" ? "01" : s.id === "hyacinth" ? "02" : "03"}
                    </span>
                    <div>
                      <p className="font-display text-lg text-forest">{s.title}</p>
                      <p className="font-sans text-sm text-charcoal/60 mt-1">{s.short}</p>
                    </div>
                  </li>
                ))}
                <li className="flex gap-4 pb-2">
                  <span className="font-display text-2xl text-gold/70 shrink-0 w-8">04</span>
                  <div>
                    <p className="font-display text-lg text-forest">{binders.title}</p>
                    <p className="font-sans text-sm text-charcoal/60 mt-1">{binders.description}</p>
                  </div>
                </li>
              </ul>
            </Reveal>

            <Reveal delay={0.3}>
              <div className="mt-10">
                <Button href="/materials" variant="secondary">
                  Explore Our Material
                </Button>
              </div>
            </Reveal>
          </div>

          <Reveal as="scale" delay={0.15}>
            <div className="relative aspect-square rounded-[2rem] overflow-hidden">
              <Image
                src="/images/hero/fibre-bowl.png"
                alt="Water hyacinth fibre used in Weavora biofibre material"
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-forest/10" />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
