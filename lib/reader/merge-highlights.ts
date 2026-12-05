type Span<Point> = {start: Point; end: Point};

// Saved spans are disjoint. Only spans intersecting the new selection can join it.
export function mergeHighlights<Point, Item>(
  selection: Span<Point>,
  items: readonly Item[],
  spanOf: (item: Item) => Span<Point>,
  compare: (a: Point, b: Point) => number
) {
  let {start, end} = selection;
  const replaced = new Set<Item>();
  for (const item of items) {
    const span = spanOf(item);
    // Touching endpoints share no text.
    if (compare(span.end, selection.start) <= 0 || compare(span.start, selection.end) >= 0) continue;
    replaced.add(item);
    if (compare(span.start, start) < 0) start = span.start;
    if (compare(span.end, end) > 0) end = span.end;
  }
  return {start, end, replaced};
}

export type Highlight = {text: string; cfiRange: string; sectionIndex: number; offset: number};

type Section = {
  sectionIndex: number;
  range: (cfi: string) => Range;
  cfiFromRange: (range: Range) => string;
};

function boundaries(range: Range) {
  const start = range.cloneRange();
  const end = range.cloneRange();
  start.collapse(true);
  end.collapse(false);
  return {start, end};
}

function selectedText(range: Range) {
  // Range.toString() joins adjacent paragraphs without any separator.
  const fragment = range.cloneContents();
  for (const block of fragment.querySelectorAll('p, div, li, br, h1, h2, h3, h4, h5, h6')) {
    block.after('\n');
  }
  return (fragment.textContent ?? '').replace(/[ \t]*\n\s*/g, '\n').trim();
}

export function mergeBookHighlight(saved: Highlight[], cfi: string, section: Section) {
  const range = section.range(cfi);
  if (!range || range.collapsed || !range.toString().trim()) return null;

  // Resolve positions in the current EPUB document. CFI strings do not sort in reading order.
  const resolved = saved.flatMap(item => {
    if (item.sectionIndex !== section.sectionIndex) return [];
    try {
      const existing = section.range(item.cfiRange);
      return existing && !existing.collapsed ? [{item, span: boundaries(existing)}] : [];
    } catch {
      return [];
    }
  });
  const {start, end, replaced: overlaps} = mergeHighlights(
    boundaries(range),
    resolved,
    entry => entry.span,
    (a, b) => a.compareBoundaryPoints(a.START_TO_START, b)
  );
  const replaced = new Set([...overlaps].map(({item}) => item));
  range.setStart(start.startContainer, start.startOffset);
  range.setEnd(end.startContainer, end.startOffset);

  const cfiRange = section.cfiFromRange(range);
  if (replaced.size === 1 && [...replaced][0].cfiRange === cfiRange) return null;

  const before = range.cloneRange();
  before.setStart(range.startContainer.ownerDocument!.documentElement, 0);
  before.setEnd(range.startContainer, range.startOffset);
  const highlight = {
    cfiRange,
    text: selectedText(range),
    sectionIndex: section.sectionIndex,
    offset: before.toString().length,
  };
  const next = saved.filter(item => !replaced.has(item));
  const first = saved.findIndex(item => replaced.has(item));
  next.splice(first < 0 ? next.length : first, 0, highlight);
  return {highlight, replaced, next};
}

export type SelectionEdit = {highlight: Highlight; replaced: Set<Highlight>};

export function beforeSelectionEdit(saved: Highlight[], edit?: SelectionEdit) {
  if (!edit || !saved.some(item => item.cfiRange === edit.highlight.cfiRange)) return saved;
  // Every replaced passage lies inside this provisional highlight. If another
  // tab extended or removed it, its range is gone and we keep the newer state.
  return [...saved.filter(item => item.cfiRange !== edit.highlight.cfiRange), ...edit.replaced];
}
