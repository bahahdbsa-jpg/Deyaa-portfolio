import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-navy px-4 text-center">
      <h1 className="font-display text-6xl font-bold text-mint">404</h1>
      <p className="mt-4 text-xl text-white/70">Case not found</p>
      <Link
        href="/"
        className="mt-8 rounded-xl bg-gradient-to-r from-cyan to-mint px-6 py-3 font-medium text-navy transition-all hover:shadow-[0_0_30px_rgba(93,248,216,0.4)]"
      >
        Back to Portfolio
      </Link>
    </div>
  );
}
