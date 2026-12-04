import Image from 'next/image';
import Link from 'next/link';
import {HugeiconsIcon} from '@hugeicons/react';
import {Search} from '@hugeicons/core-free-icons';
import {gothicShelf, subjects} from './hero.data';
import s from './landing.module.css';

export default function CatalogHome() {
  return (
    <div className={s.catalog}>
      <header className={s.intro}>
        <div>
          <h1>Find a book to read</h1>
          <p>Free public-domain books, ready to read in your browser.</p>
        </div>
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
      </header>

      <section aria-labelledby="collection-title" className={s.collection}>
        <div className={s.heading}>
          <h2 id="collection-title">Gothic fiction</h2>
          <Link href="/library?category=Gothic%20Fiction">
            More Gothic fiction <span aria-hidden="true">→</span>
          </Link>
        </div>
        <ul className={s.books}>
          {gothicShelf.map((book) => (
            <li key={book.slug}>
              <Link href={'/book/' + book.slug} className={s.book}>
                <div className={s.display}>
                  <Image src={book.cover} alt="" unoptimized className={s.cover} />
                </div>
                <h3>{book.title}</h3>
                <p>{book.author}</p>
              </Link>
            </li>
          ))}
        </ul>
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
