"use client";

import { motion } from "framer-motion";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import Button from "@/components/ui/Button";
import { impactStatements } from "@/lib/content";

const cycle = ["Waste", "Process", "Biofibre", "Packaging", "Business", "Impact"];

export default function ImpactSection() {
  return (
    <section className="relative bg-cream py-24 lg:py-32 overflow-hidden">
      <div className="container-edge">
        <SectionHeading
          eyebrow="Sustainability"
          align="center"
          title={
            <>
              Packaging can carry more than products.
              <br />
              <span className="italic text-earth">It can carry purpose.</span>
            </>
          }
        />

        <Reveal delay={0.2}>
          <div className="mt-16 flex flex-wrap items-center justify-center gap-x-3 gap-y-4">
            {cycle.map((step, i) => (
              <motion.div key={step} className="flex items-center gap-3" whileHover={{ scale: 1.05 }}>
                <span
                  className={`font-display text-base sm:text-lg px-5 py-2.5 rounded-full border ${
                    step === "Impact"
                      ? "bg-forest text-ivory border-forest"
                      : "border-forest/25 text-forest"
                  }`}
                >
                  {step}
                </span>
                {i < cycle.length - 1 && <span className="text-gold">&rarr;</span>}
              </motion.div>
            ))}
          </div>
        </Reveal>

        <div className="mt-20 grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {impactStatements.map((item, i) => (
            <Reveal key={item.title} delay={i * 0.08}>
              <div className="border-t-2 border-gold/50 pt-5">
                <h3 className="font-display text-xl text-forest">{item.title}</h3>
                <p className="mt-2 font-sans text-sm text-charcoal/60 leading-relaxed">
                  {item.description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.3}>
          <div className="mt-16 text-center">
            <Button href="/sustainability" variant="secondary">
              See Our Full Impact Story
            </Button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
