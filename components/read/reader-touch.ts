// Listen inside the EPUB iframe so native text selection remains available.
export function enableReaderTouch(document: Document, turn: (direction: 'left' | 'right') => void) {
  // Keep vertical panning and zoom while letting the reader handle horizontal movement.
  document.documentElement.style.touchAction = 'pan-y pinch-zoom';
  let start: {x: number; y: number; time: number; moved: boolean} | undefined;
  const hasSelection = () => document.getSelection()?.isCollapsed === false;

  document.addEventListener('touchstart', event => {
    const target = event.target as Element | null;
    const point = event.touches[0];
    start = event.touches.length === 1 && !hasSelection() &&
      !target?.closest?.('a, button, input, textarea, select')
      ? {x: point.clientX, y: point.clientY, time: event.timeStamp, moved: false}
      : undefined;
  }, {passive: true});

  document.addEventListener('touchmove', event => {
    const point = event.touches[0];
    if (start && point && Math.hypot(point.clientX - start.x, point.clientY - start.y) > 12) {
      start.moved = true;
    }
  }, {passive: true});

  document.addEventListener('touchcancel', () => { start = undefined; }, {passive: true});
  document.addEventListener('touchend', event => {
    const gesture = start;
    start = undefined;
    if (!gesture || hasSelection() || event.touches.length) return;
    const point = event.changedTouches[0];
    if (!point) return;
    const dx = point.clientX - gesture.x;
    const dy = point.clientY - gesture.y;
    const elapsed = event.timeStamp - gesture.time;
    if (!gesture.moved && elapsed >= 500 && selectWord(document, gesture.x, gesture.y)) {
      event.preventDefault();
      return;
    }
    if (elapsed <= 400 && Math.abs(dx) >= 55 && Math.abs(dx) > 1.6 * Math.abs(dy)) {
      turn(dx < 0 ? 'left' : 'right');
    }
  }, {passive: false});
}

function selectWord(document: Document, x: number, y: number) {
  const caret = document.caretPositionFromPoint?.(x, y);
  const fallback = caret ? null : document.caretRangeFromPoint?.(x, y);
  const node = caret?.offsetNode ?? fallback?.startContainer;
  const offset = caret?.offset ?? fallback?.startOffset;
  const selection = document.getSelection();
  if (node?.nodeType !== 3 || offset === undefined || !selection) return false;

  const text = node.textContent ?? '';
  const words = new Intl.Segmenter(undefined, {granularity: 'word'}).segment(text);
  const word = words.containing(offset);
  if (!word?.isWordLike) return false;
  const range = document.createRange();
  range.setStart(node, word.index);
  range.setEnd(node, word.index + word.segment.length);
  selection.removeAllRanges();
  selection.addRange(range);
  return true;
}
