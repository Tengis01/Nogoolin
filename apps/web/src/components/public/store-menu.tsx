'use client';

import { useRef, useState, type ReactNode } from 'react';

export function StoreMenu({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const button = useRef<HTMLButtonElement>(null);
  return (
    <nav aria-label="Үндсэн цэс" onBlur={event => {
      if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
    }} onKeyDown={event => {
      if (event.key === 'Escape' && open) {
        setOpen(false);
        button.current?.focus();
      }
    }}>
      <button ref={button} type="button" aria-label="Цэс" aria-expanded={open}
        aria-controls="store-links" onClick={() => setOpen(!open)}>
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeLinecap="round" strokeWidth="1.6" aria-hidden="true">
          <path d={open ? 'M5 5l14 14M5 19L19 5' : 'M3 6h18M3 12h18M3 18h12'} />
        </svg>
      </button>
      <div id="store-links" data-open={open} onClick={event => {
        if (event.target instanceof Element && event.target.closest('a')) setOpen(false);
      }}>{children}</div>
    </nav>
  );
}
