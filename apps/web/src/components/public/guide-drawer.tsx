'use client';

import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState, type PointerEvent, type ReactNode } from 'react';
import { firstGuideTopic } from './guide-content';
import { GuideIndex } from './guide-index';
import { guideSwipe } from './guide-swipe';
import styles from './guide.module.css';

const mobileQuery = '(max-width: 860px)';

type SwipeStart = { id: number; x: number; y: number; wasOpen: boolean };

export function GuideDrawer({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const previousPath = useRef(pathname);
  const active = pathname.split('/').filter(Boolean)[1] ?? firstGuideTopic.slug;
  const dialog = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const swipe = useRef<SwipeStart | null>(null);
  const lastSwipe = useRef(-Infinity);
  const restore = useRef(true);
  const [expanded, setExpanded] = useState(false);

  function open() {
    if (!dialog.current || dialog.current.open || !window.matchMedia(mobileQuery).matches) return;
    restore.current = true;
    dialog.current.showModal();
    setExpanded(true);
  }

  useEffect(() => {
    if (previousPath.current === pathname) return;
    previousPath.current = pathname;
    restore.current = false;
    if (dialog.current?.open) dialog.current.close();
    document.getElementById('guide-heading')?.focus();
  }, [pathname]);

  useEffect(() => {
    const mobile = window.matchMedia(mobileQuery);
    function onResize() {
      if (mobile.matches || !dialog.current?.open) return;
      restore.current = false;
      dialog.current.close();
      document.querySelector<HTMLElement>('#guide-index a[aria-current="page"]')?.focus();
    }
    mobile.addEventListener('change', onResize);
    return () => mobile.removeEventListener('change', onResize);
  }, []);

  function startSwipe(event: PointerEvent<HTMLElement>) {
    if (event.pointerType !== 'touch' || !event.isPrimary || !window.matchMedia(mobileQuery).matches) return;
    // Leave the browser's edge-back gesture alone, and never start on a button.
    const wasOpen = dialog.current?.open ?? false;
    if ((!wasOpen && event.clientX < 26) || (event.target as Element).closest('button')) return;
    swipe.current = { id: event.pointerId, x: event.clientX, y: event.clientY, wasOpen };
  }

  function finishSwipe(event: PointerEvent<HTMLElement>) {
    const start = swipe.current;
    if (!start || start.id !== event.pointerId) return;
    swipe.current = null;
    if (!window.matchMedia(mobileQuery).matches || start.wasOpen !== dialog.current?.open) return;
    const direction = guideSwipe(event.clientX - start.x, event.clientY - start.y);
    if (start.wasOpen ? direction !== 'left' : direction !== 'right') return;
    lastSwipe.current = performance.now();
    if (start.wasOpen) dialog.current?.close();
    else open();
  }

  return (
    <main
      id="learn-guide"
      className={`store-wrap ${styles.guide}`}
      onPointerDown={startSwipe}
      onPointerUp={finishSwipe}
      onPointerCancel={(event) => { if (swipe.current?.id === event.pointerId) swipe.current = null; }}
      onClickCapture={(event) => {
        // Touch swipes on a question link must not also activate the link.
        if (event.detail !== 0 && performance.now() - lastSwipe.current < 400) {
          event.preventDefault();
          event.stopPropagation();
        }
      }}
    >
      {children}
      <div className={styles.dock}>
        <button
          type="button"
          id="guide-questions-trigger"
          ref={trigger}
          aria-haspopup="dialog"
          aria-controls="guide-questions"
          aria-expanded={expanded}
          onClick={open}
        >
          <svg aria-hidden="true" width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"><path d="M8 6h13M8 12h13M8 18h13M3 6h.5M3 12h.5M3 18h.5" /></svg>
          Асуултууд
        </button>
      </div>
      <dialog
        id="guide-questions"
        ref={dialog}
        className={styles.drawer}
        aria-labelledby="guide-questions-title"
        onClose={(event) => {
          if (event.currentTarget.open) return;
          setExpanded(false);
          if (restore.current && window.matchMedia(mobileQuery).matches) {
            trigger.current?.focus({ preventScroll: true });
          }
        }}
        onClick={(event) => {
          if (event.target === event.currentTarget && event.clientX > event.currentTarget.getBoundingClientRect().right) {
            event.currentTarget.close();
          }
        }}
      >
        <header>
          <h2 id="guide-questions-title">Асуултууд</h2>
          <button type="button" id="guide-questions-close" aria-label="Хаах" onClick={() => dialog.current?.close()}>
            <svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"><path d="m6 6 12 12M18 6 6 18" /></svg>
          </button>
        </header>
        <GuideIndex active={active} label="Сэдэв сонгох" onCurrent={() => dialog.current?.close()} />
      </dialog>
    </main>
  );
}
