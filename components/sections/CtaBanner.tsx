import Reveal from "@/components/ui/Reveal";
import Button from "@/components/ui/Button";

export default function CtaBanner() {
  return (
    <section className="relative bg-cream py-24 lg:py-28">
      <div className="container-edge">
        <div className="relative rounded-[2rem] bg-ivory border border-forest/10 px-8 py-16 sm:px-16 sm:py-20 text-center overflow-hidden">
          <div className="grain-overlay" />
          <Reveal>
            <p className="eyebrow mb-5">For Businesses</p>
          </Reveal>
          <Reveal delay={0.08}>
            <h2 className="font-display text-forest text-4xl sm:text-5xl leading-tight max-w-2xl mx-auto">
              Your packaging. Our material.
              <br />
              <span className="italic text-earth">A better story.</span>
            </h2>
          </Reveal>
          <Reveal delay={0.16}>
            <p className="mt-6 font-sans text-charcoal/65 max-w-lg mx-auto leading-relaxed">
              Talk to us about bulk supply for your kirana store, boutique, or retail business
              in Pune.
            </p>
          </Reveal>
          <Reveal delay={0.24}>
            <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
              <Button href="/for-businesses#quote">Start a Bulk Order</Button>
              <Button href="/products" variant="secondary">
                Explore Products
              </Button>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
