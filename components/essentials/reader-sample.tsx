import buttonStyles from '@/components/ui/button.module.css';
import Link from 'next/link';
import { useId, useLayoutEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { openings } from './hero.data';
import { HugeiconsIcon } from '@hugeicons/react';
import { BookOpen } from '@hugeicons/core-free-icons';
import s from './landing.module.css';

export default function ReaderSample({ index }: { index: number }) {
  const book = openings[index];
  const id = useId();
  const root = useRef<HTMLDivElement>(null);
  const previous = useRef(index);

  useLayoutEffect(() => {
    const from = previous.current;
    previous.current = index;
    if (from === index) return;
    const direction =
      (index - from + openings.length) % openings.length <= openings.length / 2 ? 1 : -1;
    const layers = root.current!.querySelectorAll<HTMLElement>('[data-passage]');
    const filters = root.current!.querySelectorAll('feGaussianBlur');
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const timeline = gsap.timeline();
    layers.forEach((layer, i) => {
      const blur = filters[i];
      const entering = i === index;
      const visible = Number(layer.style.opacity || (i === from ? 1 : 0));
      if (reduced || (!entering && !visible)) {
        gsap.set(layer, { clearProps: 'opacity,transform,filter' });
        return;
      }
      layer.style.filter = 'url(#' + id + '-' + i + ')';
      layer.style.opacity = String(visible);
      if (entering && !visible) {
        gsap.set(layer, { x: direction * 12 });
        blur.setAttribute('stdDeviation', '3.2 0.25');
      }
      const start = entering ? 0.085 : 0;
      const duration = entering ? 0.255 : 0.135;
      const ease = entering ? 'power2.out' : 'power1.in';
      timeline
        .to(
          layer,
          { x: entering ? 0 : -direction * 10, opacity: entering ? 1 : 0, duration, ease },
          start,
        )
        .to(blur, { attr: { stdDeviation: entering ? '0 0' : '3.2 0.25' }, duration, ease }, start)
        .set(layer, { clearProps: 'opacity,transform,filter' }, start + duration);
    });
    return () => {
      timeline.kill();
    };
  }, [index, id]);

  return (
    <div className={s.extract} ref={root}>
      <svg width="0" height="0" className="absolute" aria-hidden="true">
        <defs>
          {openings.map((item, i) => (
            <filter key={item.slug} id={id + '-' + i} x="-10%" width="120%">
              <feGaussianBlur stdDeviation="0 0" />
            </filter>
          ))}
        </defs>
      </svg>
      <div className={s.quotes}>
        {openings.map((item, i) => (
          <div
            key={item.slug}
            data-passage=""
            inert={i !== index}
            aria-hidden={i !== index}
            className={s.passage}
          >
            <div className={s.previewHeader}>
              <span className={s.edition}>
                {item.genre} · {item.year}
              </span>
              <h2 id={i === index ? 'collection-title' : undefined}>{item.title}</h2>
              <p>{item.author}</p>
            </div>
            <blockquote className={item.opening.length > 100 ? s.long : undefined}>
              “{item.opening}”
            </blockquote>
          </div>
        ))}
      </div>
      <span className="sr-only" role="status">
        {book.title}, {book.author}. {book.opening}
      </span>
      <div className={s.readActions}>
        <Link
          className={`${s.read} ${buttonStyles.primary}`}
          href={'/read/' + book.readerId}
          aria-label={'Read book, ' + book.title}
        >
          <HugeiconsIcon icon={BookOpen} size={19} strokeWidth={1.8} aria-hidden="true" />
          Read book
        </Link>
        <Link
          className={`${s.details} ${buttonStyles.outline}`}
          href={'/book/' + book.slug}
          aria-label={'Book details, ' + book.title}
        >
          Book details
        </Link>
      </div>
    </div>
  );
}
