'use client';

import * as React from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { createLink, type ActionState } from '@/app/actions';
import { useActionState } from 'react';

const initialState: ActionState = { success: false, error: {} };

export function ShortenForm() {
  const [state, formAction, isPending] = useActionState(createLink, initialState);
  const [customSlugOpen, setCustomSlugOpen] = React.useState(false);
  // Track whether the form was ever submitted — prevents showing the generic
  // error alert on the very first render where success=false is default.
  const [submitted, setSubmitted] = React.useState(false);

  // Ref-based input value — survives form submission
  const urlRef = React.useRef<HTMLInputElement>(null);
  const slugRef = React.useRef<HTMLInputElement>(null);

  // Client-side URL tracking
  const [clientUrl, setClientUrl] = React.useState('');

  const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL ?? 'http://localhost:3000';

  const shortUrl =
    state.success && state.slug
      ? `${BASE_URL}/${state.slug}`
      : '';

  const urlErrors = state.error?.url;
  const slugErrors = state.error?.slug;

  const handleUrlChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setClientUrl(e.target.value);
  };

  const handleSlugChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (slugRef.current) slugRef.current.value = e.target.value;
  };

  return (
    <div className="space-y-4" role="form" aria-label="Link shortener form">
      <Card className="border-border/60 bg-card text-card-foreground shadow-lg">
        <CardHeader>
          <CardTitle className="text-lg">Shorten a link</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={() => setSubmitted(true)} action={formAction} className="space-y-4" noValidate>
            {/* URL field */}
            <div>
              <label htmlFor="url" className="mb-1.5 block text-sm font-medium text-muted-foreground">
                URL
              </label>
              <Input
                id="url"
                name="url"
                ref={urlRef}
                placeholder="https://example.com/your-long-url"
                type="url"
                className="h-11"
                required
                aria-invalid={urlErrors?.length ? 'true' : undefined}
                aria-describedby={urlErrors?.length ? 'url-error' : undefined}
                onChange={handleUrlChange}
              />
              {urlErrors?.length && (
                <p id="url-error" className="mt-1 text-xs text-destructive" role="alert">
                  {urlErrors[0]}
                </p>
              )}
            </div>

            {/* Customize slug toggle */}
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setCustomSlugOpen((o) => !o)}
                className="text-sm text-muted-foreground underline-offset-4 hover:text-brand hover:underline focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring/50"
                aria-expanded={customSlugOpen}
              >
                {customSlugOpen ? 'Hide custom slug' : 'Customize slug'}
              </button>

              {customSlugOpen && (
                <div className="relative flex-1">
                  <Input
                    id="slug"
                    name="slug"
                    ref={slugRef}
                    placeholder="my-link"
                    maxLength={20}
                    className="h-11 pr-8"
                    aria-invalid={slugErrors?.length ? 'true' : undefined}
                    aria-describedby={slugErrors?.length ? 'slug-error' : undefined}
                    onChange={handleSlugChange}
                  />
                  {slugErrors?.length && (
                    <p id="slug-error" className="absolute right-1 top-[7px] text-xs text-destructive" role="alert">
                      {slugErrors[0]}
                    </p>
                  )}
                </div>
              )}
            </div>

            {/* Submit */}
            <Button
              type="submit"
              className="w-full h-11 text-base"
              disabled={isPending}
            >
              {isPending ? 'Shortening…' : 'Shorten ↗'}
            </Button>
          </form>
        </CardContent>
      </Card>

      {/* Generic error alert (validation passed but something failed) */}
      {submitted && !state.success && !urlErrors?.length && !slugErrors?.length && (
        <Alert variant="destructive" role="alert">
          <AlertDescription>
            Something went wrong. Please try again.
          </AlertDescription>
        </Alert>
      )}

      {/* Success result */}
      {state.success && <ResultCard url={shortUrl} />}
    </div>
  );
}

/* ── ResultCard ───────────────────────────────── */

interface ResultCardProps {
  url: string;
}

function ResultCard({ url }: ResultCardProps) {
  const [copied, setCopied] = React.useState(false);

  const handleCopy = React.useCallback(async () => {
    await navigator.clipboard.writeText(url);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }, [url]);

  return (
    <Card className="border-brand/20 bg-brand/5 text-brand">
      <CardHeader className="pb-3">
        <CardTitle className="text-base font-medium">Your shortened link</CardTitle>
      </CardHeader>
      <CardContent className="flex items-center gap-3">
        <code className="min-w-0 flex-1 truncate text-sm font-mono">{url}</code>
        <Button
          variant="outline"
          onClick={handleCopy}
          className="shrink-0 border-brand/30 text-brand hover:bg-brand/10"
          aria-label={copied ? 'Copied' : 'Copy link'}
        >
          {copied ? '✓' : 'Copy'}
        </Button>
      </CardContent>
    </Card>
  );
}
