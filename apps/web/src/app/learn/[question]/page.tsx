import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getGuideTopic, guideTopics } from '@/components/public/guide-content';
import { GuideReader } from '@/components/public/guide-reader';

type Props = { params: Promise<{ question: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return guideTopics.map(({ slug }) => ({ question: slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const topic = getGuideTopic((await params).question);
  if (!topic) notFound();
  return { title: `${topic.title} · Ногоолин`, description: topic.intro };
}

export default async function GuideQuestionPage({ params }: Props) {
  const topic = getGuideTopic((await params).question);
  if (!topic) notFound();
  return <GuideReader topic={topic} />;
}
