import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center gap-6 px-4 text-center">
      <h1 className="text-6xl font-bold tracking-tight">404</h1>
      <p className="text-lg text-muted-foreground">
        This link doesn&apos;t exist.
      </p>
      <Button asChild variant="brand" size="lg">
        <Link href="/">Shorten a URL</Link>
      </Button>
    </div>
  );
}
