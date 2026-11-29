import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import Button from "@/components/ui/Button";
import ProductGrid from "@/components/products/ProductGrid";
import { products } from "@/lib/content";

export default function ProductsPreview() {
  return (
    <section className="relative bg-ivory py-24 lg:py-32">
      <div className="container-edge">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-8 mb-16">
          <SectionHeading
            eyebrow="The Product Line"
            title={
              <>
                Packaging, shaped
                <br />
                <span className="italic text-earth">around your business.</span>
              </>
            }
          />
          <Reveal delay={0.2}>
            <Button href="/products" variant="secondary">
              Explore All Products
            </Button>
          </Reveal>
        </div>

        <ProductGrid products={products} />
      </div>
    </section>
  );
}
