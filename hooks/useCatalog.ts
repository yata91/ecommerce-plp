"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { getCategories, getProducts } from "@/lib/catalog/api";
import type { CatalogStatus, Product } from "@/lib/catalog/types";

const PRODUCTS_PER_PAGE = 8;

export function useCatalog() {
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<string[]>([]);
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [status, setStatus] = useState<CatalogStatus>("loading");
  const [error, setError] = useState<string | null>(null);
  const [requestKey, setRequestKey] = useState(0);
  const [visibleCount, setVisibleCount] = useState(PRODUCTS_PER_PAGE);

  useEffect(() => {
    const controller = new AbortController();

    async function loadCatalog() {
      setStatus("loading");
      setError(null);

      try {
        const [nextProducts, nextCategories] = await Promise.all([
          getProducts(controller.signal),
          getCategories(controller.signal),
        ]);

        if (controller.signal.aborted) return;

        setProducts(nextProducts);
        setCategories(nextCategories);
        setStatus("success");
      } catch (reason) {
        if (controller.signal.aborted) return;

        setError(reason instanceof Error ? reason.message : "Unable to load products.");
        setStatus("error");
      }
    }

    loadCatalog();

    return () => controller.abort();
  }, [requestKey]);

  const retry = useCallback(() => setRequestKey((key) => key + 1), []);
  const clearCategory = useCallback(() => {
    setSelectedCategory("all");
    setVisibleCount(PRODUCTS_PER_PAGE);
  }, []);

  const selectCategory = useCallback(
    (category: string) => {
      setSelectedCategory(category);
      setVisibleCount(PRODUCTS_PER_PAGE);
    },
    [setSelectedCategory, setVisibleCount]
  );

  const filteredProducts = useMemo(() => {
    const matchingProducts =
      selectedCategory === "all"
        ? products
        : products.filter((product) => product.category === selectedCategory);

    return matchingProducts.filter(
      (product, index, collection) =>
        collection.findIndex((candidate) => candidate.id === product.id) === index
    );
  }, [products, selectedCategory]);

  const paginatedProducts = useMemo(
    () => filteredProducts.slice(0, visibleCount),
    [filteredProducts, visibleCount]
  );

  const matchingCount = filteredProducts.length;

  const hasMore = visibleCount < filteredProducts.length;

  const loadMore = useCallback(() => {
    setVisibleCount((prev) => Math.min(prev + PRODUCTS_PER_PAGE, filteredProducts.length));
  }, [filteredProducts]);

  return {
    categories,
    filteredProducts: paginatedProducts,
    selectedCategory,
    setSelectedCategory: selectCategory,
    clearCategory,
    status,
    error,
    retry,
    matchingCount,
    loadMore,
    hasMore,
  };
}
