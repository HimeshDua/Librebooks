'use client';

import {useMutation} from '@tanstack/react-query';
import {passwordSchema} from '@/lib/auth/schema';
import {cn} from '@/lib/utils';
import {getBrowserClient} from '@/lib/supabase/client';
import {Button} from '@/components/ui/button';
import {Card, CardContent, CardDescription, CardHeader, CardTitle} from '@/components/ui/card';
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
        <CardHeader>
          <CardTitle className="text-2xl">Reset Your Password</CardTitle>
          <CardDescription>Please enter your new password below.</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit}>
            <div className="flex flex-col gap-6">
              <div className="grid gap-2">
                <Label htmlFor="password">New password</Label>
                <Input
                  id="password"
                  type="password"
                  placeholder="New password"
                  required
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                />
              </div>
              {mutation.error && <p className="text-sm text-red-500">{mutation.error.message}</p>}
              <Button type="submit" className="w-full" disabled={mutation.isPending}>
                {mutation.isPending ? 'Saving...' : 'Save new password'}
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
