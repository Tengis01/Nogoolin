import styles from './catalog-styles.module.css';

export function ProductGuidance({ fullDescription, usageInstruction }: {
  fullDescription: string | null;
  usageInstruction: string | null;
}) {
  const description = fullDescription?.trim();
  const instructions = usageInstruction?.trim();
  if (!description && !instructions) return null;

  return (
    <div className={styles.detailGuidance}>
      {description && <section><h2>Дэлгэрэнгүй тайлбар</h2><p>{description}</p></section>}
      {instructions && <section><h2>Хэрэглэх заавар</h2><p>{instructions}</p></section>}
    </div>
  );
}
