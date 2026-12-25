import type { ReactNode } from 'react';
import Link from 'next/link';
import Image from 'next/image';

import { StoreMenu } from './store-menu';
import './storefront.css';

interface StorefrontProps {
  active?: 'home' | 'products' | 'learn';
  children: ReactNode;
}

export function Storefront({ active = 'home', children }: StorefrontProps) {
  return (
    <div className="store">
      <a href="#store-content" className="store-skip">Үндсэн агуулга руу алгасах</a>
      <header className="store-header">
        <div className="store-wrap">
          <Link href="/" className="store-brand">
            <Image src="/store/mark.svg" alt="" width={34} height={34} unoptimized />
            НОГООЛИН
          </Link>
          <StoreMenu>
            <Link href="/products" aria-current={active === 'products' ? 'page' : undefined}>Бүтээгдэхүүн</Link>
            <Link href="/learn" aria-current={active === 'learn' ? 'page' : undefined}>Танин мэдэхүй</Link>
            <Link href="/#faq">Түгээмэл асуултууд</Link>

          </StoreMenu>
        </div>
      </header>
      <div id="store-content" tabIndex={-1}>{children}</div>
      <footer className="store-footer">
        <div className="store-wrap">
          <span>© 2026 Ногоолин</span>
          <Link href="/products">Бүтээгдэхүүн</Link>
          <Link href="/learn">Танин мэдэхүй</Link>
          <Link href="/#faq">Түгээмэл асуултууд</Link>
        </div>
      </footer>
    </div>
  );
}
