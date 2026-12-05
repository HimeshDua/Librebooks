import {Pip} from '@/components/pip';

export function LibHeader({showPip = false}: {showPip?: boolean}) {
  return (
    <header className="text-center mb-8">
      {showPip && <Pip size={76} />}
      <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight bg-linear-to-br from-foreground to-foreground/70 bg-clip-text text-transparent">
        Browse books
      </h1>
      <p className="text-base sm:text-lg text-muted-foreground mt-3 max-w-2xl mx-auto leading-relaxed">
        Discover 12000+ free public-domain books. Curated, searchable, and ready to read.
      </p>
    </header>
  );
}
