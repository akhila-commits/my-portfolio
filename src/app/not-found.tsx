import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-bg px-5 text-center text-fg">
      <p className="eyebrow mb-3">404 / Not Found</p>
      <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl">Page not found</h1>
      <p className="mt-3 max-w-md text-sm text-muted sm:text-base">
        The page you are looking for does not exist or has been moved.
      </p>
      <Link href="/" className="btn-primary mt-8">
        Back to Home
      </Link>
    </main>
  );
}
