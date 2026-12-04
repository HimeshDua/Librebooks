import kingInYellow from '@/public/covers/king-in-yellow.jpg';
import turnOfTheScrew from '@/public/covers/turn-of-the-screw.jpg';
import dracula from '@/public/covers/dracula.jpg';
import frankenstein from '@/public/covers/frankenstein.jpg';

// Catalog cover scans from Project Gutenberg.
export const gothicShelf = [
  {
    title: 'Frankenstein',
    author: 'Mary Shelley',
    cover: frankenstein,
    slug: 'frankenstein-or-the-modern-prometheus-3268',
  },
  {title: 'Dracula', author: 'Bram Stoker', cover: dracula, slug: 'dracula-3294'},
  {
    title: 'The Turn of the Screw',
    author: 'Henry James',
    cover: turnOfTheScrew,
    slug: 'the-turn-of-the-screw-3275',
  },
  {
    title: 'The King in Yellow',
    author: 'Robert W. Chambers',
    cover: kingInYellow,
    slug: 'the-king-in-yellow-329',
  },
] as const;

export const subjects = [
  ['Adventure', 'Adventure'],
  ['Mystery', 'Mystery Fiction'],
  ['Romance', 'Romance'],
  ['Science fiction', 'Science Fiction'],
  ['Poetry', 'Poetry'],
  ['Short stories', 'Short Stories'],
] as const;
