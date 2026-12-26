import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { fetchProductBySlug, siteUrl } from '@/lib/api/public';
import { productHref, productJsonLd, productMetadata, publishedProduct } from '@/lib/storefront/catalog-product';
import { catalogReturnHref, isCatalogSlug, type RouteSearchParams } from '@/lib/storefront/catalog-query';
import { Storefront } from '@/components/public/storefront';
import { ProductGallery } from '@/components/public/product-gallery';
import { ProductInformation } from '@/components/public/product-information';
import styles from '@/components/public/catalog-styles.module.css';

interface Props {
  params: Promise<{ slug: string }>;
  searchParams: Promise<RouteSearchParams>;
}

async function loadProduct(slug: string) {
  if (!isCatalogSlug(slug)) return { state: 'missing' } as const;
  try {
    const product = publishedProduct(await fetchProductBySlug(slug));
    return product ? { state: 'found', product } as const : { state: 'missing' } as const;
  } catch {
    return { state: 'unavailable' } as const;
  }
}

export async function generateMetadata({ params }: Pick<Props, 'params'>): Promise<Metadata> {
  const { slug } = await params;
  const result = await loadProduct(slug);
  if (result.state === 'found') return productMetadata(result.product, siteUrl());
  return {
    title: result.state === 'missing' ? 'Бүтээгдэхүүн олдсонгүй — Ногоолин' : 'Бүтээгдэхүүн ачаалсангүй — Ногоолин',
    robots: { index: false },
  };
}

export default async function ProductDetailPage({ params, searchParams }: Props) {
  const { slug } = await params;
  const [result, search] = await Promise.all([loadProduct(slug), searchParams]);
  const returnHref = catalogReturnHref(typeof search.from === 'string' ? search.from : undefined);
  if (result.state === 'missing') notFound();

  return (
    <Storefront active="products">
      <main className={`store-wrap ${styles.page}`}>
        <nav aria-label="Зам" className={styles.breadcrumbs}>
          <Link href="/">Нүүр</Link><span aria-hidden="true">/</span>
          <Link href={returnHref}>Бүтээгдэхүүн</Link>
          {result.state === 'found' && <><span aria-hidden="true">/</span><span aria-current="page">{result.product.name}</span></>}
        </nav>
        {result.state === 'found' ? (
          <>
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: productJsonLd(result.product, siteUrl()) }} />
            <div className={styles.detailGrid}>
              <ProductGallery key={result.product.id} images={result.product.images ?? []} productName={result.product.name} />
              <ProductInformation product={result.product} returnHref={returnHref} />
            </div>
          </>
        ) : (
          <section className={styles.message}>
            <h1>Бүтээгдэхүүн ачаалсангүй</h1>
            <p>Мэдээллийг түр харах боломжгүй байна.</p>
            <a className={styles.primary} href={productHref(slug, returnHref)}>Дахин оролдох</a>
          </section>
        )}
      </main>
    </Storefront>
  );
}
