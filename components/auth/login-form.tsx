'use client';

import {AccountHeader} from '@/components/auth/account-header';
import {useActionState} from 'react';
import {useFormStatus} from 'react-dom';
import {Card, CardContent, CardDescription, CardTitle} from '@/components/ui/card';
import {Input} from '@/components/ui/input';
import {Label} from '@/components/ui/label';
import {Button} from '@/components/ui/button';
import {login, loginWithGoogle} from '@/lib/auth/actions/login';
import Link from 'next/link';
import {HugeiconsIcon} from '@hugeicons/react';
import {Loader} from '@hugeicons/core-free-icons';

function SubmitButton() {
  const {pending} = useFormStatus();

  return (
    <Button type="submit" disabled={pending}>
      {pending && <HugeiconsIcon icon={Loader} className="size-4 mr-2 motion-safe:animate-spin" aria-hidden="true" />}
      Login
    </Button>
  );
}

export default function LoginForm() {
  const [state, action] = useActionState(login, {});

  return (
    <div className="flex min-h-[90svh] items-center justify-center p-6">
      <Card className="w-full max-w-md">
        <AccountHeader>
          <CardTitle className="text-2xl">
            <h1>Login</h1>
          </CardTitle>
          <CardDescription>Sign in with email</CardDescription>
        </AccountHeader>

        <CardContent className="space-y-4">
          <form action={action} className="flex flex-col gap-4">
            <div className="grid gap-2">
              <Label htmlFor="login-email">Email</Label>
              <Input id="login-email" name="email" type="email" autoComplete="username" required />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="login-password">Password</Label>
              <Input
                id="login-password"
                name="password"
                type="password"
                autoComplete="current-password"
                required
              />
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
              <Link href="/auth/sign-up">
                <span className="bg-card px-2 text-muted-foreground hover:underline underline-offset-2">
                  Or Create new account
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
