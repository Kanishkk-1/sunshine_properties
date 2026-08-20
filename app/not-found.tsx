import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex min-h-[100svh] flex-col items-center justify-center px-6 text-center">
      <p className="text-xs uppercase tracking-widest2 text-gold-300">404</p>
      <h1 className="mt-4 font-serif text-5xl text-ivory sm:text-6xl">
        This space has been leased.
      </h1>
      <p className="mt-4 max-w-md text-ivory/60">
        The page you were looking for isn&apos;t here, but your next East Pune
        commercial address might be just a scroll away.
      </p>
      <Link
        href="/"
        className="mt-8 rounded-full bg-gold-sheen px-8 py-3.5 text-sm font-semibold text-charcoal-950"
      >
        Back to Sunshine Properties
      </Link>
    </main>
  );
}
