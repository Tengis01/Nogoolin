import Link from 'next/link';
import { guideGroups, guideHref } from './guide-content';
import styles from './guide.module.css';

type Props = {
  active: string;
  label: string;
  onCurrent?: () => void;
};

export function GuideIndex({ active, label, onCurrent }: Props) {
  return (
    <nav aria-label={label} className={styles.index}>
      {guideGroups.map(({ title, topics }) => (
        <div key={title}>
          <p className={styles.groupTitle}>{title}</p>
          <ul>
            {topics.map(({ slug, title }) => (
              <li key={slug}>
                <Link
                  href={guideHref(slug)}
                  aria-current={slug === active ? 'page' : undefined}
                  onNavigate={onCurrent && slug === active ? (event) => {
                    event.preventDefault();
                    onCurrent();
                  } : undefined}
                >
                  {title}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </nav>
  );
}
