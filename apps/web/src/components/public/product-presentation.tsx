import type { Product } from '@nogoolin/validation-schemas';
import { stockLabels } from '@/lib/storefront/catalog-product';
import styles from './catalog-styles.module.css';

export function ProductStock({ status }: { status: Product['stock_status'] }) {
  return <span className={styles.stock} data-stock={status}>{stockLabels[status]}</span>;
}

export function ProductPlaceholder({ compact = false, failed = false }: { compact?: boolean; failed?: boolean }) {
  return (
    <div className={styles.placeholder}>
      <svg viewBox="0 0 64 64" fill="none" aria-hidden="true" width="56" height="56">
        <circle cx="32" cy="32" r="28" stroke="currentColor" opacity=".4" />
        <circle cx="32" cy="32" r="21" stroke="currentColor" strokeDasharray="2 4" />
        <circle cx="32" cy="32" r="14" stroke="currentColor" opacity=".45" />
      </svg>
      <span className={compact ? 'sr-only' : undefined}>{failed ? 'Зургийг ачаалж чадсангүй' : 'Зураг байхгүй'}</span>
    </div>
  );
}
