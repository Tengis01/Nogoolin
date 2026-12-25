import type { ReactNode } from 'react';
import { GuideDrawer } from '@/components/public/guide-drawer';
import { Storefront } from '@/components/public/storefront';

export default function LearnLayout({ children }: { children: ReactNode }) {
  return (
    <Storefront active="learn">
      <GuideDrawer>{children}</GuideDrawer>
    </Storefront>
  );
}
