import Link from "next/link";

export default function NotFound() {
  return (
    <main className="mx-auto flex min-h-[70vh] w-full max-w-4xl flex-col items-center justify-center px-6 text-center">
      <p className="text-xs uppercase tracking-[0.25em] text-[#fdba74]">404</p>
      <h1 className="mt-3 text-4xl font-semibold text-white">Page not found</h1>
      <p className="mt-4 max-w-xl text-sm leading-7 text-white/70">
        The page you are looking for does not exist yet. Explore the portfolio homepage to navigate active sections.
      </p>
      <Link href="/" className="mt-6 rounded-full bg-[#f97316] px-5 py-3 text-sm font-semibold text-black hover:bg-[#fb923c]">
        Back to home
      </Link>
    </main>
  );
}
