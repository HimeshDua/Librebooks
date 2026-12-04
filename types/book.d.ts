import type {z} from 'zod';
import type {bookDetailSchema} from '@/lib/library/books/detail-schema';

export type Book = z.output<typeof bookDetailSchema>;
