'use client';

import {AccountHeader} from '@/components/auth/account-header';
import {useMutation} from '@tanstack/react-query';
import {emailSchema} from '@/lib/auth/schema';
import {cn} from '@/lib/utils';
import {getBrowserClient} from '@/lib/supabase/client';
import {Button} from '@/components/ui/button';
import {Card, CardContent, CardDescription, CardTitle} from '@/components/ui/card';
import {Input} from '@/components/ui/input';
import {Label} from '@/components/ui/label';
import Link from 'next/link';
import {useEffect, useRef, useState} from 'react';

export function ForgotPasswordForm({className, ...props}: React.ComponentPropsWithoutRef<'div'>) {
  const [email, setEmail] = useState('');
  const successHeading = useRef<HTMLHeadingElement>(null);
  const mutation = useMutation({
    gcTime: 0,
    mutationFn: async () => {
      const input = emailSchema.safeParse(email);
      if (!input.success) throw new Error('Enter a valid email address.');
      const {error} = await getBrowserClient().auth.resetPasswordForEmail(input.data, {
        redirectTo: `${window.location.origin}/auth/update-password`,
      });
      if (error) throw error;
    },
  });
  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    mutation.mutate();
  };
  useEffect(() => {
    if (mutation.isSuccess) successHeading.current?.focus();
  }, [mutation.isSuccess]);

  return (
    <div className={cn('flex flex-col gap-6', className)} {...props}>
      {mutation.isSuccess ? (
        <Card>
          <AccountHeader>
            <CardTitle className="text-2xl">
              <h1 ref={successHeading} tabIndex={-1}>Check your email</h1>
            </CardTitle>
            <CardDescription>Password reset instructions sent</CardDescription>
          </AccountHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground">
              If you registered using your email and password, you will receive a password reset
              email.
            </p>
          </CardContent>
        </Card>
      ) : (
        <Card>
          <AccountHeader>
            <CardTitle className="text-2xl"><h1>Reset your password</h1></CardTitle>
            <CardDescription>
              Type in your email and we&apos;ll send you a link to reset your password
            </CardDescription>
          </AccountHeader>
          <CardContent>
            <form onSubmit={handleSubmit}>
              <div className="flex flex-col gap-6">
                <div className="grid gap-2">
                  <Label htmlFor="email">Email</Label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    placeholder="m@example.com"
                    required
                    value={email}
                    onChange={e => setEmail(e.target.value)}
                  />
                </div>
                <div>
                  <div role="alert">
                    {mutation.error && (
                      <p className="mb-3 text-sm text-destructive">{mutation.error.message}</p>
                    )}
                  </div>
                  <Button type="submit" className="w-full" disabled={mutation.isPending}>
                    {mutation.isPending ? 'Sending...' : 'Send reset email'}
                  </Button>
                </div>
              </div>
              <div className="mt-4 text-center text-sm">
                Already have an account?{' '}
                <Link href="/auth/login" className="underline underline-offset-4">
                  Login
                </Link>
              </div>
            </form>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
