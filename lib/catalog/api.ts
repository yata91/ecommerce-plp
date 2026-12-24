import { CATALOG_API } from "./config";
import type { Product } from "./types";

async function fetchJson<T>(path: string, signal?: AbortSignal): Promise<T> {
  const response = await fetch(`${CATALOG_API.baseUrl}${path}`, {
    headers: { Accept: "application/json" },
    signal,
  });

  if (!response.ok) {
    throw new Error(`Catalog request failed (${response.status})`);
  }

  return (await response.json()) as T;
}

function isProduct(value: unknown): value is Product {
  if (!value || typeof value !== "object") return false;

  const product = value as Partial<Product>;
  return (
    typeof product.id === "number" &&
    typeof product.title === "string" &&
    typeof product.price === "number" &&
    typeof product.description === "string" &&
    typeof product.category === "string" &&
    typeof product.image === "string" &&
    !!product.rating &&
    typeof product.rating.rate === "number" &&
    typeof product.rating.count === "number"
  );
}

export async function getProducts(signal?: AbortSignal): Promise<Product[]> {
  const products = await fetchJson<unknown>(CATALOG_API.productsPath, signal);

  if (!Array.isArray(products)) {
    throw new Error("Unexpected product response");
  }

  return products.filter(isProduct);
}

export async function getCategories(signal?: AbortSignal): Promise<string[]> {
  const categories = await fetchJson<unknown>(CATALOG_API.categoriesPath, signal);

  if (!Array.isArray(categories) || !categories.every((item) => typeof item === "string")) {
    throw new Error("Unexpected category response");
  }

  return categories;
}
