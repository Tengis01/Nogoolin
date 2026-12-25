import test from 'node:test';
import assert from 'node:assert/strict';
import { productMetadata, productJsonLd, publishedProduct } from '../src/lib/storefront/catalog-product.ts';

const base = 'https://store.example';
const product = {
  slug: 'green-tara', name: 'Ногоон Дарь эх', price: 12000,
  status: 'published', stock_status: 'pre_order', short_description: null,
};

test('detail metadata identifies the exact product without inventing a photo', () => {
  const metadata = productMetadata(product, base);
  assert.equal(metadata.title, 'Ногоон Дарь эх — Ногоолин');
  assert.equal(metadata.alternates.canonical, `${base}/products/green-tara`);
  assert.equal(metadata.openGraph.images, undefined);
});

test('product image metadata uses absolute web URLs and ignores unusable images', () => {
  const withPhotos = {
    ...product,
    images: [{ image_url: 'data:text/plain,test' }, { image_url: '/store/tara.webp', alt_text: 'Урд тал' }],
  };
  assert.deepEqual(productMetadata(withPhotos, base).openGraph.images, [
    { url: `${base}/store/tara.webp`, alt: 'Урд тал' },
  ]);
  assert.deepEqual(JSON.parse(productJsonLd(withPhotos, base)).image, [`${base}/store/tara.webp`]);
});

test('structured data cannot close its script and describes pre-order as pre-order', () => {
  const name = 'Нэр </script><script>дансны мэдээлэл</script>';
  const text = productJsonLd({ ...product, name }, base);
  assert.ok(!text.includes('<'));
  const data = JSON.parse(text);
  assert.equal(data.name, name);
  assert.equal(data.offers.availability, 'https://schema.org/PreOrder');
  assert.equal(data.image, undefined);
});

test('public detail rejects missing, draft and archived products', () => {
  assert.equal(publishedProduct(null), null);
  assert.equal(publishedProduct({ ...product, status: 'draft' }), null);
  assert.equal(publishedProduct({ ...product, status: 'archived' }), null);
  assert.equal(publishedProduct(product), product);
});
