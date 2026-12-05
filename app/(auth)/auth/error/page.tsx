import {StatusLink, StatusPage} from '@/components/status-page';

export default async function ErrorPage({searchParams}: {
  searchParams: Promise<{reason?: string | string[]}>;
}) {
  const {reason} = await searchParams;
  const invalidLink = reason === 'confirmation';

  return (
    <StatusPage
      label="Account"
      title={invalidLink ? 'This email link could not be used' : 'Couldn’t finish signing you in'}
      description={
        invalidLink
          ? 'Open the newest link in your email. If you were resetting your password, you can request a new link.'
          : 'Go back to log in and try again.'
      }
    >
      <StatusLink href="/auth/login">Go to login</StatusLink>
      {invalidLink && (
        <StatusLink href="/auth/forgot-password" secondary>Reset password</StatusLink>
      )}
    </StatusPage>
  );
}
