import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex min-h-screen items-center justify-center px-4">
      <div className="text-center">
        <p className="text-7xl font-bold text-brand">404</p>
        <h1 className="mt-4 text-2xl font-semibold">Link not found</h1>
        <p className="mt-2 text-muted-foreground">
          The short link you&apos;re looking for doesn&apos;t exist or was removed.
        </p>
        <Link
          href="/"
          className="mt-6 inline-flex h-10 items-center justify-center rounded-md bg-brand px-6 text-sm font-medium text-brand-foreground shadow transition-colors hover:bg-brand/90 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring/50"
        >
          Go home
        </Link>
      </div>
    </main>
  );
}
