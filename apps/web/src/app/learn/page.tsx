import type { Metadata } from 'next';
import { firstGuideTopic } from '@/components/public/guide-content';
import { GuideReader } from '@/components/public/guide-reader';

export const metadata: Metadata = {
  title: 'Танин мэдэхүй · Ногоолин',
  description: firstGuideTopic.intro,
};

export default function LearnPage() {
  return <GuideReader topic={firstGuideTopic} />;
}
