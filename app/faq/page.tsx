import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import FaqAccordion from "@/components/FaqAccordion";
import CtaBanner from "@/components/sections/CtaBanner";

export const metadata: Metadata = {
  title: "FAQ",
  description: "Frequently asked questions about Weavora's biofibre packaging.",
};

export default function FaqPage() {
  return (
    <>
      <PageHeader eyebrow="FAQ" title={<>Questions, answered.</>} />
      <section className="bg-ivory py-16 lg:py-24">
        <div className="container-edge max-w-3xl">
          <FaqAccordion />
        </div>
      </section>
      <CtaBanner />
    </>
  );
}
