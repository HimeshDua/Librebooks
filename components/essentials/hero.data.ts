// Artwork from Project Gutenberg. The Verne illustration is plate 1 of ebook 164.
const gothicShelf = [
  {
    title: 'Frankenstein',
    readerId: 84,
    summary:
      'Victor Frankenstein brings a creature to life and abandons him. When they meet again, the creature has a request.',
    author: 'Mary Shelley',
    cover: '/covers/frankenstein.jpg',
    slug: 'frankenstein-or-the-modern-prometheus-3268',
  },
  { title: 'Dracula', author: 'Bram Stoker', cover: '/covers/dracula.jpg', slug: 'dracula-3294' },
  {
    title: 'The Turn of the Screw',
    author: 'Henry James',
    cover: '/covers/turn-of-the-screw.jpg',
    slug: 'the-turn-of-the-screw-3275',
  },
  {
    title: 'The King in Yellow',
    author: 'Robert W. Chambers',
    cover: '/covers/king-in-yellow.jpg',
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

export const collections = [
  {
    name: 'Adventure',
    category: 'Adventure',
    books: [
      {
        title: 'Treasure Island',
        readerId: 120,
        summary:
          'Jim Hawkins finds a treasure map in a dead man’s sea chest. By the time he learns who else wants it, they’re already aboard his ship.',
        author: 'Robert Louis Stevenson',
        cover: '/covers/120.jpg',
        slug: 'treasure-island-3261',
      },
      {
        title: 'The Count of Monte Cristo',
        author: 'Alexandre Dumas',
        cover: '/covers/1184.jpg',
        slug: 'the-count-of-monte-cristo-3251',
      },
      {
        title: 'Around the World in Eighty Days',
        author: 'Jules Verne',
        cover: '/covers/103.jpg',
        slug: 'around-the-world-in-eighty-days-3272',
      },
      {
        title: 'Twenty Thousand Leagues Under the Sea',
        author: 'Jules Verne',
        cover: '/covers/verne-illustration.jpg',
        slug: 'twenty-thousand-leagues-under-the-sea-3227',
      },
    ],
  },
  { name: 'Gothic fiction', category: 'Gothic Fiction', books: gothicShelf },
  {
    name: 'Romance',
    category: 'Romance',
    books: [
      {
        title: 'Pride and Prejudice',
        readerId: 1342,
        summary:
          'Elizabeth Bennet makes up her mind about Mr. Darcy at their first dance. A letter gives her reason to reconsider.',
        author: 'Jane Austen',
        cover: '/covers/1342.jpg',
        slug: 'pride-and-prejudice-3244',
      },
      {
        title: 'Jane Eyre',
        author: 'Charlotte Brontë',
        cover: '/covers/1260.jpg',
        slug: 'jane-eyre-an-autobiography-3236',
      },
      {
        title: 'Sense and Sensibility',
        author: 'Jane Austen',
        cover: '/covers/161.jpg',
        slug: 'sense-and-sensibility-320',
      },
      { title: 'Emma', author: 'Jane Austen', cover: '/covers/158.jpg', slug: 'emma-3297' },
    ],
  },
] as const;
