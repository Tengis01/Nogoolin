import type { Product } from '@nogoolin/validation-schemas';
import { ProductCard } from './product-card';
import styles from './catalog-styles.module.css';

export function ProductGrid({ products, priority = true, returnHref }: {
  products: Product[];
  priority?: boolean;
  returnHref?: string;
}) {
  const priorityIndex = priority ? products.findIndex((product) => product.images?.length) : -1;
  return (
    <ul aria-label="Бүтээгдэхүүний жагсаалт" className={styles.grid}>
      {products.map((product, i) => (
        <li key={product.id}>
          <ProductCard product={product} priority={i === priorityIndex} returnHref={returnHref} />
        </li>
      ))}
    </ul>
  );
}
