"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import { useEffect } from "react";
import Button from "@/components/ui/Button";
import type { Product } from "@/lib/content";

type ProductModalProps = {
  product: Product | null;
  onClose: () => void;
};

export default function ProductModal({ product, onClose }: ProductModalProps) {
  useEffect(() => {
    if (!product) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [product, onClose]);

  return (
    <AnimatePresence>
      {product && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[60] flex items-end sm:items-center justify-center p-0 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-label={product.name}
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-charcoal/60 backdrop-blur-sm"
          />

          <motion.div
            initial={{ opacity: 0, y: 40, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.98 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="relative bg-ivory w-full sm:max-w-3xl max-h-[92vh] overflow-y-auto rounded-t-3xl sm:rounded-3xl grid sm:grid-cols-2"
          >
            <button
              onClick={onClose}
              aria-label="Close product details"
              className="absolute top-4 right-4 z-10 p-2 bg-ivory/90 rounded-full text-forest hover:bg-forest hover:text-ivory transition-colors"
            >
              <X size={20} />
            </button>

            <div className="relative aspect-[4/3] sm:aspect-auto sm:h-full">
              <Image src={product.image} alt={product.name} fill className="object-cover" />
            </div>

            <div className="p-7 sm:p-9">
              <p className="eyebrow mb-3">{product.category}</p>
              <h3 className="font-display text-3xl text-forest leading-tight">{product.name}</h3>
              <p className="mt-4 font-sans text-sm text-charcoal/70 leading-relaxed">
                {product.description}
              </p>

              <dl className="mt-7 space-y-4 text-sm">
                <div>
                  <dt className="font-sans uppercase tracking-widest text-xs text-earth/70">Material</dt>
                  <dd className="mt-1 font-sans text-charcoal/80">{product.material}</dd>
                </div>
                <div>
                  <dt className="font-sans uppercase tracking-widest text-xs text-earth/70">
                    Applications
                  </dt>
                  <dd className="mt-1 font-sans text-charcoal/80">
                    {product.applications.join(" · ")}
                  </dd>
                </div>
                <div>
                  <dt className="font-sans uppercase tracking-widest text-xs text-earth/70">
                    Customisation
                  </dt>
                  <dd className="mt-1 font-sans text-charcoal/80">{product.customisation}</dd>
                </div>
                <div>
                  <dt className="font-sans uppercase tracking-widest text-xs text-earth/70">
                    Minimum Order
                  </dt>
                  <dd className="mt-1 font-sans text-charcoal/80">{product.moq}</dd>
                </div>
              </dl>

              <div className="mt-8">
                <Button href={`/for-businesses#quote?product=${product.id}`} className="w-full justify-center">
                  Request a Quote
                </Button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
