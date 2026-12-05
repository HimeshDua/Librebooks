import Image from 'next/image';

export function Pip({size = 112, loading = false}: {size?: number; loading?: boolean}) {
  return (
    <picture>
      <source media="(prefers-reduced-motion: reduce)" srcSet="/pip/still.png" />
      <Image
        src={loading ? '/pip/mascot.svg#turn' : '/pip/mascot.svg'}
        alt=""
        width={size}
        height={size}
        unoptimized
        loading={loading ? 'eager' : 'lazy'}
        className="mx-auto"
      />
    </picture>
  );
}

export function BookLoading({children}: {children: string}) {
  return (
    <div role="status" className="flex flex-col items-center gap-3 py-10 text-sm text-muted-foreground">
      <Pip loading size={104} />
      {children}
    </div>
  );
}
