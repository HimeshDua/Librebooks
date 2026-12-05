'use client';

import {useState} from 'react';
import Image, {type ImageProps} from 'next/image';
import {blurDataUrl} from '@/data';
import {BOOK_COVER_FALLBACK, getBookCoverSrc} from '@/lib/library/books/cover';

type BookCoverProps = Pick<ImageProps, 'className' | 'loading' | 'preload'> & {
  src?: string | null;
  alt?: string;
  sizes: string;
} & (
  | {fill: true; width?: never; height?: never}
  | {fill?: false; width: number; height: number}
);

export function BookCover({src, alt = '', ...props}: BookCoverProps) {
  const cover = getBookCoverSrc(src);
  const [failedCover, setFailedCover] = useState<string>();
  const imageSrc = failedCover === cover ? BOOK_COVER_FALLBACK : cover;
  const isFallback = imageSrc === BOOK_COVER_FALLBACK;

  return (
    <Image
      {...props}
      key={imageSrc}
      src={imageSrc}
      alt={isFallback ? '' : alt}
      placeholder={isFallback ? 'empty' : 'blur'}
      blurDataURL={isFallback ? undefined : blurDataUrl}
      onError={isFallback ? undefined : () => setFailedCover(cover)}
    />
  );
}
