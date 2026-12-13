import Link from 'next/link';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Page not found',
  robots: { index: false },
};

export default function NotFound() {
  return (
    <main
      id="main"
      tabIndex={-1}
      className="flex min-h-screen flex-col items-center justify-center gap-4 bg-page px-6 text-center outline-none"
    >
      <p className="text-[14px] text-muted">404</p>
      <h1 className="text-[28px] font-medium tracking-[-0.01em] text-primary">
        This page doesn&apos;t exist
      </h1>
      <Link
        href="/"
        className="inline-flex h-10 items-center rounded-full border border-border-strong px-5 text-[14px] font-medium text-primary transition-colors hover:bg-surface"
      >
        Back to home
      </Link>
    </main>
  );
}
