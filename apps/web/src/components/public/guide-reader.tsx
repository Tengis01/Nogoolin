import Link from 'next/link';
import { getNextGuideTopic, guideHref, guideTopics, type GuideTopic } from './guide-content';
import { GuideIndex } from './guide-index';
import styles from './guide.module.css';

export function GuideReader({ topic }: { topic: GuideTopic }) {
  const next = getNextGuideTopic(topic);

  return (
    <div className={styles.reader}>
      <aside id="guide-index" className={styles.desktopIndex} aria-label="Танин мэдэхүй">
        <p className={styles.indexTitle}>Танин мэдэхүй</p>
        <GuideIndex active={topic.slug} label="Асуултууд" />
      </aside>
      <article id="guide-answer" className={styles.answer}>
        <div className={styles.folio}>
          <span>Танин мэдэхүй</span>
          <span>{guideTopics.indexOf(topic) + 1} / {guideTopics.length}</span>
        </div>
        <h1 id="guide-heading" tabIndex={-1}>{topic.title}</h1>
        <p className={styles.intro}>{topic.intro}</p>
        {topic.sections.map(([heading, text]) => (
          <section className={styles.chapter} key={heading}>
            <h2>{heading}</h2>
            <p>{text}</p>
          </section>
        ))}
        <p className={styles.note}>Туршилтын эх · Хийдийн албан ёсны заавар биш.</p>
        <Link id="guide-next" href={guideHref(next.slug)} className={styles.next}>
          <span>{next === guideTopics[0] ? 'Эхний асуулт' : 'Дараагийн асуулт'}</span>
          {next.title}
          {' '}
          <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M4 12h15m-6-6 6 6-6 6" /></svg>
        </Link>
      </article>
    </div>
  );
}
