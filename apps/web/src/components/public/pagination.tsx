import Link from 'next/link';
import { catalogHref, type CatalogQuery } from '@/lib/storefront/catalog-query';
import styles from './catalog-styles.module.css';

export function Pagination({ query, page, totalPages }: { query: CatalogQuery; page: number; totalPages: number }) {
  if (totalPages <= 1) return null;
  return (
    <nav aria-label="Каталогийн хуудас" className={styles.pagination}>
      {page > 1 && <Link href={catalogHref({ ...query, page: page - 1 })} className={styles.quiet} rel="prev">Өмнөх</Link>}
      <span aria-current="page">{page} / {totalPages}</span>
      {page < totalPages && <Link href={catalogHref({ ...query, page: page + 1 })} className={styles.quiet} rel="next">Дараах</Link>}
    </nav>
  );
}
