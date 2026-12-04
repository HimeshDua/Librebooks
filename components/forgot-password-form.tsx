'use client';

import {useMutation} from '@tanstack/react-query';
import {emailSchema} from '@/lib/auth/schema';
import {cn} from '@/lib/utils';
import {getBrowserClient} from '@/lib/supabase/client';
import {Button} from '@/components/ui/button';
import {Card, CardContent, CardDescription, CardHeader, CardTitle} from '@/components/ui/card';
import {Input} from '@/components/ui/input';
import {Label} from '@/components/ui/label';
import Link from 'next/link';
import {useState} from 'react';

export function ForgotPasswordForm({className, ...props}: React.ComponentPropsWithoutRef<'div'>) {
  const [email, setEmail] = useState('');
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

  return (
    <div className={cn('flex flex-col gap-6', className)} {...props}>
      {mutation.isSuccess ? (
        <Card>
          <CardHeader>
            <CardTitle className="text-2xl">Check Your Email</CardTitle>
            <CardDescription>Password reset instructions sent</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground">
              If you registered using your email and password, you will receive a password reset
              email.
            </p>
          </CardContent>
        </Card>
      ) : (
        <Card>
          <CardHeader>
            <CardTitle className="text-2xl">Reset Your Password</CardTitle>
            <CardDescription>
              Type in your email and we&apos;ll send you a link to reset your password
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit}>
              <div className="flex flex-col gap-6">
                <div className="grid gap-2">
                  <Label htmlFor="email">Email</Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="m@example.com"
                    required
                    value={email}
                    onChange={e => setEmail(e.target.value)}
                  />
                </div>
                {mutation.error && <p className="text-sm text-red-500">{mutation.error.message}</p>}
                <Button type="submit" className="w-full" disabled={mutation.isPending}>
                  {mutation.isPending ? 'Sending...' : 'Send reset email'}
                </Button>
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
