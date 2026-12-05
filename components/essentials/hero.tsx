import {Pip} from '@/components/pip';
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
              <svg className={s.miniBook} viewBox="0 0 48 40" aria-hidden="true">
                <defs>
                  <filter id="miniBook-entry" x="-90%" y="-25%" width="280%" height="150%">
                    <feGaussianBlur stdDeviation="4 0.35">
                      <animate attributeName="stdDeviation" values="4 0.35;1.2 0.12;0 0" keyTimes="0;0.42;1" begin="510ms" dur="460ms" fill="freeze" />
                    </feGaussianBlur>
                  </filter>
                </defs>
                <path fill="currentColor" stroke="none" d="M2 6Q14 4 24 9Q34 4 46 6V34Q34 31 24 37Q14 31 2 34Z" />
                <path fill="var(--paper)" d="M4 3Q15 2 24 8V34Q15 28 4 31ZM44 3Q33 2 24 8V34Q33 28 44 31Z" />
                <path opacity=".48" d="M9 11q5 0 10 2m-10 4q5 0 10 2m10-6q5-2 10-2m-10 8q5-2 10-2" />
                <g className={s.turningPage}>
                  <path fill="var(--paper)" d="M44 3Q33 2 24 8V34Q33 28 44 31Z" />
                  <path opacity=".48" d="M29 13q5-2 10-2m-10 8q5-2 10-2" />
                </g>
              </svg><span className={s.lastWord}>classic.</span>
            </span>
            <br />
            Keep your{' '}
            <span className={`${s.phrase} ${s.bookmarkPhrase}`}>
              <svg className={s.marker} viewBox="0 0 30 40" aria-hidden="true">
                <defs>
                  <filter id="marker-entry" x="-90%" y="-25%" width="280%" height="150%">
                    <feGaussianBlur stdDeviation="4 0.35">
                      <animate attributeName="stdDeviation" values="4 0.35;1.2 0.12;0 0" keyTimes="0;0.42;1" begin="660ms" dur="460ms" fill="freeze" />
                    </feGaussianBlur>
                  </filter>
                </defs>
                  <g className={s.ribbonMotion}>
                  <path fill="currentColor" d="M20 2h3q5 0 5 7h-8Z" />
                    <path fill="var(--ribbon)" d="M3 7q0-5 5-5h15q-3 1-3 5v30l-8.5-7L3 37Z" />
                    <path d="M8 9h7m-7 5h5" />
                </g>
              </svg><span className={s.lastWord}>place.</span>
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
            <a href="#moods">Browse by mood</a>
          </div>
        </div>
        <div className="ss-stage" data-book-stage="">
          <svg className={s.chart} viewBox="0 0 720 520" aria-hidden="true" fill="none" stroke="currentColor">
            <path strokeDasharray="4 7" strokeLinecap="round" strokeWidth="1.6"
              d="M22 385C85 418 161 353 101 305S-4 168 107 138 240 41 331 76 528 139 603 97 716 183 657 270 622 393 684 409" />
            <path strokeWidth="2" d="m676 400 16 18m0-18-16 18" />
            <g transform="translate(111 78)">
              <circle r="28" /><circle r="23" strokeDasharray="1 3" />
              <path d="M0-39V39M-39 0H39M-19-19l38 38M19-19l-38 38" />
              <path d="M0-36 5-5 31 0 5 5 0 36-5 5-31 0-5-5Z" fill="var(--background)" />
              <path d="M0 0V-36L5-5ZM0 0v36L-5 5ZM0 0h31L5 5ZM0 0h-31l26-5Z" fill="currentColor" />
            </g>
            <path d="M528 454q7-6 14 0t14 0 14 0m-33 9q7-6 14 0t14 0M618 53q7-6 14 0t14 0 14 0m-33 9q7-6 14 0t14 0M44 236q7-6 14 0t14 0" />
          </svg>
          <BookStage />
        </div>
      </header>
      <p className={s.shelfLabel}>Explore the first pages</p>
      <FeaturedShelf />
      <div id="moods" className={s.subjects}>
        <nav aria-label="Browse by subject">
          <Pip size={88} />
          <h2>What are you in the mood for?</h2>
          <SubjectList>
            {subjects.map(([label, category]) => (
              <li key={category} data-subject={label}>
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
