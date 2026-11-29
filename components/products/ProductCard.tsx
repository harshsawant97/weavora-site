"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import type { Product } from "@/lib/content";

type ProductCardProps = {
  product: Product;
  onSelect: (product: Product) => void;
};

export default function ProductCard({ product, onSelect }: ProductCardProps) {
  return (
    <motion.button
      onClick={() => onSelect(product)}
      whileHover={{ y: -8 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className="group text-left w-full focus-visible:outline-2 focus-visible:outline-forest rounded-2xl"
      aria-haspopup="dialog"
    >
      <div className="relative aspect-[4/5] rounded-2xl overflow-hidden bg-sage/10">
        <Image
          src={product.image}
          alt={product.name}
          fill
          className="object-cover transition-transform duration-700 ease-organic group-hover:scale-105"
        />
        <span className="absolute top-5 left-5 eyebrow bg-ivory/90 px-3 py-1.5 rounded-full !text-forest">
          {product.category}
        </span>
      </div>
      <div className="mt-6 flex items-start justify-between gap-4">
        <div>
          <h3 className="font-display text-xl text-forest">{product.name}</h3>
          <p className="mt-1.5 font-sans text-sm text-charcoal/60 leading-relaxed line-clamp-2">
            {product.description}
          </p>
        </div>
      </div>
      <span className="mt-4 inline-block font-sans text-xs uppercase tracking-widest text-earth link-underline">
        View details
      </span>
    </motion.button>
  );
}
