import type { APIRequestContext } from "@playwright/test";

/**
 * Picks products for a test by what they are (several finishes, sample…)
 * from the built search index, so the tests work with whatever content is in
 * Sanity instead of assuming a particular category holds the right product.
 */
interface IndexProduct {
  slug: string;
  isSample: boolean;
  variants: { finish: { he?: string } | null }[];
}

async function indexProducts(
  request: APIRequestContext,
): Promise<IndexProduct[]> {
  const response = await request.get("/search-index.json");
  return ((await response.json()) as { products: IndexProduct[] }).products;
}

/** Paths of all products that match, in index order. */
export async function productPathsWhere(
  request: APIRequestContext,
  matches: (product: IndexProduct) => boolean,
): Promise<string[]> {
  return (await indexProducts(request))
    .filter(matches)
    .map((product) => `/product/${product.slug}`);
}

/** Path of the first product that matches, or null when there is none. */
export async function productPathWhere(
  request: APIRequestContext,
  matches: (product: IndexProduct) => boolean,
): Promise<string | null> {
  return (await productPathsWhere(request, matches))[0] ?? null;
}

export const hasSeveralFinishes = (product: IndexProduct) =>
  new Set(product.variants.map((v) => v.finish?.he).filter(Boolean)).size > 1;

export const isSample = (product: IndexProduct) => product.isSample;
