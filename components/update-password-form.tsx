'use client';

import {AccountHeader} from '@/components/auth/account-header';
import {useMutation} from '@tanstack/react-query';
import {passwordSchema} from '@/lib/auth/schema';
import {cn} from '@/lib/utils';
import {getBrowserClient} from '@/lib/supabase/client';
import {Button} from '@/components/ui/button';
import {Card, CardContent, CardDescription, CardTitle} from '@/components/ui/card';
import {Input} from '@/components/ui/input';
import {Label} from '@/components/ui/label';
import {useRouter} from 'next/navigation';
import {useState} from 'react';

export function UpdatePasswordForm({className, ...props}: React.ComponentPropsWithoutRef<'div'>) {
  const [password, setPassword] = useState('');
  const router = useRouter();
  const mutation = useMutation({
    gcTime: 0,
    mutationFn: async () => {
      const input = passwordSchema.safeParse(password);
      if (!input.success) throw new Error('Enter your new password.');
      const {error} = await getBrowserClient().auth.updateUser({password: input.data});
      if (error) throw error;
    },
    onSuccess: () => router.push('/book/favorites'),
  });
  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    mutation.mutate();
  };

  return (
    <div className={cn('flex flex-col gap-6', className)} {...props}>
      <Card>
        <AccountHeader>
          <CardTitle className="text-2xl"><h1>Reset your password</h1></CardTitle>
          <CardDescription>Please enter your new password below.</CardDescription>
        </AccountHeader>
        <CardContent>
          <form onSubmit={handleSubmit}>
            <div className="flex flex-col gap-6">
              <div className="grid gap-2">
                <Label htmlFor="password">New password</Label>
                <Input
                  id="password"
                  name="password"
                  type="password"
                  autoComplete="new-password"
                  required
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                />
              </div>
              <div>
                <div role="alert">
                  {mutation.error && (
                    <p className="mb-3 text-sm text-destructive">{mutation.error.message}</p>
                  )}
                </div>
                <Button type="submit" className="w-full" disabled={mutation.isPending}>
                  {mutation.isPending ? 'Saving...' : 'Save new password'}
                </Button>
              </div>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
