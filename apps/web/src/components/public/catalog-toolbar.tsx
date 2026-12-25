import type { Category } from '@nogoolin/validation-schemas';
import type { CatalogQuery } from '@/lib/storefront/catalog-query';
import { CategoryChips } from './category-chips';
import { SearchBox } from './search-box';
import styles from './catalog-styles.module.css';

export function CatalogToolbar({ categories, query, showClear }: { categories: Category[]; query: CatalogQuery; showClear: boolean }) {
  return (
    <section aria-label="Шүүлтүүр ба хайлт" className={styles.toolbar}>
      <SearchBox query={query} showClear={showClear} />
      <CategoryChips categories={categories} query={query} />
    </section>
  );
}
