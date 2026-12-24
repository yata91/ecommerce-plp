"use client";

import { Fragment } from "react";
import { useGridColumns } from "@/hooks/useGridColumns";
import { gridLayoutConfig } from "@/lib/catalog/gridConfig";
import type { Product } from "@/lib/catalog/types";
import { ProductCard } from "./ProductCard";
import { gridRichComponents } from "./gridRichComponents";

interface ProductGridProps {
  products: Product[];
  onAddToCart: () => void;
}

export function ProductGrid({ products, onAddToCart }: ProductGridProps) {
  const columns = useGridColumns();

  const insertionIndexMap = new Map<number, (typeof gridLayoutConfig.insertions)[number]["component"][]>();
  const seenComponentTypes = new Set<(typeof gridLayoutConfig.insertions)[number]["component"]>();
  for (const insertion of gridLayoutConfig.insertions) {
    if (seenComponentTypes.has(insertion.component)) continue;
    seenComponentTypes.add(insertion.component);

    const index = insertion.afterRow * columns;
    const existing = insertionIndexMap.get(index) ?? [];
    if (!existing.includes(insertion.component)) {
      insertionIndexMap.set(index, [...existing, insertion.component]);
    }
  }

  const endInsertions = Array.from(
    new Set(
      Array.from(insertionIndexMap.entries())
        .filter(([index]) => index >= products.length)
        .flatMap(([, componentTypes]) => componentTypes)
    )
  );

  if (products.length === 0) {
    return (
      <div className="rounded-2xl border border-dashed border-slate-300 bg-slate-50 px-6 py-16 text-center">
        <p className="text-lg font-semibold text-slate-900">No products found</p>
        <p className="mt-2 text-sm text-slate-600">Try selecting a different category.</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {products.map((product, index) => (
        <Fragment key={product.id}>
          {insertionIndexMap.get(index)?.map((componentType) => {
            const RichComponent = gridRichComponents[componentType];
            return <RichComponent key={`${componentType}-${index}`} />;
          })}
          <ProductCard product={product} onAddToCart={onAddToCart} />
        </Fragment>
      ))}

      {endInsertions.map((componentType, index) => {
        const RichComponent = gridRichComponents[componentType];
        return <RichComponent key={`${componentType}-end-${index}`} />;
      })}
    </div>
  );
}
