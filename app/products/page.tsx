import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import ProductGrid from "@/components/products/ProductGrid";
import CtaBanner from "@/components/sections/CtaBanner";
import { products } from "@/lib/content";

export const metadata: Metadata = {
  title: "Products",
  description:
    "Weavora biofibre bags for kirana stores, boutiques, gift shops and corporate gifting — available in Everyday, Premium and Custom lines.",
};

export default function ProductsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Products"
        title={
          <>
            Packaging, shaped
            <br />
            <span className="italic text-earth">around your business.</span>
          </>
        }
        description="Available in multiple sizes. Every product is built on the same biofibre foundation — recycled paper, water hyacinth and flower waste."
      />

      <section className="bg-ivory py-16 lg:py-24">
        <div className="container-edge">
          <ProductGrid products={products} />
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
