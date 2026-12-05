import buttonStyles from '@/components/ui/button.module.css';
import {Fragment} from 'react';
import reveal from './subject-list.module.css';
import {SubjectList, SubjectWord} from './subject-list';
import ReadingPlate from './reading-plate';
import ShipBackdrop from './ship-backdrop';
import BookStage from './book-stage';
import FeaturedShelf from './featured-shelf';
import Link from 'next/link';
import {QuickBookSearch} from './quick-book-search';
import { subjects } from './hero.data';
import s from './landing.module.css';

const marks = {
  Adventure: (
    <>
      <path d="M12 2a10 10 0 1 0 0 20 10 10 0 1 0 0-20" />
      <path className={s.needle} d="M17 7l-3 7-7 3 3-7z" />
    </>
  ),
  Mystery: <path className={s.lens} d="M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0 M15 15l6 6" />,
  Romance: <path className={s.heart} d="M12 21 3 12C-2 4 8 0 12 7c4-7 14-3 9 5z" />,
  'Science fiction': (
    <>
      <path d="M19 12a7 7 0 1 1-14 0 7 7 0 1 1 14 0 M5 12C-9 25 34 4 18 8" />
      <path className={s.star} d="M4 3v4M2 5h4" />
    </>
  ),
  'Gothic fiction': (
    <>
      <path d="M20 16A9 9 0 0 1 8 4a9 9 0 1 0 12 12z" />
      <path className={s.spark} d="M17 3v6M14 6h6" />
    </>
  ),
  Poetry: <path className={s.quill} d="M3 21 16 8 M7 17l1-8 7-6c5-3 9 2 5 7l-3 3h-4l2 2-3 2z" />,
  'Short stories': (
    <>
      <path d="M4 3h16v18H4z" />
      <path className={s.lines} d="M8 8h8M8 12h8M8 16h4" />
    </>
  ),
};

export default function CatalogHome() {
  return (
    <div className={s.catalog}>
      <header className={s.intro}>
        <div className={s.copy}>
          <h1>
            Open a{' '}
            <span className={s.phrase}>
              <i className={s.miniBook} aria-hidden="true" /> classic.
            </span>
            <br />
            Keep your{' '}
            <span className={s.phrase}>
              <i className={s.marker} aria-hidden="true" /> place.
            </span>
          </h1>
          <p>
            Read free books in your browser. Come back on this device and pick up where you left
            off.
          </p>
          <div className={s.actions}>
            <Link href="/library" className={buttonStyles.primary}>
              Explore the library <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
        <div className="ss-stage" data-book-stage="">
          <BookStage />
        </div>
      </header>
      <FeaturedShelf />
      <div className={s.subjects}>
        <nav aria-label="Browse by subject">
          <h2>What are you in the mood for?</h2>
          <SubjectList>
            {subjects.map(([label, category]) => (
              <li key={category}>
                <Link href={'/library?category=' + encodeURIComponent(category)}>
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    {marks[label]}
                  </svg>
                  <span className={reveal.subjectLabel}>
                    {label.split(' ').map((word, index) => (
                      <Fragment key={word}>
                        {index > 0 && ' '}
                        <SubjectWord>{word}</SubjectWord>
                      </Fragment>
                    ))}
                  </span>
                </Link>
              </li>
            ))}
          </SubjectList>
        </nav>
        <QuickBookSearch />
      </div>
      <div className={s.tide}>
        <ShipBackdrop />
        <div className={s.ship} aria-hidden="true">
          <ReadingPlate subject="sea" />
        </div>
        <svg aria-hidden="true" className={s.waves} viewBox="0 0 1440 180" preserveAspectRatio="none">
          {Array.from({ length: 34 }, (_, i) => (
            <path
              key={i}
              d={`M-480 ${45 + i * 5} q120 ${-52 + i * 2} 240 0 t240 0 t240 0 t240 0 t240 0 t240 0 t240 0 t240 0 t240 0 t240 0`}
            />
          ))}
        </svg>
      </div>
    </div>
  );
}
