import { CatalogLoading } from '@/components/public/catalog-states';
import { Storefront } from '@/components/public/storefront';
import styles from '@/components/public/catalog-styles.module.css';

export default function ProductsLoading() {
  return (
    <Storefront active="products">
      <main className={`store-wrap ${styles.page}`}>
        <div className={styles.heading}><h1>Бүтээгдэхүүн</h1></div>
        <CatalogLoading />
      </main>
    </Storefront>
  );
}
