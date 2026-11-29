"use client";

import { motion } from "framer-motion";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import { journeySteps } from "@/lib/content";

export default function JourneySection() {
  return (
    <section className="relative bg-forest py-24 lg:py-32 overflow-hidden">
      <div className="grain-overlay opacity-[0.04]" />
      <div className="container-edge">
        <SectionHeading
          eyebrow="The Material Journey"
          title={
            <>
              Waste has a
              <br />
              <span className="italic">6-step</span> journey to purpose.
            </>
          }
          light
        />

        <div className="mt-20 relative">
          <div className="hidden lg:block absolute top-6 left-0 right-0 h-px bg-ivory/20" />
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-y-12 gap-x-6">
            {journeySteps.map((step, i) => (
              <Reveal key={step.number} delay={i * 0.08}>
                <motion.div whileHover={{ y: -6 }} transition={{ duration: 0.4 }} className="relative">
                  <div className="w-3 h-3 rounded-full bg-gold mb-6 relative z-10" />
                  <p className="font-display text-ivory/40 text-sm mb-2">{step.number}</p>
                  <h3 className="font-display text-ivory text-xl mb-2">{step.title}</h3>
                  <p className="font-sans text-sm text-ivory/60 leading-relaxed">{step.description}</p>
                </motion.div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
