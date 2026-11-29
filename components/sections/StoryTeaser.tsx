import Image from "next/image";
import Reveal from "@/components/ui/Reveal";
import Button from "@/components/ui/Button";

export default function StoryTeaser() {
  return (
    <section className="relative bg-forest py-24 lg:py-32 overflow-hidden">
      <div className="absolute inset-0 opacity-15">
        <Image src="/images/hero/hyacinth-flowers.png" alt="" fill className="object-cover" />
      </div>
      <div className="absolute inset-0 bg-forest/85" />
      <div className="container-edge relative text-center max-w-3xl mx-auto">
        <Reveal>
          <p className="eyebrow text-gold/90 mb-6">Our Story</p>
        </Reveal>
        <Reveal delay={0.1}>
          <h2 className="font-display text-ivory text-3xl sm:text-4xl lg:text-5xl italic leading-[1.2]">
            &ldquo;What if waste wasn&rsquo;t the end of a material&rsquo;s story?&rdquo;
          </h2>
        </Reveal>
        <Reveal delay={0.2}>
          <p className="mt-8 font-sans text-ivory/70 leading-relaxed max-w-xl mx-auto">
            Waste paper. Flower waste. Water hyacinth. Materials usually discarded — becoming
            something useful. That idea became Weavora.
          </p>
        </Reveal>
        <Reveal delay={0.3}>
          <div className="mt-10">
            <Button href="/our-story" variant="secondary" className="!border-ivory/40 !text-ivory hover:!bg-ivory hover:!text-forest">
              Read Our Story
            </Button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
