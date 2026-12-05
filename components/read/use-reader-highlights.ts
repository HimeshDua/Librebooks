'use client';

import {useCallback, useEffect, useRef, useState} from 'react';
import type {IEpubViewProps} from 'react-reader';
import {toast} from 'sonner';
import {loadHighlights, saveHighlightChanges, sortHighlights} from '@/lib/reader/highlight-store';
import {mergeBookHighlight, type Highlight} from '@/lib/reader/merge-highlights';

type Rendition = Parameters<NonNullable<IEpubViewProps['getRendition']>>[0];

export function useReaderHighlights(id: string, rendition: Rendition | undefined, mobile: boolean) {
  const [highlights, setHighlights] = useState<Highlight[]>([]);
  const [ready, setReady] = useState(false);
  const [savedLocally, setSavedLocally] = useState(true);
  const current = useRef<Highlight[]>([]);
  const undoToast = useRef<string | number | null>(null);
  const applied = useRef<{rendition: Rendition; ranges: Set<string>; pending: Set<string>} | undefined>(undefined);

  const show = useCallback((items: Highlight[]) => {
    current.current = sortHighlights(items);
    setHighlights(current.current);
  }, []);

  useEffect(() => {
    let active = true;
    void loadHighlights(id).then(items => {
      if (active) show(items);
    }).catch(() => {
      if (active) setSavedLocally(false);
    }).finally(() => {
      if (active) setReady(true);
    });
    return () => {
      active = false;
      if (undoToast.current !== null) toast.dismiss(undoToast.current);
    };
  }, [id, show]);

  const change = useCallback((removed: Highlight[], added: Highlight[]) => {
    if (undoToast.current !== null) {
      toast.dismiss(undoToast.current);
      undoToast.current = null;
    }
    const removedRanges = new Set(removed.map(item => item.cfiRange));
    show([...current.current.filter(item => !removedRanges.has(item.cfiRange)), ...added]);
    void saveHighlightChanges(id, removed, added).catch(() => {
      setSavedLocally(false);
      toast.error('Couldn’t save highlights on this device');
    });
  }, [id, show]);

  const remove = (items: Highlight[]) => {
    if (!items.length) return;
    change(items, []);
    undoToast.current = toast(items.length === 1 ? 'Highlight removed' : 'Highlights cleared', {
      duration: 6000,
      action: {label: 'Undo', onClick: () => change([], items)},
    });
  };

  useEffect(() => () => {
    applied.current = undefined;
  }, [rendition]);

  useEffect(() => {
    if (!rendition) return;
    if (applied.current?.rendition !== rendition) applied.current = {rendition, ranges: new Set(), pending: new Set()};
    const state = applied.current;
    const {ranges, pending} = state;
    const next = new Set(highlights.map(item => item.cfiRange));

    for (const cfi of ranges) {
      if (!next.has(cfi)) {
        rendition.annotations.remove(cfi, 'highlight');
        ranges.delete(cfi);
      }
    }
    for (const cfi of next) {
      if (ranges.has(cfi) || pending.has(cfi)) continue;
      pending.add(cfi);
      void rendition.book.getRange(cfi).then(range => {
        if (!range || range.collapsed || applied.current !== state ||
          !current.current.some(item => item.cfiRange === cfi)) return;
        rendition.annotations.add('highlight', cfi, {}, undefined, 'reader-highlight', {});
        ranges.add(cfi);
      }).catch(() => {
        // A fresh EPUB edition can invalidate a saved location.
      }).finally(() => pending.delete(cfi));
    }
  }, [rendition, highlights]);

  useEffect(() => {
    if (!rendition || !ready) return;
    let timer: ReturnType<typeof setTimeout> | undefined;
    const selected: NonNullable<IEpubViewProps['handleTextSelected']> = (cfi, contents) => {
      const apply = () => {
        try {
          const selection = contents.window.getSelection();
          if (!selection?.rangeCount || selection.isCollapsed) return;
          const range = mobile ? contents.cfiFromRange(selection.getRangeAt(0)) : cfi;
          const merged = mergeBookHighlight(current.current, range, contents);
          if (!mobile) contents.window.getSelection()?.removeAllRanges();
          if (merged) change([...merged.replaced], [merged.highlight]);
        } catch {
          toast.error('Couldn’t highlight this passage');
        }
      };
      if (mobile) {
        clearTimeout(timer);
        timer = setTimeout(apply, 450);
      } else {
        apply();
      }
    };
    rendition.on('selected', selected);
    return () => {
      clearTimeout(timer);
      rendition.off('selected', selected);
    };
  }, [rendition, mobile, ready, change]);

  return {highlights, savedLocally, remove};
}
