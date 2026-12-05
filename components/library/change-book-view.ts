import {flushSync} from 'react-dom';
import {useViewMode, type ViewModes} from '@/store';

const exits = new WeakMap<HTMLElement, {fade: Animation; target: ViewModes}>();

function revealVisibleBooks(list: HTMLElement) {
  const visible = Array.from(list.children).filter(card => {
    const {top, bottom} = card.getBoundingClientRect();
    return bottom > 0 && top < window.innerHeight;
  });

  visible.forEach((card, index) => {
    card.animate(
      [
        {opacity: 0, transform: 'translateY(6px)', filter: 'blur(3px)'},
        {opacity: 1, transform: 'none', filter: 'blur(0)'},
      ],
      {
        duration: 340,
        delay: Math.min(index, 5) * 14,
        easing: 'cubic-bezier(.2,.65,.25,1)',
        fill: 'backwards',
      }
    );
  });
}

export function changeBookView(next: ViewModes) {
  const {mode, setMode} = useViewMode.getState();
  const list = document.getElementById('library-books');
  if (!list) {
    setMode(next);
    return;
  }

  // A second click during the fade can reverse it without flashing the other layout.
  const exit = exits.get(list);
  if (exit) {
    if (next !== exit.target) {
      exit.target = next;
      exit.fade.reverse();
    }
    return;
  }
  if (next === mode) return;

  if (!list.animate || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    list.dataset.switched = 'true';
    setMode(next);
    return;
  }

  // Change the layout only while hidden. Covers never cross and text stays at its final size.
  const fade = list.animate([{opacity: 1}, {opacity: 0}], {
    duration: 130,
    easing: 'ease-in',
    fill: 'forwards',
  });
  const transition = {fade, target: next};
  exits.set(list, transition);
  fade.oncancel = () => {
    if (exits.get(list) === transition) exits.delete(list);
  };
  fade.onfinish = () => {
    exits.delete(list);
    fade.cancel();
    if (transition.target === mode || !list.isConnected) return;

    list.dataset.switched = 'true';
    flushSync(() => setMode(next));
    revealVisibleBooks(list);
  };
}
