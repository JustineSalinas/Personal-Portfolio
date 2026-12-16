'use client';

import { useEffect } from 'react';
import Link from 'next/link';

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <main
      id="main"
      tabIndex={-1}
      className="flex min-h-screen flex-col items-center justify-center gap-4 bg-page px-6 text-center outline-none"
    >
      <h1 className="text-[28px] font-medium tracking-[-0.01em] text-primary">
        Something went wrong
      </h1>
      <p className="max-w-sm text-[15px] text-secondary">
        The page failed to load. Try again, or head back to the home page.
      </p>
      <div className="flex gap-2">
        <button
          type="button"
          onClick={reset}
          className="inline-flex h-10 items-center rounded-full bg-primary px-5 text-[14px] font-medium text-background"
        >
          Try again
        </button>
        <Link
          href="/"
          className="inline-flex h-10 items-center rounded-full border border-border-strong px-5 text-[14px] font-medium text-primary transition-colors hover:bg-surface"
        >
          Home
        </Link>
      </div>
    </main>
  );
}
