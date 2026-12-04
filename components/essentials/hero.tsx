import BookStage from './book-stage';
import FeaturedShelf from './featured-shelf';
import Link from 'next/link';
import {HugeiconsIcon} from '@hugeicons/react';
import {Search} from '@hugeicons/core-free-icons';
import {subjects} from './hero.data';
import s from './landing.module.css';

export default function CatalogHome() {
  return (
    <div className={s.catalog}>
      <header className={s.intro}>
        <div className={s.copy}>
          <h1>
            Read the classics <span>for free.</span>
          </h1>
          <p>
            Open a book in your browser. LibreBooks saves your place on this device, so you can pick
            up where you left off.
          </p>
          <div className={s.actions}>
            <Link href="/library" className={s.primary}>
              Explore the library <span aria-hidden="true">→</span>
            </Link>
            <Link href="/read/2701">Read Moby-Dick</Link>
          </div>
        </div>
        <div className="ss-stage" data-book-stage="">
          <BookStage />
        </div>
      </header>
      <section aria-labelledby="collection-title" className={s.collection}>
        <div className={s.heading}>
          <h2 id="collection-title">Find your next book</h2>
          <form
            className={s.search}
            action="/library"
            method="get"
            role="search"
            aria-label="Book catalog"
          >
            <HugeiconsIcon icon={Search} size={20} aria-hidden="true" />
            <label className="sr-only" htmlFor="catalog-search">
              Title or author
            </label>
            <input id="catalog-search" type="search" name="q" placeholder="Title or author" />
            <button type="submit">Search</button>
          </form>
        </div>
        <FeaturedShelf />
      </section>
      <nav className={s.subjects} aria-label="Browse by subject">
        <h2>Browse by subject</h2>
        <ul>
          {subjects.map(([label, category]) => (
            <li key={category}>
              <Link href={'/library?category=' + encodeURIComponent(category)}>{label}</Link>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  );
}
