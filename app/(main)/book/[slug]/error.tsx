'use client';

import {StatusLink, StatusPage} from '@/components/status-page';
import {Button} from '@/components/ui/button';

export default function BookError({reset}: {reset: () => void}) {
  return (
    <StatusPage
      label="Book details"
      title="We couldn’t load this book"
      description="Try opening it again, or browse the library while we’re having trouble."
    >
      <Button className="h-11 px-5" onClick={reset}>Try again</Button>
      <StatusLink href="/library" secondary>Browse the library</StatusLink>
    </StatusPage>
  );
}
