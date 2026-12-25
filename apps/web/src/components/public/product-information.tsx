import Link from 'next/link';
import type { Product } from '@nogoolin/validation-schemas';
import { productPath } from '@/lib/storefront/catalog-product';
import { catalogHref } from '@/lib/storefront/catalog-query';
import { formatPrice } from './product-card';
import { ProductStock } from './product-presentation';
import { ProductGuidance } from './product-tabs';

import styles from './catalog-styles.module.css';

export function ProductInformation({ product, returnHref }: { product: Product; returnHref: string }) {
  return (
    <div className={styles.detailInfo}>
      {product.category && <Link className={styles.categoryLink} href={catalogHref({ category: product.category.slug })}>{product.category.name}</Link>}
      <h1>{product.name}</h1>
      {product.name_en && <p lang="en" className={styles.muted}>{product.name_en}</p>}
      <div className={styles.cardFoot}>
        <span className={styles.price}>{formatPrice(product.price)}</span>
        <ProductStock status={product.stock_status} />
      </div>
      {product.short_description && <p>{product.short_description}</p>}
      <div className={styles.actions}>

        <Link href={`${productPath(product.slug)}/inquiry`} className={styles.quiet}>Хүсэлт илгээх</Link>
      </div>
      <Link href={returnHref} className={styles.categoryLink}>Каталог руу буцах</Link>
      <ProductGuidance fullDescription={product.full_description} usageInstruction={product.usage_instruction} />
    </div>
  );
}
