import {StatusLink, StatusPage} from '@/components/status-page';

export default function Page() {
  return (
    <StatusPage
      label="Account"
      title="Check your email"
      description={
        <>
          Open the confirmation link in your email to finish creating your account.{' '}
          <a
            href="https://mail.google.com"
            target="_blank"
            rel="noreferrer"
            className="underline underline-offset-2 hover:text-primary"
          >
            Open Gmail
          </a>
        </>
      }
    >
      <StatusLink href="/auth/login">Go to login</StatusLink>
    </StatusPage>
  );
}
