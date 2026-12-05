import type {NextConfig} from 'next';
import {BOOK_COVER_REMOTE_PATTERNS} from './lib/library/books/cover';

const nextConfig: NextConfig = {
  images: {
    remotePatterns: BOOK_COVER_REMOTE_PATTERNS,
  },
};

export default nextConfig;
