"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import Reveal from "@/components/ui/Reveal";
import { wasteStreams } from "@/lib/content";

export default function ProblemSection() {
  return (
    <section className="relative bg-ivory py-24 lg:py-32 overflow-hidden">
      <div className="container-edge">
        <Reveal>
          <p className="eyebrow mb-5">The Shift In Perspective</p>
        </Reveal>
        <Reveal delay={0.08}>
          <h2 className="font-display text-forest text-4xl sm:text-5xl lg:text-6xl leading-[1.08] max-w-3xl">
            Some things are called waste.
            <br />
            <span className="italic text-earth">We see raw material.</span>
          </h2>
        </Reveal>

        <div className="mt-20 grid md:grid-cols-3 gap-8 lg:gap-10">
          {wasteStreams.map((stream, i) => (
            <Reveal key={stream.id} delay={0.1 + i * 0.1}>
              <motion.div
                whileHover={{ y: -8 }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                className="group"
              >
                <div className="relative aspect-[4/5] rounded-2xl overflow-hidden bg-sage/10">
                  <Image
                    src={stream.image}
                    alt={stream.title}
                    fill
                    className="object-cover transition-transform duration-700 ease-organic group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-forest/70 via-forest/0 to-transparent" />
                  <span className="absolute top-5 left-5 font-display text-ivory/80 text-sm tracking-widest">
                    0{i + 1}
                  </span>
                </div>
                <h3 className="mt-6 font-display text-2xl text-forest">{stream.title}</h3>
                <p className="mt-2 font-sans text-sm text-charcoal/65 leading-relaxed">
                  {stream.description}
                </p>
              </motion.div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.3}>
          <div className="mt-20 flex flex-wrap items-center justify-center gap-3 sm:gap-5 font-display text-xl sm:text-2xl text-earth/80">
            <span>Waste</span>
            <span className="text-gold text-base">&rarr;</span>
            <span>Fibre</span>
            <span className="text-gold text-base">&rarr;</span>
            <span className="text-forest">Weavora</span>
            <span className="text-gold text-base">&rarr;</span>
            <span>Packaging</span>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
