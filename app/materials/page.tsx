import type { Metadata } from "next";
import Image from "next/image";
import PageHeader from "@/components/PageHeader";
import Reveal from "@/components/ui/Reveal";
import JourneySection from "@/components/sections/JourneySection";
import CtaBanner from "@/components/sections/CtaBanner";
import { wasteStreams, binders } from "@/lib/content";

export const metadata: Metadata = {
  title: "Our Material",
  description:
    "How Weavora combines recycled paper, water hyacinth fibre and flower waste into a single biofibre material.",
};

export default function MaterialsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Our Material"
        title={
          <>
            Three Waste Streams.
            <br />
            <span className="italic text-earth">One New Material.</span>
          </>
        }
        description="Weavora's biofibre isn't simply recycled paper. It's a blend of overlooked waste streams, engineered into one usable material."
      />

      <section className="bg-ivory py-20 lg:py-28">
        <div className="container-edge space-y-24">
          {wasteStreams.map((stream, i) => (
            <div
              key={stream.id}
              className={`grid lg:grid-cols-2 gap-12 items-center ${
                i % 2 === 1 ? "lg:[&>*:first-child]:order-2" : ""
              }`}
            >
              <Reveal as="scale">
                <div className="relative aspect-[4/3] rounded-[2rem] overflow-hidden">
                  <Image src={stream.image} alt={stream.title} fill className="object-cover" />
                </div>
              </Reveal>
              <div>
                <Reveal>
                  <p className="eyebrow mb-4">0{i + 1} &middot; Waste Stream</p>
                </Reveal>
                <Reveal delay={0.08}>
                  <h2 className="font-display text-forest text-3xl sm:text-4xl leading-tight">
                    {stream.title}
                  </h2>
                </Reveal>
                <Reveal delay={0.16}>
                  <p className="mt-5 font-sans text-charcoal/70 leading-relaxed max-w-md">
                    {stream.description}
                  </p>
                </Reveal>
              </div>
            </div>
          ))}

          <Reveal>
            <div className="bg-cream rounded-[2rem] p-10 sm:p-14 text-center max-w-2xl mx-auto">
              <p className="eyebrow mb-4">04 &middot; Binding It Together</p>
              <h2 className="font-display text-forest text-3xl">{binders.title}</h2>
              <p className="mt-4 font-sans text-charcoal/65 leading-relaxed">{binders.description}</p>
            </div>
          </Reveal>
        </div>
      </section>

      <JourneySection />
      <CtaBanner />
    </>
  );
}
