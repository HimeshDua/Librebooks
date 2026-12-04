import Link from 'next/link';
import ReadingPlate from './reading-plate';
import {readings, shelves} from './hero.data';
import s from './landing.module.css';

export default function Hero({opening}: {opening?: string}) {
  const book = readings.find((item) => item.subject === opening) ?? readings[0];
  const plate = String(readings.indexOf(book) + 1).padStart(2, '0');
  return (
    <div className={s.room}>
      <header className={s.mast}>
        <h1>
          The Reading Room<span>.</span>
        </h1>
        <Link href="/library">
          Browse the library <span aria-hidden="true">↗</span>
        </Link>
      </header>
      <div className={s.spread}>
        <aside className={s.contents}>
          <h2>On the reading table</h2>
          <p>Choose a free classic and try its first page.</p>
          <nav aria-label="Book openings" className={s.index}>
            {readings.map((item, i) => (
              <Link
                key={item.subject}
                href={'/?opening=' + item.subject + '#opening'}
                aria-current={book === item ? 'page' : undefined}
              >
                <span className={s.number}>{String(i + 1).padStart(2, '0')}</span>
                <span>
                  <strong>{item.title}</strong>
                  <small>{item.author}</small>
                </span>
                {book === item && (
                  <span className={s.mark} aria-hidden="true">
                    ●
                  </span>
                )}
              </Link>
            ))}
          </nav>
        </aside>
        <article
          id="opening"
          tabIndex={-1}
          className={s.page}
          aria-label={book.title + ' opening passage'}
        >
          <div className={s.running}>
            <span>{book.title}</span>
            <span>{book.year}</span>
          </div>
          <div className={s.leaf} key={book.subject}>
            <div className={s.plate}>
              <ReadingPlate subject={book.subject} />
            </div>
            <h2>{book.chapter}</h2>
            <div className={s.prose}>
              {book.paragraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          </div>
          <div className={s.foot}>
            <Link href={'/read/' + book.gutenbergId}>
              Open the book <span aria-hidden="true">→</span>
            </Link>
            <span>Leaf {plate}</span>
          </div>
        </article>
      </div>
      <nav aria-label="Library shelves" className={s.shelves}>
        <h2>Browse the shelves</h2>
        {shelves.map(([label, category]) => (
          <Link key={category} href={'/library?category=' + encodeURIComponent(category)}>
            {label}
          </Link>
        ))}
      </nav>
    </div>
  );
}
