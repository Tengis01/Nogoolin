import Link from 'next/link';
import type { Category } from '@nogoolin/validation-schemas';
import { catalogHref, type CatalogQuery } from '@/lib/storefront/catalog-query';
import styles from './catalog-styles.module.css';

export function CategoryChips({ categories, query }: { categories: Category[]; query: CatalogQuery }) {
  const choices = [{ slug: undefined, name: 'Бүгд' }, ...categories];
  return (
    <nav aria-label="Бүтээгдэхүүний ангилал" className={styles.chips}>
      {choices.map(({ slug, name }) => (
        <Link
          key={slug ?? 'all'}
          href={catalogHref({ category: slug, q: query.q })}
          aria-current={slug === query.category ? 'page' : undefined}
          className={styles.chip}
          prefetch={false}
        >
          {name}
        </Link>
      ))}
    </nav>
  );
}
