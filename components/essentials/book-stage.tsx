'use client';

import {useEffect, useId, useRef, useState} from 'react';
import ReadingPlate from './reading-plate';
import styles from './book-stage.module.css';

export default function BookStage() {
  const [isOpen, setIsOpen] = useState(false);
  const hasInteracted = useRef(false);
  const stage = useRef<HTMLDivElement>(null);
  const bookId = useId();

  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (reducedMotion.matches) return;

    const element = stage.current;
    if (!element) return;

    let timer: number | undefined;
    const observer = new IntersectionObserver(([entry]) => {
      window.clearTimeout(timer);
      if (entry.intersectionRatio < 0.6) return;
      timer = window.setTimeout(() => {
        observer.disconnect();
        if (!hasInteracted.current && !reducedMotion.matches) setIsOpen(true);
      }, 1150);
    }, {threshold: 0.6});
    observer.observe(element);

    return () => {
      observer.disconnect();
      window.clearTimeout(timer);
    };
  }, []);

  function toggleBook() {
    hasInteracted.current = true;
    setIsOpen((open) => !open);
  }

  const action = isOpen ? 'Close book' : 'Open book';

  return (
    <div ref={stage} className={styles.stage} data-open={isOpen}>
      <button
        className={styles.toggle}
        type="button"
        aria-expanded={isOpen}
        aria-controls={bookId}
        aria-label={`${action}: Treasure Island`}
        onFocus={() => {
          hasInteracted.current = true;
        }}
        onClick={toggleBook}
      />
      <div id={bookId} className={styles.scene}>
        <div className={styles.shadow} aria-hidden="true" />
        <div className={styles.book}>
          <div className={styles.backBoard} aria-hidden="true" />
          <div className={styles.spine} aria-hidden="true" />
          <div className={styles.hingedCover}>
            <div className={styles.cover} aria-hidden={isOpen}>
              <div className={styles.coverText}>
                <p className={styles.coverTitle}>Treasure Island</p>
                <p className={styles.coverSubtitle}>1883</p>
              </div>
              <div className={styles.coverEngraving}>
                <ReadingPlate subject="sea" />
              </div>
              <p className={styles.coverAuthor}>Robert Louis Stevenson</p>
            </div>
            <div className={styles.insideCover} aria-hidden="true">
              <div className={styles.endpaper} />
            </div>
          </div>
          <div className={styles.leaf}>
            <div className={styles.dedication} aria-hidden="true">
              To Lloyd Osbourne
            </div>
            <div className={styles.verso} aria-hidden={!isOpen}>
              <div className={styles.titlePage}>
                <p className={styles.titlePageTitle}>Treasure Island</p>
                <p className={styles.titlePageSubtitle}>1883</p>
                <div className={styles.titlePageEngraving}>
                  <ReadingPlate subject="sea" />
                </div>
                <p className={styles.titlePageAuthor}>Robert Louis Stevenson</p>
              </div>
            </div>
          </div>
          <div className={styles.pageBlock}>
            <div className={styles.foreEdge} aria-hidden="true" />
            <div className={styles.headEdge} aria-hidden="true" />
            <div className={styles.tailEdge} aria-hidden="true" />
            <div className={styles.chapterPage} aria-hidden={!isOpen}>
              <p className={styles.chapterNumber}>Part One</p>
              <p className={styles.chapterTitle}>The Old Buccaneer</p>
              <p className={styles.excerpt}>
                <span className={styles.shortExcerpt}>There is still treasure not yet lifted…</span>
                <span className={styles.continuation}>
                  <span className={styles.firstLine}>Squire Trelawney,</span> Dr. Livesey, and the rest of these gentlemen having asked me to write down
                  the whole particulars about Treasure Island, from the beginning to the end…
                </span>
              </p>
              <span className={styles.folio} aria-hidden="true">
                1
              </span>
            </div>
          </div>
          <div className={styles.ribbon} aria-hidden="true" />
        </div>
      </div>
    </div>
  );
}
