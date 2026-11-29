"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import Button from "@/components/ui/Button";
import { LogoMark } from "@/components/ui/Logo";
import { brand } from "@/lib/content";

export default function Hero() {
  return (
    <section className="relative min-h-[92vh] lg:min-h-screen flex items-center overflow-hidden bg-cream pt-28 lg:pt-20">
      {/* soft botanical corner textures */}
      <div className="pointer-events-none absolute -top-10 -left-16 w-64 h-64 opacity-40 rotate-[8deg]">
        <Image src="/images/hero/hyacinth-flowers.png" alt="" fill className="object-cover rounded-full" />
      </div>
      <div className="pointer-events-none absolute top-10 right-0 w-72 h-64 opacity-30">
        <Image src="/images/hero/flower-bowl.png" alt="" fill className="object-cover rounded-bl-[80px]" />
      </div>
      <div className="grain-overlay" />

      <div className="container-edge relative grid lg:grid-cols-2 gap-14 items-center">
        <div className="relative z-10 order-2 lg:order-1">
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="eyebrow mb-6 flex items-center gap-3"
          >
            <LogoMark className="w-5 h-5 text-forest" />
            Biofibre Packaging, Made in Pune
          </motion.p>

          <h1 className="font-display text-forest text-5xl sm:text-6xl lg:text-[4.5rem] leading-[1.04] tracking-tight">
            {["From Waste.", "To Something", "Worth Carrying."].map((line, i) => (
              <motion.span
                key={line}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.15 + i * 0.12, ease: [0.22, 1, 0.36, 1] }}
                className="block"
              >
                {line}
              </motion.span>
            ))}
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="mt-7 font-sans text-lg text-charcoal/70 max-w-md leading-relaxed"
          >
            {brand.description}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="mt-10 flex flex-wrap items-center gap-4"
          >
            <Button href="/materials">Explore Weavora</Button>
            <Button href="/for-businesses#quote" variant="secondary">
              Get a Quote
            </Button>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="relative order-1 lg:order-2 aspect-[3/4] lg:aspect-[4/5] w-full max-w-md mx-auto lg:max-w-none"
        >
          <div className="absolute inset-0 rounded-[2rem] overflow-hidden shadow-[0_40px_80px_-24px_rgba(43,56,32,0.35)]">
            <Image
              src="/images/hero/product-bags-real.png"
              alt="Weavora biofibre carry bags made from recycled paper and water hyacinth fibre"
              fill
              priority
              className="object-cover"
            />
          </div>
          <div className="absolute -bottom-6 -left-6 sm:-left-10 bg-ivory px-6 py-5 rounded-xl shadow-[0_20px_40px_-12px_rgba(43,56,32,0.25)] max-w-[220px]">
            <p className="font-display text-forest text-lg leading-snug">100% biofibre material</p>
            <p className="font-sans text-xs text-charcoal/60 mt-1">Waste paper &middot; hyacinth &middot; flowers</p>
          </div>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4, duration: 1 }}
        className="hidden lg:flex absolute bottom-8 left-1/2 -translate-x-1/2 flex-col items-center gap-2"
      >
        <span className="eyebrow !text-forest/50">Scroll</span>
        <motion.span
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 1.8, ease: "easeInOut" }}
          className="w-px h-10 bg-forest/40"
        />
      </motion.div>
    </section>
  );
}
