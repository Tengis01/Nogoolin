import type { Metadata } from 'next';
import Link from 'next/link';
import { fetchActiveCategories, fetchPublishedProducts, siteUrl } from '@/lib/api/public';
import { catalogHref, parseCatalogQuery, type RouteSearchParams } from '@/lib/storefront/catalog-query';
import { Storefront } from '@/components/public/storefront';
import { CatalogToolbar } from '@/components/public/catalog-toolbar';
import { CatalogEmpty, CatalogUnavailable } from '@/components/public/catalog-states';
import { ProductGrid } from '@/components/public/product-grid';
import { Pagination } from '@/components/public/pagination';
import styles from '@/components/public/catalog-styles.module.css';

export const metadata: Metadata = {
  title: 'Бүтээгдэхүүн — Ногоолин',
  description: 'Сүсэг бишрэлийн бүтээгдэхүүний цахим лавлах — ангиллаар шүүж, кирилл, латин, англиар хайх.',
  alternates: { canonical: `${siteUrl()}/products` },
};

export default async function ProductsPage({ searchParams }: { searchParams: Promise<RouteSearchParams> }) {
  const query = parseCatalogQuery(await searchParams);
  const href = catalogHref(query);
  const [categories, inventory] = await Promise.allSettled([
    fetchActiveCategories(),
    fetchPublishedProducts({ page: query.page, category_slug: query.category, search: query.q }),
  ]);
  const activeCategory = categories.status === 'fulfilled'
    ? categories.value.find(({ slug }) => slug === query.category)
    : undefined;
  const result = inventory.status === 'fulfilled' ? inventory.value : undefined;

  return (
    <Storefront active="products">
      <main className={`store-wrap ${styles.page}`}>
        <nav aria-label="Зам" className={styles.breadcrumbs}>
          <Link href="/">Нүүр</Link><span aria-hidden="true">/</span>
          {activeCategory ? <><Link href="/products">Бүтээгдэхүүн</Link><span aria-hidden="true">/</span><span aria-current="page">{activeCategory.name}</span></> : <span aria-current="page">Бүтээгдэхүүн</span>}
        </nav>
        <div className={styles.heading}>
          <h1>{activeCategory?.name ?? 'Бүтээгдэхүүн'}</h1>
          {result && <p className={styles.muted} role="status">{result.meta.total} бүтээгдэхүүн</p>}
        </div>
        <CatalogToolbar categories={categories.status === 'fulfilled' ? categories.value : []} query={query} showClear={!result || result.meta.total > 0} />
        {!result ? <CatalogUnavailable retryHref={href} /> : (
          <>
            {categories.status === 'rejected' && <p className={styles.muted}>Ангиллыг ачаалж чадсангүй. <a href={href}>Дахин оролдох</a></p>}
            {result.data.length ? (
              <>
                <h2 className="sr-only">Бүтээгдэхүүний жагсаалт</h2>
                <ProductGrid products={result.data} returnHref={href} />
                <Pagination query={query} page={result.meta.page} totalPages={result.meta.total_pages} />
              </>
            ) : <CatalogEmpty query={query} lastPage={result.meta.total > 0 && query.page > result.meta.total_pages ? result.meta.total_pages : undefined} />}
          </>
        )}
      </main>
    </Storefront>
  );
}
