'use client';

import {useState} from 'react';
import Image, {type ImageProps} from 'next/image';
import {blurDataUrl} from '@/data';
import {BOOK_COVER_FALLBACK, getBookCoverSrc} from '@/lib/library/books/cover';

type BookCoverProps = Pick<ImageProps, 'className' | 'loading' | 'preload' | 'onLoad'> & {
  blurPlaceholder?: boolean;
  src?: string | null;
  alt?: string;
  sizes: string;
} & (
  | {fill: true; width?: never; height?: never}
  | {fill?: false; width: number; height: number}
);

export function BookCover({src, alt = '', blurPlaceholder = true, ...props}: BookCoverProps) {
  const cover = getBookCoverSrc(src);
  const [failedCover, setFailedCover] = useState<string>();
  const imageSrc = failedCover === cover ? BOOK_COVER_FALLBACK : cover;
  const isFallback = imageSrc === BOOK_COVER_FALLBACK;

  const blur = blurPlaceholder && !isFallback;

  return (
    <Image
      {...props}
      key={imageSrc}
      src={imageSrc}
      alt={isFallback ? '' : alt}
      placeholder={blur ? 'blur' : 'empty'}
      blurDataURL={blur ? blurDataUrl : undefined}
      onError={isFallback ? undefined : () => setFailedCover(cover)}
    />
  );
}
