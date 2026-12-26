import assert from 'node:assert/strict';
import test from 'node:test';

const guide = () => import('../src/components/public/guide-content.ts');

test('the first question is the default and all five question URLs resolve independently', async () => {
  const { guideTopics, getGuideTopic, guideHref } = await guide();
  assert.equal(getGuideTopic().slug, 'visit');
  assert.equal(getGuideTopic('unknown'), undefined);
  const slugs = ['visit', 'reading', 'giving', 'incense', 'vessel'];
  assert.deepEqual(guideTopics.map(({ slug }) => slug), slugs);
  for (const slug of slugs) {
    assert.equal(getGuideTopic(slug)?.slug, slug);
    assert.equal(guideHref(slug), `/learn/${slug}`);
  }
});

test('next-question navigation reaches every answer and loops to the first', async () => {
  const { getGuideTopic, getNextGuideTopic } = await guide();
  let topic = getGuideTopic();
  const next = Array.from({ length: 5 }, () => {
    topic = getNextGuideTopic(topic);
    return topic.slug;
  });
  assert.deepEqual(next, ['reading', 'giving', 'incense', 'vessel', 'visit']);
});

test('question drawer recognizes deliberate horizontal swipes only', async () => {
  const { guideSwipe } = await import('../src/components/public/guide-swipe.ts');
  assert.equal(guideSwipe(70, 12), 'right');
  assert.equal(guideSwipe(-70, 12), 'left');
  assert.equal(guideSwipe(55, 12), null);
  assert.equal(guideSwipe(85, 70), null);
  assert.equal(guideSwipe(-80, -95), null);
});
