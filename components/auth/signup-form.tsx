'use client';

import {AccountHeader} from '@/components/auth/account-header';
import {useFormStatus} from 'react-dom';
import {Card, CardContent, CardDescription, CardTitle} from '@/components/ui/card';
import {Input} from '@/components/ui/input';
import {Label} from '@/components/ui/label';
import {Button} from '@/components/ui/button';
import {loginWithGoogle} from '@/lib/auth/actions/login';
import {signup} from '@/lib/auth/actions/signup';
import Link from 'next/link';
import {Loader} from '@hugeicons/core-free-icons';
import {HugeiconsIcon} from '@hugeicons/react';
import {useActionState} from 'react';

function SubmitButton() {
  const {pending} = useFormStatus();

  return (
    <Button type="submit" disabled={pending}>
      {pending && <HugeiconsIcon icon={Loader} className="size-4 mr-2 motion-safe:animate-spin" aria-hidden="true" />}
      Create account
    </Button>
  );
}

function SignUpForm() {
  const [state, action] = useActionState(signup, {});

  return (
    <div className="flex min-h-[90svh] items-center justify-center p-6">
      <Card className="w-full max-w-md">
        <AccountHeader>
          <CardTitle className="text-2xl">
            <h1>Create account</h1>
          </CardTitle>
          <CardDescription>Sign up with email</CardDescription>
        </AccountHeader>

        <CardContent className="space-y-4">
          <form action={action} className="flex flex-col gap-4">
            <div className="grid gap-2">
              <Label htmlFor="signup-email">Email</Label>
              <Input id="signup-email" name="email" type="email" autoComplete="username" required />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="signup-password">Password</Label>
              <Input
                id="signup-password"
                name="password"
                type="password"
                autoComplete="new-password"
                aria-describedby="signup-password-hint"
                minLength={6}
                required
              />
              <p id="signup-password-hint" className="text-sm text-muted-foreground">
                Use at least 6 characters.
              </p>
            </div>
            <div className="grid">
              <div role="alert">
                {state.error && <p className="mb-3 text-sm text-destructive">{state.error}</p>}
              </div>
              <SubmitButton />
            </div>
          </form>

          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <span className="w-full border-t" />
            </div>
            <div className="relative flex justify-center text-xs uppercase">
              <Link href="/auth/login">
                <span className="bg-card px-2 text-muted-foreground hover:underline underline-offset-2">
                  Or log in
                </span>
              </Link>
            </div>
          </div>

          <form action={loginWithGoogle}>
            <Button type="submit" variant="outline" className="w-full">
              Continue with Google
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}

export default SignUpForm;
