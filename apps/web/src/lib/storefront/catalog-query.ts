export type RouteSearchParams = Record<string, string | string[] | undefined>;

export interface CatalogQuery {
  category?: string;
  q: string;
  page: number;
}

export const CATALOG_SEARCH_LIMIT = 200;

/** Matches the public API slug contract; never repair malformed slugs. */
export function isCatalogSlug(value: string): boolean {
  return value.length <= 120 && /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(value);
}

function first(value: RouteSearchParams[string]): string {
  return (Array.isArray(value) ? value[0] : value) ?? '';
}

export function parseCatalogQuery(params: RouteSearchParams): CatalogQuery {
  const category = first(params.category);
  const rawPage = first(params.page);
  const page = /^\d+$/.test(rawPage) ? Number(rawPage) : 1;
  // The API counts UTF-16 code units; avoid splitting a supplementary character.
  const q = first(params.q).trim().slice(0, CATALOG_SEARCH_LIMIT).replace(/[\uD800-\uDBFF]$/, '').trimEnd();
  return {
    category: isCatalogSlug(category) ? category : undefined,
    q,
    page: Number.isSafeInteger(page) && page > 0 ? page : 1,
  };
}

export function catalogHref({ category, q, page }: Partial<CatalogQuery> = {}): string {
  const search = new URLSearchParams();
  if (category) search.set('category', category);
  if (q) search.set('q', q);
  if (page && page > 1) search.set('page', String(page));
  return search.size ? `/products?${search}` : '/products';
}

/** Rebuild from known parameters; never use a supplied URL as a link directly. */
export function catalogReturnHref(value?: string): string {
  if (!value?.startsWith('/products?')) return '/products';
  return catalogHref(parseCatalogQuery(Object.fromEntries(new URLSearchParams(value.slice('/products?'.length)))));
}
