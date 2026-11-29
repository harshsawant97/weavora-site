import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";

export const metadata: Metadata = { title: "Terms" };

export default function TermsPage() {
  return (
    <>
      <PageHeader eyebrow="Legal" title="Terms of Use" />
      <section className="bg-ivory py-16 lg:py-24">
        <div className="container-edge max-w-2xl font-sans text-charcoal/70 leading-relaxed space-y-4">
          <p>
            This is placeholder terms-of-use content. Replace this page with Weavora&rsquo;s
            actual terms before launch.
          </p>
        </div>
      </section>
    </>
  );
}
