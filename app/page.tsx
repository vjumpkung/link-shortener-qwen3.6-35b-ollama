import { ShortenForm } from "@/components/shorten-form";

export default function HomePage() {
  return (
    <main className="flex min-h-screen items-center justify-center px-4 py-12">
      <div className="w-full max-w-lg">
        <div className="mb-8 text-center">
          <h1 className="text-3xl font-bold tracking-tight text-brand sm:text-4xl">
            🔗 Link Shortener
          </h1>
          <p className="mt-2 text-muted-foreground/80">
            Paste your URL and get a shareable short link — instantly, no account needed.
          </p>
        </div>

        <ShortenForm />
      </div>
    </main>
  );
}
