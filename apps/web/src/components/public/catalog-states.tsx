import Link from 'next/link';
import { catalogHref, type CatalogQuery } from '@/lib/storefront/catalog-query';
import styles from './catalog-styles.module.css';

export function CatalogUnavailable({ retryHref }: { retryHref: string }) {
  return (
    <section className={styles.message}>
      <h2>Каталог ачаалсангүй</h2>
      <p>Бүтээгдэхүүний мэдээллийг түр харах боломжгүй байна.</p>
      <a href={retryHref} className={styles.primary}>Дахин оролдох</a>
    </section>
  );
}

export function CatalogEmpty({ query, lastPage }: { query: CatalogQuery; lastPage?: number }) {
  if (lastPage) {
    return (
      <section className={styles.message}>
        <h2>Энэ хуудсанд бүтээгдэхүүн алга</h2>
        <Link href={catalogHref({ ...query, page: lastPage })} className={styles.primary}>Сүүлийн хуудас руу</Link>
      </section>
    );
  }
  return (
    <section className={styles.message}>
      <h2>Тохирох бүтээгдэхүүн олдсонгүй</h2>
      <p>{query.q ? 'Өөр үгээр хайх эсвэл хайлтаа арилгана уу.' : query.category ? 'Өөр ангилал сонгоно уу.' : 'Одоогоор каталогт бүтээгдэхүүн байхгүй байна.'}</p>
      <div className={styles.actions}>
        {query.q && <Link href={catalogHref({ category: query.category })} className={styles.primary}>Хайлтыг арилгах</Link>}
        {query.q && query.category && <Link href={catalogHref({ q: query.q })} className={styles.quiet}>Бүх ангиллаас хайх</Link>}
        {(query.category || query.q) && <Link href="/products" className={styles.quiet}>Бүх шүүлтүүр арилгах</Link>}
      </div>
    </section>
  );
}

export function CatalogLoading() {
  return (
    <section className={styles.toolbar}>
      <p role="status" className={styles.muted}>Бүтээгдэхүүнийг ачаалж байна…</p>
      <ul className={styles.grid} aria-hidden="true">
        {Array.from({ length: 8 }, (_, i) => <li key={i} className={styles.skeleton}><div /><span /><span /></li>)}
      </ul>
    </section>
  );
}
