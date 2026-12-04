import {z} from 'zod';

export const emailSchema = z.string().trim().pipe(z.email('Enter a valid email address.'));
export const passwordSchema = z.string().min(1, 'Enter your password.');
export const credentialsSchema = z.object({email: emailSchema, password: passwordSchema});

export function readCredentials(form: FormData) {
  return credentialsSchema.safeParse({email: form.get('email'), password: form.get('password')});
}
