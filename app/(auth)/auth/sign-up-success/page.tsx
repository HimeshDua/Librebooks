import {AccountHeader} from '@/components/auth/account-header';
import { Card, CardContent, CardDescription, CardTitle } from '@/components/ui/card';

export default function Page() {
  return (
    <div className="flex min-h-svh w-full items-center justify-center p-6 md:p-10">
      <div className="w-full max-w-sm">
        <div className="flex flex-col gap-6">
          <Card>
            <AccountHeader>
              <CardTitle className="text-2xl">
                <h1>Thank you for signing up!</h1>
              </CardTitle>
              <CardDescription>Check your <a target='_blank' className='hover:text-blue-500 underline underline-offset-2' href="https://mail.google.com">email</a> to confirm</CardDescription>
            </AccountHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                You&apos;ve successfully signed up. Please check your email to confirm your account
                before signing in.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
