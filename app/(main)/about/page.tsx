import {Pip} from '@/components/pip';
import Image from 'next/image';
import Link from 'next/link';
import {Button} from '@/components/ui/button';
import {ArrowRight} from '@hugeicons/core-free-icons';
import {HugeiconsIcon} from '@hugeicons/react';
import {blurDataUrl} from '@/data';
import {publicPageMetadata} from '@/lib/seo/metadata';

export const metadata = publicPageMetadata({
  path: '/about',
  title: 'About',
  description:
    'Learn how Readhanded helps you discover public-domain books, save favorites, and pick up where you left off on the same device.',
});

export default async function page() {
  return (
    <div className="flex flex-col items-center justify-center px-6 py-20 mx-auto">
      <div className="max-w-4xl w-full text-center space-y-8">
        <Pip size={128} />
        <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight">
          About <span className="text-primary">Readhanded</span>
        </h1>

        <p className="text-muted-foreground text-base sm:text-lg leading-relaxed">
          Readhanded helps you discover and read public-domain books without distractions. Meet Pip, the little bookmark who turns the pages while your book opens.
        </p>

        <div className="relative w-full aspect-[1200/630] rounded-2xl overflow-hidden shadow-md">
          <Image
            fill
            preload
            placeholder="blur"
            blurDataURL={blurDataUrl}
            sizes="(min-width: 944px) 896px, (min-width: 768px) calc(100vw - 48px), calc(100vw - 80px)"
            src="/social-card.png"
            alt="Readhanded — Open a classic. Keep your place."
            className="object-cover aspect-video scale-[1.006] "
          />
        </div>

        <p className="text-muted-foreground text-sm sm:text-base leading-relaxed">
          Save your favorites and pick up where you left off on the same device.
        </p>

        <Button
          size="lg"
          className="font-semibold mt-4"
          render={
            <Link prefetch href="/library">
              Explore Library <HugeiconsIcon icon={ArrowRight} className="size-4 ls-2" />
            </Link>
          }
        />
      </div>
    </div>
  );
}
