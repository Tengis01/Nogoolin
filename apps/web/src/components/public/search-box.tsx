'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useEffect, useRef, type FormEvent } from 'react';
import { catalogHref, CATALOG_SEARCH_LIMIT, parseCatalogQuery, type CatalogQuery } from '@/lib/storefront/catalog-query';
import styles from './catalog-styles.module.css';

export function SearchBox({ query, showClear }: { query: CatalogQuery; showClear: boolean }) {
  const router = useRouter();
  const field = useRef<HTMLInputElement>(null);

  // Back/forward restores the submitted query without remounting the focused field.
  useEffect(() => {
    if (field.current) field.current.value = query.q;
  }, [query.category, query.q]);

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const q = new FormData(event.currentTarget).get('q');
    router.push(catalogHref(parseCatalogQuery({ category: query.category, q: typeof q === 'string' ? q : '' })));
  }

  return (
    <form action="/products" method="get" role="search" className={styles.search} onSubmit={submit}>
      {query.category && <input type="hidden" name="category" value={query.category} />}
      <input
        aria-label="Бүтээгдэхүүн хайх"
        autoComplete="off"
        defaultValue={query.q}
        enterKeyHint="search"
        maxLength={CATALOG_SEARCH_LIMIT}
        name="q"
        placeholder="Бүтээгдэхүүн хайх"
        ref={field}
        type="search"
      />
      <button type="submit" className={styles.primary}>Хайх</button>
      {showClear && query.q && <Link href={catalogHref({ category: query.category })} className={styles.quiet}>Хайлтыг арилгах</Link>}
    </form>
  );
}
