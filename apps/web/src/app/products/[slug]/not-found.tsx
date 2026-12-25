import Link from 'next/link';
import { Storefront } from '@/components/public/storefront';
import styles from '@/components/public/catalog-styles.module.css';

export default function ProductNotFound() {
  return (
    <Storefront active="products">
      <main className={`store-wrap ${styles.page}`}>
        <section className={styles.message}>
          <h1>Бүтээгдэхүүн олдсонгүй</h1>
          <p>Энэ бүтээгдэхүүн байхгүй эсвэл нийтлэгдээгүй байна.</p>
          <Link href="/products" className={styles.primary}>Каталог руу буцах</Link>
        </section>
      </main>
    </Storefront>
  );
}
