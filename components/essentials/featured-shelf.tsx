'use client';
import { useLayoutEffect, useRef, useState, type CSSProperties, type PointerEvent } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { BookCover } from '@/components/book/book-cover';
import { openings } from './hero.data';
import ReaderSample from './reader-sample';
import ReadingPlate from './reading-plate';
import s from './landing.module.css';

gsap.registerPlugin(ScrollTrigger);

const count = openings.length;
const scrollSteps = 2;
const wrap = (n: number) => ((n % count) + count) % count;
const offsetFrom = (i: number, center: number) =>
  i - center - count * Math.round((i - center) / count);

function pose(slot: number) {
  const depth = Math.abs(slot);
  // Separate the two middle covers before they exchange stacking order.
  const clearance = depth < 1 ? Math.sin(Math.PI * depth) ** 2 : 0;
  const x = Math.sign(slot) * (Math.min(depth, 1.25) * 47 + clearance * 28);
  return {
    '--slot': Math.sign(slot) * Math.min(depth, 2),
    '--x': x + '%',
    '--depth': Math.min(depth, 2),
    zIndex: Math.round(100 - depth * 20),
    opacity: Math.min(1, Math.max(0, 2 - depth)),
  } as CSSProperties;
}

function paint(fan: HTMLDivElement, position: number) {
  const covers = fan.querySelectorAll('button');
  covers.forEach((cover, i) => {
    const style = pose(offsetFrom(i, position));
    for (const [key, value] of Object.entries(style)) {
      cover.style.setProperty(key === 'zIndex' ? 'z-index' : key, String(value));
    }
  });
}

type Gesture = {
  id: number;
  x: number;
  y: number;
  start: number;
  stride: number;
  active: boolean;
  last: number;
};

