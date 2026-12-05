import {get, update} from 'idb-keyval';
import {z} from 'zod';
import type {Highlight} from './merge-highlights';

const highlightSchema = z.object({
  text: z.string().trim().min(1),
  cfiRange: z.string().regex(/^epubcfi\(\/[^\r\n]+!,?[^\r\n]*\)$/),
  sectionIndex: z.number().int().nonnegative(),
  offset: z.number().int().nonnegative(),
});

const key = (id: string) => `readhanded:highlights:${id}`;

function decode(value: unknown): Highlight[] {
  if (!Array.isArray(value)) return [];
  const highlights = new Map<string, Highlight>();
  for (const item of value) {
    const parsed = highlightSchema.safeParse(item);
    if (parsed.success) highlights.set(parsed.data.cfiRange, parsed.data);
  }
  return [...highlights.values()];
}

export async function loadHighlights(id: string) {
  return decode(await get(key(id)));
}

// Read and merge inside one IndexedDB transaction so concurrent tabs never
// compute their writes from the same stale snapshot.
export async function updateHighlights(id: string, edit: (items: Highlight[]) => Highlight[]) {
  let result: Highlight[] = [];
  await update(key(id), value => {
    result = edit(decode(value));
    return result;
  });
  return result;
}

export function sameRanges(a: Highlight[], b: Highlight[]) {
  const ranges = new Set(a.map(item => item.cfiRange));
  return a.length === b.length && b.every(item => ranges.has(item.cfiRange));
}

export function sortHighlights(items: Highlight[]) {
  return [...items].sort((a, b) => a.sectionIndex - b.sectionIndex || a.offset - b.offset);
}
