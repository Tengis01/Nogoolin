'use client';

import { useId, useRef, useState } from 'react';
import Image from 'next/image';
import type { ProductImage } from '@nogoolin/validation-schemas';
import { ProductPlaceholder } from './product-presentation';
import styles from './catalog-styles.module.css';

function Chevron({ next = false }: { next?: boolean }) {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={next ? 'm9 5 7 7-7 7' : 'm15 5-7 7 7 7'} />
    </svg>
  );
}

export function ProductGallery({ images, productName }: { images: ProductImage[]; productName: string }) {
  const [selected, setSelected] = useState(0);
  const [failed, setFailed] = useState<ReadonlySet<string>>(new Set());
  const [zoomOpen, setZoomOpen] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  const start = useRef<{ x: number; y: number } | null>(null);
  const swiped = useRef(false);
  const dialogTitle = useId();
  const current = images[selected];
  const step = (direction: number) => setSelected((index) => (index + direction + images.length) % images.length);
  const alt = current?.alt_text || `${productName} — зураг ${selected + 1}`;

  return (
    <section
      aria-label="Бүтээгдэхүүний зураг"
      className={styles.gallery}
      onKeyDown={(event) => {
        if (zoomOpen || images.length < 2 || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
        if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
        event.preventDefault();
        step(event.key === 'ArrowLeft' ? -1 : 1);
      }}
    >
      <div
        className={styles.stage}
        onTouchStart={(event) => {
          swiped.current = false;
          const touch = event.touches[0];
          start.current = touch && event.touches.length === 1 ? { x: touch.clientX, y: touch.clientY } : null;
        }}
        onTouchCancel={() => { start.current = null; }}
        onTouchEnd={(event) => {
          if (!start.current || event.touches.length > 0 || images.length < 2) return;
          const touch = event.changedTouches[0];
          const position = start.current;
          start.current = null;
          if (!touch) return;
          const dx = touch.clientX - position.x;
          const dy = touch.clientY - position.y;
          if (Math.abs(dx) >= 42 && Math.abs(dx) > Math.abs(dy) * 1.3) {
            swiped.current = true;
            step(dx > 0 ? -1 : 1);
          }
        }}
      >
        {current && !failed.has(current.id) ? (
          <button type="button" aria-label={`Зургийг томруулах: ${alt}`} onClick={(event) => {
            if (swiped.current && event.detail > 0) { swiped.current = false; return; }
            setZoomOpen(true);
            dialog.current?.showModal();
          }}>
            <Image
              key={current.id}
              src={current.image_url}
              alt={alt}
              fill
              sizes="(min-width: 1100px) 510px, (min-width: 900px) 48vw, (min-width: 560px) 510px, 91vw"
              priority={selected === 0}
              fetchPriority={selected === 0 ? 'high' : undefined}
              onError={() => setFailed((previous) => new Set(previous).add(current.id))}
            />
          </button>
        ) : <ProductPlaceholder failed={Boolean(current)} />}
      </div>
      {images.length > 1 && (
        <div className={styles.galleryControls}>
          <button className={styles.iconButton} type="button" aria-label="Өмнөх зураг" onClick={() => step(-1)}><Chevron /></button>
          <p className={styles.muted} role="status">Зураг {selected + 1} / {images.length}</p>
          <button className={styles.iconButton} type="button" aria-label="Дараах зураг" onClick={() => step(1)}><Chevron next /></button>
        </div>
      )}
      <dialog ref={dialog} className={styles.zoom} aria-labelledby={dialogTitle} onClose={() => setZoomOpen(false)}>
        <div className={styles.zoomHeader}>
          <h2 id={dialogTitle}>{productName}</h2>
          <button type="button" className={styles.quiet} onClick={() => dialog.current?.close()}>Хаах</button>
        </div>
        {zoomOpen && current && (
          <div className={styles.zoomMedia}>
            <Image src={current.image_url} alt={alt} fill sizes="(min-width: 790px) 700px, 90vw" />
          </div>
        )}
      </dialog>
    </section>
  );
}
