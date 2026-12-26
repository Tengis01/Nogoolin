import test from 'node:test';
import assert from 'node:assert/strict';

const base = process.env.STOREFRONT_TEST_URL ?? 'http://127.0.0.1:3000';

test('home immediately links to the catalog without an intro', async () => {
  const response = await fetch(base, { signal: AbortSignal.timeout(10_000) });
  assert.equal(response.status, 200);
  const html = await response.text();
  assert.ok(html.includes('Ариун эд зүйлсийг утга учиртай нь сонгоё'));
  assert.ok(html.includes('href="/products"'));
  assert.doesNotMatch(html, /<canvas|\.glb|data:font\/ttf|data:image\/webp;base64/);
  assert.ok(!html.includes('Каталогийн мэдээллийг бүрэн ачаалж чадсангүй.'), 'the catalog API should be reachable');
});