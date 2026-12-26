import type { Product } from '@nogoolin/validation-schemas';
import type { Metadata } from 'next';

export const stockLabels = {
  in_stock: 'Бэлэн байгаа',
  pre_order: 'Захиалгаар',
  out_of_stock: 'Түр байхгүй',
} satisfies Record<Product['stock_status'], string>;

const availability = {
  in_stock: 'InStock',
  pre_order: 'PreOrder',
  out_of_stock: 'OutOfStock',
} satisfies Record<Product['stock_status'], string>;

export function productPath(slug: string): string {
  return `/products/${encodeURIComponent(slug)}`;
}

export function productHref(slug: string, returnHref?: string): string {
  const path = productPath(slug);
  if (!returnHref || returnHref === '/products') return path;
  return `${path}?${new URLSearchParams({ from: returnHref })}`;
}

export function publishedProduct(product: Product | null): Product | null {
  return product?.status === 'published' ? product : null;
}

function metadataImages(product: Product, base: string): { url: string; alt: string }[] {
  return (product.images ?? []).flatMap((image) => {
    if (!image.image_url.trim()) return [];
    try {
      const url = new URL(image.image_url, base);
      if (url.protocol !== 'http:' && url.protocol !== 'https:') return [];
      return [{ url: url.href, alt: image.alt_text || product.name }];
    } catch {
      return [];
    }
  });
}

export function productMetadata(product: Product, base: string): Metadata {
  const url = new URL(productPath(product.slug), base).href;
  const description = product.short_description || `${product.name} — Ногоолин цахим лавлах`;
  const image = metadataImages(product, base)[0];
  return {
    title: `${product.name} — Ногоолин`,
    description,
    alternates: { canonical: url },
    openGraph: {
      type: 'website',
      title: product.name,
      description,
      url,
      images: image ? [image] : undefined,
    },
  };
}

export function productJsonLd(product: Product, base: string): string {
  const url = new URL(productPath(product.slug), base).href;
  const images = metadataImages(product, base);
  return JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: product.name,
    alternateName: product.name_en || undefined,
    description: product.short_description || undefined,
    image: images.length ? images.map((image) => image.url) : undefined,
    url,
    category: product.category?.name,
    offers: {
      '@type': 'Offer',
      price: product.price,
      priceCurrency: 'MNT',
      availability: `https://schema.org/${availability[product.stock_status]}`,
      url,
    },
  // Ampersand and angle brackets are unnecessary in raw script text; especially
  // escape “<” so untrusted product strings cannot terminate the script.
  }).replace(/[<>&\u2028\u2029]/g, (character) => `\\u${character.charCodeAt(0).toString(16).padStart(4, '0')}`);
}
