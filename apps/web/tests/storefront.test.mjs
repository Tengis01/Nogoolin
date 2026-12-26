import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

test('storefront assets are separate and small', async () => {
  for (const name of ['sans.woff2', 'serif.woff2', 'tara.webp', 'mark.svg']) {
    const asset = await readFile(new URL(`../public/store/${name}`, import.meta.url));
    assert.ok(asset.length < 300_000 && asset.length > 0, name);
  }
});
