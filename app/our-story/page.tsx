import type { Metadata } from "next";
import Image from "next/image";
import PageHeader from "@/components/PageHeader";
import Reveal from "@/components/ui/Reveal";
import CtaBanner from "@/components/sections/CtaBanner";

export const metadata: Metadata = {
  title: "Our Story",
  description:
    "What if waste wasn't the end of a material's story? The idea behind Weavora's biofibre packaging.",
};

export default function OurStoryPage() {
  return (
    <>
      <PageHeader
        eyebrow="Our Story"
        title={
          <>
            What if waste wasn&rsquo;t the end
            <br />
            of a material&rsquo;s story?
          </>
        }
      />

      <section className="bg-ivory py-20 lg:py-28">
        <div className="container-edge grid lg:grid-cols-2 gap-16 items-center">
          <Reveal as="scale">
            <div className="relative aspect-[4/5] rounded-[2rem] overflow-hidden">
              <Image
                src="/images/hero/hyacinth-flowers.png"
                alt="Water hyacinth, one of the waste streams behind Weavora"
                fill
                className="object-cover"
              />
            </div>
          </Reveal>
          <div>
            <Reveal>
              <p className="font-display text-2xl sm:text-3xl text-forest leading-relaxed">
                Waste paper. Flower waste. Water hyacinth.
              </p>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="mt-6 font-sans text-charcoal/70 leading-relaxed">
                These are materials that are usually discarded — paper thrown out after a single
                use, flowers cleared away the morning after a festival, water hyacinth pulled from
                lakes as a nuisance plant. Each one, on its own, is treated as a problem to get rid
                of.
              </p>
            </Reveal>
            <Reveal delay={0.18}>
              <p className="mt-5 font-sans text-charcoal/70 leading-relaxed">
                We started asking a different question: what if these weren&rsquo;t three separate
                waste problems, but one shared opportunity? That idea — combining overlooked waste
                streams into a single, useful biofibre material — became Weavora.
              </p>
            </Reveal>
            <Reveal delay={0.26}>
              <p className="mt-5 font-sans text-charcoal/70 leading-relaxed">
                Today, that material takes the form of a biodegradable carry bag, built for the
                businesses that hand something to a customer every single day — kirana stores,
                boutiques, bakeries, and more, starting right here in Pune.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="bg-forest py-20 lg:py-28 text-center">
        <div className="container-edge max-w-2xl mx-auto">
          <Reveal>
            <p className="eyebrow text-gold/90 mb-6">Where We&rsquo;re Headed</p>
          </Reveal>
          <Reveal delay={0.1}>
            <h2 className="font-display text-ivory text-3xl sm:text-4xl leading-tight italic">
              From a single carrier bag to a full range of biofibre packaging solutions.
            </h2>
          </Reveal>
          <Reveal delay={0.2}>
            <p className="mt-6 font-sans text-ivory/70 leading-relaxed">
              We&rsquo;re building Weavora one product, one waste stream, one business relationship
              at a time — grounded in Pune, with the material story at the centre of everything we
              make.
            </p>
          </Reveal>
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
