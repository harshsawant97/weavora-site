import type { Metadata } from "next";
import { Check } from "lucide-react";
import PageHeader from "@/components/PageHeader";
import Reveal from "@/components/ui/Reveal";
import QuoteForm from "@/components/QuoteForm";
import { businessReasons, howItWorks } from "@/lib/content";

export const metadata: Metadata = {
  title: "For Businesses",
  description:
    "Bulk biofibre packaging for kirana stores, grocery stores, boutiques and retailers in Pune. Request a quote from Weavora.",
};

export default function ForBusinessesPage() {
  return (
    <>
      <PageHeader
        eyebrow="For Businesses"
        title={
          <>
            Your packaging. Our material.
            <br />
            <span className="italic text-earth">A better story.</span>
          </>
        }
        description="Weavora supplies biofibre carry bags directly to businesses in bulk — no middlemen, no minimum-order guesswork."
      />

      <section className="bg-ivory py-16 lg:py-24">
        <div className="container-edge">
          <div className="grid lg:grid-cols-2 gap-x-16 gap-y-16">
            <div>
              <Reveal>
                <p className="eyebrow mb-4">Why Weavora</p>
              </Reveal>
              <ul className="space-y-4">
                {businessReasons.map((reason, i) => (
                  <Reveal key={reason} delay={i * 0.06}>
                    <li className="flex items-start gap-3 font-sans text-charcoal/75">
                      <Check className="shrink-0 mt-0.5 text-forest" size={18} />
                      <span>{reason}</span>
                    </li>
                  </Reveal>
                ))}
              </ul>
            </div>

            <div>
              <Reveal>
                <p className="eyebrow mb-4">How It Works</p>
              </Reveal>
              <ol className="space-y-6">
                {howItWorks.map((item, i) => (
                  <Reveal key={item.step} delay={i * 0.06}>
                    <li className="flex gap-5">
                      <span className="font-display text-2xl text-gold/70 w-8 shrink-0">
                        {item.step}
                      </span>
                      <div>
                        <p className="font-display text-lg text-forest">{item.title}</p>
                        <p className="font-sans text-sm text-charcoal/60 mt-1">{item.description}</p>
                      </div>
                    </li>
                  </Reveal>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </section>

      <section id="quote" className="bg-cream py-20 lg:py-28 scroll-mt-24">
        <div className="container-edge max-w-3xl">
          <Reveal>
            <p className="eyebrow mb-4">Request a Quote</p>
          </Reveal>
          <Reveal delay={0.08}>
            <h2 className="font-display text-forest text-3xl sm:text-4xl mb-10">
              Start a Bulk Order
            </h2>
          </Reveal>
          <Reveal delay={0.14}>
            <div className="bg-ivory rounded-[2rem] p-8 sm:p-12">
              <QuoteForm />
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
