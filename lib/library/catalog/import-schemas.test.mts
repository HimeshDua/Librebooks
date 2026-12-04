import {test} from 'node:test';
import assert from 'node:assert/strict';
import {importRequestSchema, gutenbergPageSchema} from './import-schemas.ts';

test('requires one explicit positive integer import page', () => {
  assert.deepEqual(importRequestSchema.parse({page: 2}), {page: 2});
  for (const input of [{}, {page: '1'}, {page: 1.5}, {page: 0}]) {
    assert.equal(importRequestSchema.safeParse(input).success, false);
  }
});

test('does not treat a malformed upstream payload as the last page', () => {
  assert.equal(gutenbergPageSchema.safeParse({}).success, false);
  assert.equal(gutenbergPageSchema.safeParse({results: [], next: null}).success, true);
  assert.equal(gutenbergPageSchema.safeParse({results: [{id: 1}], next: null}).success, false);
});
