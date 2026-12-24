"use client";

import { useCart } from "@/hooks/useCart";
import { useCatalog } from "@/hooks/useCatalog";
import { useInfiniteScroll } from "@/hooks/useInfiniteScroll";
import { CategoryFilter } from "./CategoryFilter";
import { ProductGrid } from "./ProductGrid";
import { ProductSkeleton } from "./ProductSkeleton";

export function CatalogBrowser() {
  const {
    categories,
    filteredProducts,
    selectedCategory,
    setSelectedCategory,
    clearCategory,
    status,
    error,
    retry,
    matchingCount,
    loadMore,
    hasMore,
  } = useCatalog();
  const { itemCount, addToCart } = useCart();
  const sentinelRef = useInfiniteScroll(loadMore, status === "success" && hasMore);

  return (
    <>
      <header className="mb-8 flex items-center justify-between gap-4">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-500">Store</p>
          <h1 className="mt-1 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">Shop collection</h1>
        </div>
        <div className="rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-800 shadow-sm" aria-live="polite">
          Cart: {itemCount}
        </div>
      </header>

      {status === "success" && (
        <div className="mb-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <CategoryFilter
              categories={categories}
              selectedCategory={selectedCategory}
              onCategoryChange={setSelectedCategory}
              onClear={clearCategory}
            />
            <p className="text-sm text-slate-600" aria-live="polite">
              {matchingCount}{" "}
              {matchingCount === 1 ? "product" : "products"}
            </p>
          </div>
        </div>
      )}

      {status === "loading" && <ProductSkeleton />}

      {status === "error" && (
        <div className="rounded-2xl border border-red-200 bg-red-50 px-6 py-12 text-center" role="alert">
          <p className="text-lg font-semibold text-red-950">We couldn&apos;t load the catalog</p>
          <p className="mt-2 text-sm text-red-700">{error}</p>
          <button
            type="button"
            onClick={retry}
            className="mt-5 rounded-lg bg-red-700 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-red-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-700 focus-visible:ring-offset-2"
          >
            Try again
          </button>
        </div>
      )}

      {status === "success" && (
        <>
          <ProductGrid products={filteredProducts} onAddToCart={addToCart} />
          {hasMore ? (
            <div ref={sentinelRef} className="h-1.5 w-full" aria-hidden="true" />
          ) : (
            <p className="mt-8 text-center text-sm text-slate-500" aria-live="polite">
              You&apos;ve viewed all {matchingCount} products
            </p>
          )}
        </>
      )}
    </>
  );
}
