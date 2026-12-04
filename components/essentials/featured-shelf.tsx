'use client';

import { useState, type ReactNode } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { collections } from './hero.data';
import s from './landing.module.css';

export default function FeaturedShelf({ children }: { children: ReactNode }) {
  const [selected, setSelected] = useState(0);
  const { name, category, books } = collections[selected];
  const [featured, ...others] = books;
  return (
    <>
      <div className={s.shelfBar}>
        <div className={s.filters} role="group" aria-label="Featured genres">
          {collections.map((item, index) => (
            <button
              key={item.category}
              type="button"
              aria-pressed={selected === index}
              aria-controls="featured-books"
              onClick={() => setSelected(index)}
            >
              {item.name}
            </button>
          ))}
        </div>
        {children}
      </div>
      <span className="sr-only" role="status">
        {name}, {books.length} featured books
      </span>
      <div id="featured-books" className={s.books} key={category}>
        <article className={s.feature}>
          <Link
            className={s.jacket}
            href={'/book/' + featured.slug}
            aria-label={'About ' + featured.title}
          >
            <Image
              src={featured.cover}
              alt=""
              width={200}
              height={300}
              unoptimized
              loading="eager"
            />
          </Link>
          <div className={s.featureCopy}>
            <h3>
              <Link href={'/book/' + featured.slug}>{featured.title}</Link>
            </h3>
            <p className={s.author}>{featured.author}</p>
            <p className={s.summary}>{featured.summary}</p>
            <Link
              className={s.read}
              href={'/read/' + featured.readerId}
              aria-label={'Read now, ' + featured.title}
            >
              Read now <span aria-hidden="true">→</span>
            </Link>
          </div>
        </article>
        <div>
          <ul className={s.others} aria-label={'More ' + name.toLowerCase() + ' books'}>
            {others.map((book) => (
              <li key={book.slug}>
                <Link href={'/book/' + book.slug} className={s.book}>
                  <Image
                    src={book.cover}
                    loading="eager"
                    alt=""
                    width={64}
                    height={92}
                    unoptimized
                  />
                  <div>
                    <h3>{book.title}</h3>
                    <p className={s.author}>{book.author}</p>
                  </div>
                  <span aria-hidden="true">→</span>
                </Link>
              </li>
            ))}
          </ul>
          <Link className={s.more} href={'/library?category=' + encodeURIComponent(category)}>
            All {name.toLowerCase()} books <span aria-hidden="true">→</span>
          </Link>
        </div>
      </div>
    </>
  );
}
