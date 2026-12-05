import Image from 'next/image';

export function BrandLogo() {
  return <Image src="/icon.svg" alt="" width={32} height={32} unoptimized className="size-8 shrink-0 rounded-lg" />;
}
