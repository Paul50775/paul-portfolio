"use client";

import { useEffect } from "react";
import { Button } from "@/components/ui/button";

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
    <div className="flex min-h-[100dvh] flex-col items-center justify-center gap-4 bg-background px-6 text-center">
      <p className="font-mono text-xs uppercase tracking-[0.18em] text-accent">
        Error
      </p>
      <h1 className="font-display text-2xl font-semibold text-foreground">
        Something went wrong.
      </h1>
      <p className="max-w-sm text-sm text-foreground-muted">
        An unexpected error occurred while loading this page. You can try
        again, or head back home.
      </p>
      <div className="mt-2 flex gap-3">
        <Button onClick={reset}>Try again</Button>
        <Button href="/" variant="secondary">
          Back home
        </Button>
      </div>
    </div>
  );
}
