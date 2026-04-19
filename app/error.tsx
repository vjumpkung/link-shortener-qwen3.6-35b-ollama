"use client";

import { useEffect, useRef, useCallback } from "react";

const ErrorPage: React.FC<{
  error: Error & { digest?: string };
  reset: () => void;
}> = ({ error, reset }) => {
  const hasLogged = useRef(false);

  useEffect(() => {
    if (!hasLogged.current) {
      hasLogged.current = true;
      console.error(error);
    }
  }, [error]);

  const handleReset = useCallback(() => {
    reset();
  }, [reset]);

  return (
    <main className="flex min-h-screen items-center justify-center px-4">
      <div className="text-center">
        <p className="text-7xl font-bold text-brand">500</p>
        <h1 className="mt-4 text-2xl font-semibold">Something went wrong</h1>
        <p className="mt-2 text-muted-foreground">
          An unexpected error occurred. Please try again.
        </p>
        <button
          type="button"
          onClick={handleReset}
          className="mt-6 inline-flex h-10 items-center justify-center rounded-md bg-brand px-6 text-sm font-medium text-brand-foreground transition-colors hover:bg-brand/90 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring/50"
        >
          Try again
        </button>
        {error.digest && (
          <p className="mt-8 text-xs text-muted-foreground font-mono">{error.digest}</p>
        )}
      </div>
    </main>
  );
};

export default ErrorPage;
