import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import test from 'node:test';
import manifest from '../../app/manifest.ts';

const asset = (path: string) => readFile(new URL('../../' + path, import.meta.url));

test('Next metadata icons match their public copies', async () => {
  assert.deepEqual(await asset('app/icon1.svg'), await asset('public/icon.svg'));
  assert.deepEqual(await asset('app/apple-icon.png'), await asset('public/apple-icon.png'));
});

test('install icons exist and declare their actual dimensions', async () => {
  const icons = manifest().icons ?? [];
  assert.ok(icons.some(icon => icon.purpose === 'maskable'));
  for (const icon of icons) {
    const bytes = await asset('public' + icon.src);
    if (icon.type === 'image/svg+xml') {
      assert.equal(icon.sizes, 'any');
      assert.match(bytes.toString(), /<svg\b/);
    } else {
      assert.equal(bytes.toString('ascii', 1, 4), 'PNG');
      assert.equal(icon.sizes, `${bytes.readUInt32BE(16)}x${bytes.readUInt32BE(20)}`);
    }
  }
});
