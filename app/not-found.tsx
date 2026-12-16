import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="flex min-h-[100dvh] flex-col items-center justify-center gap-4 bg-background px-6 text-center">
      <p className="font-display text-5xl font-semibold text-foreground">
        404
      </p>
      <h1 className="font-display text-xl font-semibold text-foreground">
        Page not found.
      </h1>
      <p className="max-w-sm text-sm text-foreground-muted">
        The page you&apos;re looking for doesn&apos;t exist or has moved.
      </p>
      <Button href="/" className="mt-2">
        Back home
      </Button>
    </div>
  );
}
