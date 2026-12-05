'use client';

import Link from 'next/link';
import {useActionState, useState, type ReactNode} from 'react';
import {useFormStatus} from 'react-dom';
import {BrandLogo} from '@/components/brand-logo';
import {ThemeToggleButton} from '@/components/essentials/toggle-theme-button';
import {Pip} from '@/components/pip';
import {Button} from '@/components/ui/button';
import {Input} from '@/components/ui/input';
import {Label} from '@/components/ui/label';
import {login, loginWithGoogle} from '@/lib/auth/actions/login';
import {signup} from '@/lib/auth/actions/signup';
import styles from './account-form.module.css';

function Submit({children, google = false}: {children: ReactNode; google?: boolean}) {
  const {pending} = useFormStatus();
  return (
    <Button
      type="submit"
      variant={google ? 'outline' : 'default'}
      className="h-11 w-full"
      disabled={pending}
      aria-busy={pending}
    >
      {pending ? 'Please wait…' : children}
    </Button>
  );
}

export function AccountForm({mode}: {mode: 'login' | 'signup'}) {
  const creating = mode === 'signup';
  const [state, action] = useActionState(creating ? signup : login, {});
  const [visible, setVisible] = useState(false);
  const [email, setEmail] = useState('');
  const passwordId = mode + '-password';

  return (
    <section className={styles.page} aria-labelledby="account-title">
      <div className={styles.desk}>
        <Pip size={144} />
      </div>
      <div className={styles.panel}>
        <div className="flex items-center justify-between px-6 py-5 sm:px-9">
          <Link href="/" className="flex items-center gap-2 text-xl font-bold tracking-tight">
            <BrandLogo />
            Readhanded
          </Link>
          <ThemeToggleButton />
        </div>
        <div className={styles.body}>
          <h1 id="account-title">{creating ? 'Create your account' : 'Welcome back'}</h1>
          <p className="mt-2 mb-6 text-center text-pretty text-muted-foreground">
            {creating ? 'Save your favorites and download books for free.' : 'Log in to your Readhanded library.'}
          </p>
          <form action={action} className="grid gap-5">
            <div className="grid gap-2">
              <Label htmlFor={mode + '-email'}>Email</Label>
              <Input
                id={mode + '-email'}
                name="email"
                type="email"
                autoComplete="username"
                aria-describedby="account-error"
                required
                placeholder="you@example.com"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
              />
            </div>
            <div className="grid gap-2">
              <div className="flex items-center justify-between">
                <Label htmlFor={passwordId}>Password</Label>
                {!creating && <Link href="/auth/forgot-password">Forgot password?</Link>}
              </div>
              <div className="relative">
                <Input
                  id={passwordId}
                  name="password"
                  type={visible ? 'text' : 'password'}
                  required
                  autoComplete={creating ? 'new-password' : 'current-password'}
                  minLength={creating ? 6 : undefined}
                  aria-describedby={creating ? 'signup-password-hint account-error' : 'account-error'}
                  placeholder={creating ? 'Choose a password' : 'Enter your password'}
                  className="pr-12"
                />
                <button
                  type="button"
                  aria-label={visible ? 'Hide password' : 'Show password'}
                  onClick={() => setVisible((value) => !value)}
                  className="absolute inset-y-0 right-0 grid w-11 place-items-center rounded-full text-muted-foreground hover:text-foreground focus-visible:outline-2 focus-visible:outline-primary"
                >
                  <svg
                    width="19"
                    height="19"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.7"
                    aria-hidden="true"
                  >
                    <path d="M2 12Q12 -3 22 12Q12 27 2 12Z" />
                    <circle cx="12" cy="12" r="3" />
                    {visible && <path d="M3 3l18 18" />}
                  </svg>
                </button>
              </div>
              {creating && (
                <p id="signup-password-hint" className="text-xs text-muted-foreground">
                  Use at least 6 characters.
                </p>
              )}
            </div>
            <div>
              <p id="account-error" role="alert" className="text-destructive [&:not(:empty)]:mb-3">
                {state.error}
              </p>
              <Submit>{creating ? 'Create account' : 'Log in'}</Submit>
            </div>
          </form>
          <div className="my-4 flex items-center gap-3 text-xs text-muted-foreground before:h-px before:flex-1 before:bg-border after:h-px after:flex-1 after:bg-border">
            or
          </div>
          <form action={loginWithGoogle}>
            <Submit google>
              <svg className="size-[19px]" viewBox="0 0 24 24" aria-hidden="true">
                <path
                  fill="#4285F4"
                  d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.56c2.08-1.92 3.28-4.74 3.28-8.1Z"
                />
                <path
                  fill="#34A853"
                  d="M12 23c2.97 0 5.46-.98 7.28-2.65l-3.56-2.77c-.99.66-2.25 1.06-3.72 1.06-2.87 0-5.3-1.94-6.17-4.55H2.15v2.85A11 11 0 0 0 12 23Z"
                />
                <path fill="#FBBC05" d="M5.83 14.09a6.6 6.6 0 0 1 0-4.18V7.06H2.15a11 11 0 0 0 0 9.88Z" />
                <path
                  fill="#EA4335"
                  d="M12 5.36c1.62 0 3.06.56 4.2 1.64l3.15-3.15A10.56 10.56 0 0 0 12 1 11 11 0 0 0 2.15 7.06l3.68 2.85C6.7 7.3 9.13 5.36 12 5.36Z"
                />
              </svg>
              Continue with Google
            </Submit>
          </form>
          <p className="mt-6 text-center text-muted-foreground">
            {creating ? 'Already have an account?' : 'New to Readhanded?'}{' '}
            <Link href={creating ? '/auth/login' : '/auth/sign-up'}>{creating ? 'Log in' : 'Create an account'}</Link>
          </p>
        </div>
      </div>
    </section>
  );
}
