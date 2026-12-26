import Image from 'next/image';
import Link from 'next/link';
import type { Product } from '@nogoolin/validation-schemas';
import { productHref } from '@/lib/storefront/catalog-product';
import { ProductPlaceholder, ProductStock } from './product-presentation';

import styles from './catalog-styles.module.css';

export function formatPrice(price: number): string {
  return `${price.toLocaleString('en-US')}₮`;
}

export function ProductCard({ product, priority = false, returnHref }: {
  product: Product;
  priority?: boolean;
  returnHref?: string;
}) {
  const image = product.images?.[0];
  return (
    <article className={styles.card}>
      <Link href={productHref(product.slug, returnHref)} className={styles.cardLink} prefetch={false}>
        <div className={styles.cardMedia}>
          {image ? (
            <Image
              src={image.image_url}
              alt={image.alt_text || ''}
              fill
              sizes="(min-width: 1200px) 280px, (min-width: 1100px) 23vw, (min-width: 760px) 30vw, 45vw"
              priority={priority}
              fetchPriority={priority ? 'high' : undefined}
            />
          ) : <ProductPlaceholder compact />}
        </div>
        <h3>{product.name}</h3>
        <div className={styles.cardFoot}>
          <span className={styles.price}>{formatPrice(product.price)}</span>
          <ProductStock status={product.stock_status} />
        </div>
      </Link>

    </article>
  );
}