export default function FeaturedShelf() {
  const [selection, select] = useState({ index: 0 });
  const { index } = selection;
  const gesture = useRef<Gesture | null>(null);
  const dragged = useRef(false);
  const frame = useRef(0);
  const fan = useRef<HTMLDivElement>(null);
  const motion = useRef({ position: 0, velocity: 0 });

  const landscape = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const scroll = useRef<ScrollTrigger | null>(null);

  const origin = useRef(0);

  const scrollStep = useRef(0);
  useLayoutEffect(() => {
    const art = landscape.current!;
    const visibility = new IntersectionObserver(([entry]) => {
      art.toggleAttribute('data-playing', entry.isIntersecting);
    });
    visibility.observe(art);
    const rail = track.current!;
    const panel = rail.firstElementChild as HTMLElement;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');

    function clear() {
      scroll.current?.kill();
      scroll.current = null;
      rail.style.removeProperty('--travel');
      panel.style.removeProperty('top');
    }
    const compact = window.matchMedia('(max-width: 800px)');

    function measure() {
      const available =
        window.innerHeight - (document.getElementById('header')?.offsetHeight ?? 64);
      if (compact.matches || reduced.matches || panel.offsetHeight > available - 16) {
        clear();
        return;
      }
      const top = window.innerHeight - (available + panel.offsetHeight) / 2;
      const travel = Math.round(window.innerHeight * 0.35 * scrollSteps);
      rail.style.setProperty('--travel', travel + 'px');
      panel.style.top = top + 'px';
      scroll.current?.kill();
      scroll.current = ScrollTrigger.create({
        trigger: rail,
        start: 'top ' + top + 'px',
        end: '+=' + travel,
        onUpdate(self) {
          if (gesture.current?.active) return;
          const position = self.progress * scrollSteps;
          if (Math.abs(position - scrollStep.current) < 0.54) return;
          scrollStep.current = Math.round(position);
          select({ index: wrap(origin.current + scrollStep.current) });
        },
      });
    }
    const observer = new ResizeObserver(measure);
    observer.observe(panel);
    window.addEventListener('resize', measure);
    reduced.addEventListener('change', measure);
    return () => {
      visibility.disconnect();
      observer.disconnect();
      window.removeEventListener('resize', measure);
      reduced.removeEventListener('change', measure);
      clear();
    };
  }, []);

  function choose(next: number) {
    const target = wrap(next);
    // Manual browsing changes the book at this scroll position without moving the page.
    origin.current = target - scrollStep.current;
    select({ index: target });
  }

  useLayoutEffect(() => {
    const state = motion.current;
    const target = state.position + offsetFrom(selection.index, state.position);
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');

    const distanceToTravel = Math.abs(target - state.position);
    const rate = distanceToTravel > 1.5 ? 10.5 : 12;
    // Start at the current pose. Idle time must never advance the first frame.
    let lastFrame = performance.now();
    function draw(now: number) {
      const dt = Math.max(0, Math.min((now - lastFrame) / 1000, 0.032));
      lastFrame = now;
      // A critically damped spring keeps its velocity when the direction changes.
      const distance = state.position - target;
      const slope = state.velocity + rate * distance;
      const decay = Math.exp(-rate * dt);
      state.position = target + (distance + slope * dt) * decay;
      state.velocity = (state.velocity - rate * slope * dt) * decay;
      const done =
        reduced.matches ||
        (Math.abs(state.position - target) < 0.001 && Math.abs(state.velocity) < 0.02);
      if (done) {
        state.position = selection.index;
        state.velocity = 0;
      }
      paint(fan.current!, state.position);
      if (!done) frame.current = requestAnimationFrame(draw);
    }
    draw(lastFrame);
    return () => cancelAnimationFrame(frame.current);
  }, [selection]);

  function begin(e: PointerEvent<HTMLDivElement>) {
    if (!e.isPrimary || e.button !== 0 || gesture.current) return;
    dragged.current = false;
    const target = (e.target as Element).closest('button') ?? e.currentTarget;
    target.setPointerCapture(e.pointerId);
    gesture.current = {
      id: e.pointerId,
      x: e.clientX,
      y: e.clientY,
      start: 0,
      stride: e.currentTarget.clientWidth * 0.38,
      active: false,
      last: e.timeStamp,
    };
  }

  function move(e: PointerEvent<HTMLDivElement>) {
    const g = gesture.current;
    if (!g || g.id !== e.pointerId) return;
    const dx = g.x - e.clientX;
    const state = motion.current;
    if (!g.active) {
      if (Math.abs(dx) < 7 || Math.abs(dx) < Math.abs(e.clientY - g.y)) return;
      cancelAnimationFrame(frame.current);
      g.start = state.position;
      g.active = true;
      dragged.current = true;
    }
    const position = g.start + dx / g.stride;
    const dt = Math.max(8, e.timeStamp - g.last);
    state.velocity = Math.max(-5, Math.min(5, ((position - state.position) * 1000) / dt));
    state.position = position;
    g.last = e.timeStamp;
    paint(e.currentTarget, position);
  }

  function finish(e: PointerEvent<HTMLDivElement>) {
    const g = gesture.current;
    if (!g || g.id !== e.pointerId) return;
    gesture.current = null;
    if (!g.active) return;
    const state = motion.current;
    const cancelled = e.type !== 'pointerup';
    if (cancelled || e.timeStamp - g.last > 90) state.velocity = 0;
    const destination = cancelled ? index : Math.round(state.position + state.velocity * 0.09);
    // A fresh selection also settles short drags back onto the same book.
    choose(destination);
  }

  return (
    <div className={s.track} ref={track}>
      <section className={s.discovery} aria-labelledby="collection-title">
        <div ref={landscape} className={s.landscape} aria-hidden="true">
          {openings.map(({ scene }) => (
            <div key={scene} data-visible={scene === openings[index].scene}>
              <ReadingPlate subject={scene} />
            </div>
          ))}
        </div>
        <div className={s.deck}>
          <div
            ref={fan}
            onPointerDown={begin}
            onPointerMove={move}
            onPointerUp={finish}
            onPointerCancel={finish}
            onLostPointerCapture={finish}
            onDragStart={(e) => e.preventDefault()}
            className={s.fan}
            role="group"
            aria-label="Choose a book to preview"
            aria-describedby="shelf-instructions"
          >
            <span id="shelf-instructions" className="sr-only">
              Use the left and right arrow keys to browse books.
            </span>
            {openings.map((item, i) => {
              const hidden = Math.abs(offsetFrom(i, index)) > 1;
              return (
                <button
                  type="button"
                  key={item.slug}
                  style={pose(offsetFrom(i, 0))}
                  inert={hidden}
                  aria-hidden={hidden}
                  aria-label={item.title}
                  aria-pressed={i === index}
                  tabIndex={i === index ? 0 : -1}
                  onKeyDown={(event) => {
                    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
                    event.preventDefault();
                    const next = wrap(index + (event.key === 'ArrowRight' ? 1 : -1));
                    choose(next);
                    fan.current?.querySelectorAll('button')[next]?.focus({ preventScroll: true });
                  }}
                  onClick={(e) => {
                    if (!dragged.current || e.detail === 0) choose(i);
                  }}
                >
                  <BookCover
                    src={item.cover}
                    width={220}
                    height={330}
                    sizes="(max-width: 700px) 50vw, 320px"
                    loading="eager"
                  />
                </button>
              );
            })}
          </div>
          <p className={s.swipeHint}>Swipe or tap a cover to preview a book</p>
          <div
            className={s.positions}
            role="group"
            aria-label="Jump to a book"
            style={{ '--position': index, '--count': count } as CSSProperties}
          >
            {openings.map((item, i) => (
              <button
                key={item.slug}
                type="button"
                aria-label={'Preview ' + item.title}
                title={item.title}
                aria-current={i === index ? 'true' : undefined}
                onClick={() => choose(i)}
              />
            ))}
          </div>
        </div>
        <div className={s.preview}>
          <ReaderSample index={index} />
        </div>
      </section>
    </div>
  );
}
