import {StatusLink, StatusPage} from '@/components/status-page';

export default function BookUnavailable({fullScreen = false}: {fullScreen?: boolean}) {
  return (
    <StatusPage
      fullScreen={fullScreen}
      label="Book unavailable"
      title="We couldn’t find this edition"
      description="Try searching the library by title or author. Another edition may be available."
    >
      <StatusLink href="/library">Find a book</StatusLink>
      <StatusLink href="/" secondary>Back home</StatusLink>
    </StatusPage>
  );
}
