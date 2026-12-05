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

export async function saveHighlightChanges(id: string, removed: Highlight[], added: Highlight[]) {
  return update(key(id), value => {
    const items = new Map(decode(value).map(item => [item.cfiRange, item]));
    for (const item of removed) items.delete(item.cfiRange);
    for (const item of added) items.set(item.cfiRange, item);
    return [...items.values()];
  });
}

export function sortHighlights(items: Highlight[]) {
  return [...items].sort((a, b) => a.sectionIndex - b.sectionIndex || a.offset - b.offset);
}
