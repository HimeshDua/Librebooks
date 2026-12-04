import assert from 'node:assert/strict';
import {test} from 'node:test';
import {readBookPages} from './pages.ts';

test('continues after the API caps a page below the requested size', async () => {
  const books = [1, 2, 3, 4, 5];
  const starts: number[] = [];
  const result: number[] = [];

  const pages = readBookPages(async (start, end) => {
    starts.push(start);
    return {rows: books.slice(start, Math.min(end + 1, start + 2)), count: start === 0 ? 5 : null};
  });
  for await (const rows of pages) result.push(...rows);

  assert.deepEqual(result, books);
  assert.deepEqual(starts, [0, 2, 4]);
});

test('reads beyond excluded books without a total count', async () => {
  const books = [1, 2, 3, 4, 5, 6];
  const excluded = new Set([1, 2, 3, 4]);
  const result: number[] = [];

  const pages = readBookPages(async (start, end) => ({rows: books.slice(start, end + 1)}), 2);
  for await (const rows of pages) result.push(...rows.filter(id => !excluded.has(id)));

  assert.deepEqual(result, [5, 6]);
});
