import {BookLoading} from '@/components/pip';

export default function ReaderSkeleton() {
  return (
    <div className="grid min-h-dvh place-items-center bg-background">
      <BookLoading>Opening your book…</BookLoading>
    </div>
  );
}
