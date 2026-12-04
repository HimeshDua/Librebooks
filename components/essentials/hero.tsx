import Link from 'next/link';
import BookStage from './book-stage';
import styles from './landing.module.css';
import {shelves} from './hero.data';

export default function Hero() {
  return (
    <div className={styles.home}>
      <section className={styles.hero} aria-labelledby="home-title">
        <div className={styles.intro}>
          <span className={styles.kicker}>
            <i aria-hidden="true" /> A PUBLIC-DOMAIN COLLECTION
          </span>
          <h1 id="home-title">
            Get lost in a <em>good book.</em>
          </h1>
          <p>
            Discover free public-domain classics, from familiar favorites to stories you’ve never
            heard of. Open a book and read at your own pace.
          </p>
          <div className={styles.actions}>
            <Link className={styles.primary} href="/library">
              Explore the library <span aria-hidden="true">→</span>
            </Link>
            <a className={styles.secondary} href="#first-page">
              Preview the book <span aria-hidden="true">↓</span>
            </a>
          </div>
        </div>
        <figure className={styles.figure}>
          <BookStage />
          <figcaption>
            FROM THE SHELVES <i /> <span>Jane Austen, 1813</span>
          </figcaption>
        </figure>
      </section>
      <section className={styles.shelves} aria-labelledby="shelf-heading">
        <h2 id="shelf-heading">Browse by shelf</h2>
        <div className={styles.shelfLinks}>
          {shelves.map(([label, category]) => (
            <Link key={category} href={'/library?category=' + encodeURIComponent(category)}>
              {label}
              <span aria-hidden="true">↗</span>
            </Link>
          ))}
        </div>
      </section>
      <section className={styles.excerpt} id="first-page" aria-labelledby="excerpt-title">
        <div>
          <small className={styles.kicker}>THE OPENING PAGE</small>
          <h2 id="excerpt-title">Pride and Prejudice</h2>
          <p>Jane Austen · Chapter I</p>
        </div>
        <div>
          <blockquote>
            “It is a truth universally acknowledged, that a single man in possession of a good
            fortune, must be in want of a wife.”
          </blockquote>
          <details className={styles.sample}>
            <summary>Read a little further</summary>
            <p>
              However little known the feelings or views of such a man may be on his first entering
              a neighbourhood, this truth is so well fixed in the minds of the surrounding families,
              that he is considered the rightful property of some one or other of their daughters.
            </p>
            <p>
              “My dear Mr. Bennet,” said his lady to him one day, “have you heard that Netherfield
              Park is let at last?”
            </p>
          </details>
          <Link href="/library?q=Pride%20and%20Prejudice">
            Find the book <span aria-hidden="true">→</span>
          </Link>
        </div>
      </section>
    </div>
  );
}
