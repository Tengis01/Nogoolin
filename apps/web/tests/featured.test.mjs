import test from 'node:test';
import assert from 'node:assert/strict';
import * as api from '../src/lib/api/public.ts';

for (const count of [0, 3, 10]) {
  test(`home requests published featured items independently: ${count}`, async (t) => {
    const data = Array.from({ length: count }, (_, id) => ({ id, is_featured: true, status: 'published' }));
    const fetch = t.mock.method(globalThis, 'fetch', async () => Response.json({ data: [
      { is_featured: false, status: 'published' }, { is_featured: true, status: 'draft' }, ...data,
    ] }));
    assert.equal(typeof api.fetchFeaturedProducts, 'function');
    assert.deepEqual(await api.fetchFeaturedProducts(), data.slice(0, 4));
    const url = new URL(fetch.mock.calls[0].arguments[0]);
    assert.equal(url.searchParams.get('is_featured'), 'true');
    assert.equal(url.searchParams.get('limit'), '4');
  });
}
