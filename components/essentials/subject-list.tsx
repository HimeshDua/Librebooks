'use client';

import BlurTextAnimation from '@/components/ui/blur-text-animation';
import {gsap} from 'gsap';
import {ScrollTrigger} from 'gsap/ScrollTrigger';
import {useMotionValue} from 'motion/react';
import {useLayoutEffect, useRef, type ReactNode} from 'react';

gsap.registerPlugin(ScrollTrigger);

export function SubjectWord({children}: {children: string}) {
  const anchor = useRef<HTMLSpanElement>(null);
  // Keep server-rendered and reduced-motion labels readable.
  const progress = useMotionValue(1);

  useLayoutEffect(() => {
    const word = anchor.current;
    const list = word?.closest('ul');
    if (!word || !list) return;

    const media = gsap.matchMedia();
    media.add('(prefers-reduced-motion: no-preference)', () => {
      const rowOffset = () => Math.min(Number(word.dataset.column ?? 0), 5) * 1.5;
      const sync = (trigger: ScrollTrigger) => progress.set(trigger.progress);
      ScrollTrigger.create({
        trigger: word,
        start: () => `clamp(top ${98 - rowOffset()}%)`,
        end: () => `clamp(top ${80 - rowOffset()}%)`,
        onUpdate: sync,
        onRefresh: sync,
      });
      return () => progress.set(1);
    });
    return () => media.revert();
  }, [progress]);

  return (
    <span ref={anchor} data-word-anchor="">
      <BlurTextAnimation text={children} progress={progress} />
    </span>
  );
}

export function SubjectList({children}: {children: ReactNode}) {
  const list = useRef<HTMLUListElement>(null);

  useLayoutEffect(() => {
    const element = list.current;
    if (!element) return;

    // Measure each word once per layout change, independent of its animated child.
    const measureRows = () => {
      let rowTop = -Infinity;
      let column = 0;
      for (const word of element.querySelectorAll<HTMLElement>('[data-word-anchor]')) {
        const top = word.getBoundingClientRect().top;
        if (Math.abs(top - rowTop) >= 2) {
          rowTop = top;
          column = 0;
        }
        word.dataset.column = String(column++);
      }
    };
    ScrollTrigger.addEventListener('refreshInit', measureRows);

    // The shelf above adds scroll space after measuring its sticky panel.
    let frame = 0;
    const observer = new ResizeObserver(() => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => ScrollTrigger.refresh());
    });
    observer.observe(element.closest('main') ?? document.body);
    observer.observe(element);
    return () => {
      cancelAnimationFrame(frame);
      ScrollTrigger.removeEventListener('refreshInit', measureRows);
      observer.disconnect();
    };
  }, []);

  return <ul ref={list}>{children}</ul>;
}
