'use client';

import {useState} from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {collections} from './hero.data';
import s from './landing.module.css';

export default function FeaturedShelf() {
  const [selected, setSelected] = useState(0);
  const {name, category, books} = collections[selected];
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
        <Link
          aria-label={'View all ' + name.toLowerCase() + ' books'}
          className={s.more}
          href={'/library?category=' + encodeURIComponent(category)}
        >
          View all <span aria-hidden="true">→</span>
        </Link>
      </div>
      <span className="sr-only" role="status">
        {name}, {books.length} featured books
      </span>
      <ul className={s.books} id="featured-books" aria-label={name}>
        {books.map((book) => (
          <li key={book.slug}>
            <Link href={'/book/' + book.slug} className={s.book}>
              <div className={s.display}>
                <Image
                  src={book.cover}
                  loading="eager"
                  alt=""
                  width={200}
                  height={300}
                  unoptimized
                  className={s.cover}
                />
              </div>
              <h3>{book.title}</h3>
              <p>{book.author}</p>
            </Link>
          </li>
        ))}
      </ul>
    </>
  );
}
