"use client";

import Image from "next/image";
import { useState } from "react";
import type { Product } from "@/lib/catalog/types";

interface ProductCardProps {
  product: Product;
  onAddToCart: () => void;
}

export function ProductCard({ product, onAddToCart }: ProductCardProps) {
  const [added, setAdded] = useState(false);

  const handleAddToCart = () => {
    onAddToCart();
    setAdded(true);
  };

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-shadow hover:shadow-md">
      <div className="relative aspect-[4/3] overflow-hidden bg-slate-50">
        <Image
          src={product.image}
          alt={product.title}
          fill
          sizes="(min-width: 1280px) 25vw, (min-width: 768px) 33vw, (min-width: 640px) 50vw, 100vw"
          className="object-contain p-6 transition-transform duration-300 group-hover:scale-105"
        />
      </div>

      <div className="flex flex-1 flex-col p-5">
        <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-slate-500">
          {product.category}
        </p>
        <h2 className="line-clamp-2 min-h-12 text-base font-semibold leading-6 text-slate-950">
          {product.title}
        </h2>

        <div className="mt-3 flex items-center justify-between gap-3">
          <p className="text-lg font-bold text-slate-950">
            ${product.price.toFixed(2)}
          </p>
          <p className="text-sm text-slate-600" aria-label={`${product.rating.rate} out of 5 stars, ${product.rating.count} reviews`}>
            ★ {product.rating.rate.toFixed(1)} <span className="text-slate-400">({product.rating.count})</span>
          </p>
        </div>

        <button
          type="button"
          onClick={handleAddToCart}
          className="mt-5 min-h-11 w-full rounded-lg bg-slate-950 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-slate-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-900 focus-visible:ring-offset-2"
        >
          {added ? "Added to cart" : "Add to cart"}
        </button>
      </div>
    </article>
  );
}
