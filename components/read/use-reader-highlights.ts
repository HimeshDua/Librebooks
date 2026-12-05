'use client';

import {useCallback, useEffect, useRef, useState} from 'react';
import type {IEpubViewProps} from 'react-reader';
import {toast} from 'sonner';
import {loadHighlights, sameRanges, updateHighlights, sortHighlights} from '@/lib/reader/highlight-store';
import {beforeSelectionEdit, mergeBookHighlight, type Highlight, type SelectionEdit} from '@/lib/reader/merge-highlights';

type Rendition = Parameters<NonNullable<IEpubViewProps['getRendition']>>[0];

export function useReaderHighlights(id: string, rendition: Rendition | undefined, mobile: boolean) {
  const [highlights, setHighlights] = useState<Highlight[]>([]);
  const [ready, setReady] = useState(false);
  const [savedLocally, setSavedLocally] = useState(true);
  const current = useRef<Highlight[]>([]);
  const channel = useRef<BroadcastChannel | null>(null);
  const localOnly = useRef(false);
  const undoToast = useRef<string | number | null>(null);
  const applied = useRef<{rendition: Rendition; ranges: Set<string>; pending: Set<string>} | undefined>(undefined);

  const show = useCallback((items: Highlight[]) => {
    current.current = sortHighlights(items);
    setHighlights(current.current);
  }, []);

  useEffect(() => {
    let active = true;
    const bus = typeof BroadcastChannel === 'function' ? new BroadcastChannel('readhanded:highlights:' + id) : null;
    channel.current = bus;
    const refresh = async () => {
      try {
        const items = await loadHighlights(id);
        if (active && !localOnly.current) show(items);
      } catch {
        if (active) {
          localOnly.current = true;
          setSavedLocally(false);
        }
      } finally {
        if (active) setReady(true);
      }
    };
    if (bus) bus.onmessage = refresh;
    window.addEventListener('focus', refresh);
    void refresh();
    return () => {
      active = false;
      bus?.close();
      channel.current = null;
      window.removeEventListener('focus', refresh);
      if (undoToast.current !== null) toast.dismiss(undoToast.current);
    };
  }, [id, show]);

  const change = useCallback(async (edit: (items: Highlight[]) => Highlight[]) => {
    if (undoToast.current !== null) {
      toast.dismiss(undoToast.current);
      undoToast.current = null;
    }
    if (!localOnly.current) {
      let editFailed = false;
      try {
        const items = await updateHighlights(id, saved => {
          try {
            return edit(saved);
          } catch (error) {
            editFailed = true;
            throw error;
          }
        });
        show(items);
        channel.current?.postMessage('changed');
        return;
      } catch (error) {
        if (editFailed) throw error;
        localOnly.current = true;
        setSavedLocally(false);
        toast.error('Couldn’t save highlights on this device');
      }
    }
    show(edit(current.current));
  }, [id, show]);

  const remove = async (items: Highlight[]) => {
    const removed = new Set(items.map(item => item.cfiRange));
    let before: Highlight[] = [];
    let after: Highlight[] = [];
    await change(saved => {
      before = saved;
      after = saved.filter(item => !removed.has(item.cfiRange));
      return after;
    });
    if (before.length === after.length) return;
    undoToast.current = toast(items.length === 1 ? 'Highlight removed' : 'Highlights cleared', {
      duration: 6000,
      action: {label: 'Undo', onClick: () => void change(saved => {
        if (sameRanges(saved, after)) return before;
        toast.info('Highlights changed since removal. Undo is unavailable.');
        return saved;
      })},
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
    type Session = {draft?: {edit?: SelectionEdit; range: Range}};
    let session: Session = {};
    let doc: Document | undefined;
    const endSelection = () => {
      if (!doc?.getSelection()?.isCollapsed) return;
      session = {};
    };
    const selected: NonNullable<IEpubViewProps['handleTextSelected']> = (cfi, contents) => {
      if (mobile && doc !== contents.window.document) {
        doc?.removeEventListener('selectionchange', endSelection);
        doc = contents.window.document;
        doc.addEventListener('selectionchange', endSelection);
        session = {};
      }
      // epub.js already waits for selection changes to settle. Capture the
      // range now so tapping away cannot cancel a pending save.
      const active = session;
      const selection = contents.window.getSelection();
      if (!selection?.rangeCount || selection.isCollapsed) return;
      const live = selection.getRangeAt(0).cloneRange();
      if (!mobile) selection.removeAllRanges();
      void change(saved => {
        // Each transaction sees earlier edits from this gesture, even if a
        // new gesture has started while IndexedDB was busy.
        const {draft} = active;
        const resizing = draft && live.compareBoundaryPoints(live.END_TO_START, draft.range) < 0 &&
          live.compareBoundaryPoints(live.START_TO_END, draft.range) > 0;
        const before = beforeSelectionEdit(saved, resizing ? draft?.edit : undefined);
        const edit = mergeBookHighlight(before, cfi, contents);
        if (mobile) active.draft = {edit: edit ?? undefined, range: live};
        return edit?.next ?? before;
      }).catch(() => toast.error('Couldn’t highlight this passage'));
    };
    rendition.on('selected', selected);
    return () => {
      doc?.removeEventListener('selectionchange', endSelection);
      rendition.off('selected', selected);
    };
  }, [rendition, mobile, ready, change]);

  return {highlights, savedLocally, remove};
}
