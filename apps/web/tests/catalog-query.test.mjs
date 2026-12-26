import test from 'node:test';
import assert from 'node:assert/strict';
import {
  catalogHref,
  catalogReturnHref,
  parseCatalogQuery,
} from '../src/lib/storefront/catalog-query.ts';

test('a literal percent and Mongolian search survive a URL round trip with category and page', () => {
  const query = parseCatalogQuery({ category: 'incense', q: '  50% хүж  ', page: '3' });
  const href = catalogHref(query);
  assert.match(href, /50%25/);
  assert.deepEqual(parseCatalogQuery(Object.fromEntries(new URL(href, 'https://test.invalid').searchParams)), {
    category: 'incense', q: '50% хүж', page: 3,
  });
});

test('malformed filters and numeric pages cannot trigger API validation errors', () => {
  for (const page of ['0', '1.5', '1e3', 'Infinity', '9007199254740992']) {
    assert.deepEqual(parseCatalogQuery({ page, category: ['INCENSE', 'other'], q: ['  %  ', 'ignored'] }), {
      page: 1, category: undefined, q: '%',
    });
  }
  assert.equal(parseCatalogQuery({ q: 'a'.repeat(199) + 'Ө😀' }).q.length, 200);
  assert.equal(parseCatalogQuery({ q: 'a'.repeat(199) + '😀' }).q.length, 199);
});

test('explicit return restores the exact filtered page and never links outside the catalog', () => {
  const href = '/products?category=incense&q=50%25&page=3';
  assert.equal(catalogReturnHref(href), href);
  for (const value of ['//example.com/products', 'https://example.com/products', '/products/other', '/products\\evil.test', '/products?next=https://example.com']) {
    assert.equal(catalogReturnHref(value), '/products');
  }
});
