import {AccountHeader} from '@/components/auth/account-header';
import {Card, CardContent, CardTitle} from '@/components/ui/card';

export default async function ErrorPage({searchParams}: {
  searchParams: Promise<{error?: string | string[]}>;
}) {
  const {error: input} = await searchParams;
  const error = typeof input === 'string' ? input : '';
  return (
    <div className="flex min-h-svh w-full items-center justify-center p-6 md:p-10">
      <div className="w-full max-w-sm">
        <Card>
          <AccountHeader>
            <CardTitle className="text-2xl">
              <h1>Something went wrong</h1>
            </CardTitle>
          </AccountHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground">
              {error ? `Error: ${error}` : 'An unspecified error occurred.'}
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
