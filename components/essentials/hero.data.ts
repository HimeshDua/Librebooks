export const shelves = [
  ['Adventure', 'Adventure'],
  ['Mystery', 'Mystery Fiction'],
  ['Romance', 'Romance'],
  ['Science fiction', 'Science Fiction'],
  ['Poetry', 'Poetry'],
] as const;

export const readings = [
  {
    subject: 'sea',
    title: 'Moby-Dick',
    author: 'Herman Melville',
    year: 1851,
    chapter: 'Loomings',
    gutenbergId: 2701,
    paragraphs: [
      'Call me Ishmael. Some years ago—never mind how long precisely—having little or no money in my purse, and nothing particular to interest me on shore, I thought I would sail about a little and see the watery part of the world. It is a way I have of driving off the spleen and regulating the circulation.',
    ],
  },
  {
    subject: 'garden',
    title: 'Pride and Prejudice',
    author: 'Jane Austen',
    year: 1813,
    chapter: 'Chapter I',
    gutenbergId: 1342,
    paragraphs: [
      'It is a truth universally acknowledged, that a single man in possession of a good fortune, must be in want of a wife.',
      'However little known the feelings or views of such a man may be on his first entering a neighbourhood, this truth is so well fixed in the minds of the surrounding families, that he is considered the rightful property of some one or other of their daughters.',
    ],
  },
  {
    subject: 'burrow',
    title: 'Alice’s Adventures in Wonderland',
    author: 'Lewis Carroll',
    year: 1865,
    chapter: 'Down the Rabbit-Hole',
    gutenbergId: 11,
    paragraphs: [
      'Alice was beginning to get very tired of sitting by her sister on the bank, and of having nothing to do: once or twice she had peeped into the book her sister was reading, but it had no pictures or conversations in it, “and what is the use of a book,” thought Alice “without pictures or conversations?”',
    ],
  },
] as const;
