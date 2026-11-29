import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";

export const metadata: Metadata = { title: "Privacy Policy" };

export default function PrivacyPage() {
  return (
    <>
      <PageHeader eyebrow="Legal" title="Privacy Policy" />
      <section className="bg-ivory py-16 lg:py-24">
        <div className="container-edge max-w-2xl font-sans text-charcoal/70 leading-relaxed space-y-4">
          <p>
            This is placeholder privacy policy content. Replace this page with Weavora&rsquo;s
            actual privacy policy before launch, covering what information is collected through
            the quote form, how it is stored, and how it is used.
          </p>
        </div>
      </section>
    </>
  );
}
