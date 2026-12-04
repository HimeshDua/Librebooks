'use client';

import {useEffect, useId, useRef, useState} from 'react';
import Link from 'next/link';
import ReadingPlate from './reading-plate';
import styles from './book-stage.module.css';

export default function BookStage() {
  const [isOpen, setIsOpen] = useState(false);
  const hasInteracted = useRef(false);
  const bookId = useId();

  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (reducedMotion.matches) return;

    const timer = window.setTimeout(() => {
      if (!hasInteracted.current && !reducedMotion.matches) setIsOpen(true);
    }, 1150);

    return () => window.clearTimeout(timer);
  }, []);

  function toggleBook() {
    hasInteracted.current = true;
    setIsOpen((open) => !open);
  }

  const action = isOpen ? 'Close book' : 'Open book';

  return (
    <div className={styles.stage} data-open={isOpen}>
      <div className={styles.controls}>
        <button
          className={styles.toggle}
          type="button"
          aria-expanded={isOpen}
          aria-controls={bookId}
          aria-label={`${action}: Moby-Dick`}
          onFocus={() => {
            hasInteracted.current = true;
          }}
          onClick={toggleBook}
        >
          {action}
        </button>
        <Link href="/read/2701">
          Read Moby-Dick <span aria-hidden="true">→</span>
        </Link>
      </div>
      <div id={bookId} className={styles.scene}>
        <div className={styles.shadow} aria-hidden="true" />
        <div className={styles.book}>
          <div className={styles.backBoard} aria-hidden="true" />
          <div className={styles.spine} aria-hidden="true" />
          <div className={styles.hingedCover}>
            <div className={styles.cover} aria-hidden={isOpen}>
              <div className={styles.coverText}>
                <p className={styles.coverTitle}>Moby-Dick</p>
                <p className={styles.coverSubtitle}>or, The Whale</p>
              </div>
              <div className={styles.coverEngraving}>
                <ReadingPlate subject="sea" />
              </div>
              <p className={styles.coverAuthor}>Herman Melville</p>
            </div>
            <div className={styles.insideCover} aria-hidden="true">
              <div className={styles.endpaper} />
            </div>
          </div>
          <div className={styles.leaf}>
            <div className={styles.dedication} aria-hidden="true">
              For Nathaniel Hawthorne
            </div>
            <div className={styles.verso} aria-hidden={!isOpen}>
              <div className={styles.titlePage}>
                <p className={styles.titlePageTitle}>Moby-Dick</p>
                <p className={styles.titlePageSubtitle}>or, The Whale</p>
                <div className={styles.titlePageEngraving}>
                  <ReadingPlate subject="sea" />
                </div>
                <p className={styles.titlePageAuthor}>Herman Melville</p>
              </div>
            </div>
          </div>
          <div className={styles.pageBlock}>
            <div className={styles.foreEdge} aria-hidden="true" />
            <div className={styles.headEdge} aria-hidden="true" />
            <div className={styles.tailEdge} aria-hidden="true" />
            <div className={styles.chapterPage} aria-hidden={!isOpen}>
              <p className={styles.chapterNumber}>Chapter One</p>
              <p className={styles.chapterTitle}>Loomings</p>
              <p className={styles.excerpt}>
                <span className={styles.firstLine}>Call me Ishmael.</span>
                <span className={styles.continuation}>
                  {' '}
                  Some years ago—never mind how long precisely—having little or no money in my
                  purse, and nothing particular to interest me on shore, I thought I would sail
                  about a little and see the watery part of the world.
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
