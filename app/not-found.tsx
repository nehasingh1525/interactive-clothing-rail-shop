import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-background px-6 text-center text-foreground">
      <p className="font-mono text-xs uppercase tracking-[0.25em] text-muted-foreground">
        404 · Not Found
      </p>
      <h1 className="mt-3 text-3xl font-semibold tracking-tight">
        This garment isn&apos;t on the rail.
      </h1>
      <p className="mt-2 max-w-md text-sm text-muted-foreground">
        The page you&apos;re looking for may have moved or been archived.
      </p>
      <Link
        href="/"
        className="mt-6 rounded-full bg-foreground px-6 py-2.5 text-sm font-medium text-background"
      >
        Return to Atelier Rail
      </Link>
    </main>
  );
}
