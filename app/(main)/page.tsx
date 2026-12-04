import Hero from '@/components/essentials/hero';

export default async function HomePage({
  searchParams,
}: {
  searchParams: Promise<{opening?: string | string[]}>;
}) {
  const {opening} = await searchParams;
  return <Hero opening={typeof opening === 'string' ? opening : undefined} />;
}
