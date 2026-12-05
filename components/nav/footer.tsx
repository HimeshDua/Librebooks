import Link from 'next/link';
import {BrandLogo} from '@/components/brand-logo';
import s from './footer.module.css';

export default function Footer() {
  return (
    <footer id="footer" className={s.footer}>
      <div className={s.inner}>
        <div className={s.row}>
          <Link href="/" className={s.brand}>
            <BrandLogo />
            Readhanded
          </Link>
          <nav aria-label="Footer">
            <Link href="/library">Browse</Link>
            <Link href="/book/favorites">Favorites</Link>
            <Link href="/about">About</Link>
          </nav>
          <a className={s.ribbon} href="#main-content" aria-label="Back to top" title="Back to top">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M12 20V4m-7 7 7-7 7 7" />
            </svg>
          </a>
        </div>
        <div className={s.credits}>
          <p>
            Built by{' '}
            <a href="https://himeshdua.vercel.app" target="_blank" rel="noreferrer">
              Himesh Dua
            </a>
            . Idea by M. Afan.
          </p>
          <p>
            Books from{' '}
            <a href="https://www.gutenberg.org/" target="_blank" rel="noreferrer">
              Project Gutenberg
            </a>{' '}
            via{' '}
            <a href="https://gutendex.com/" target="_blank" rel="noreferrer">
              Gutendex
            </a>
            .
          </p>
        </div>
      </div>
    </footer>
  );
}
