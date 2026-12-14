import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Page Not Found",
  description: "The requested page could not be found on Faizan Pathan's portfolio.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function NotFound() {
  return (
    <main className="min-h-screen w-full bg-[#050505] text-[#f5f5f5] flex flex-col items-center justify-center px-6 text-center">
      <span className="font-mono text-xs uppercase tracking-[0.3em] text-[#888888] mb-4">
        Error 404
      </span>
      <h1 className="font-display text-5xl sm:text-7xl font-black uppercase tracking-tight mb-4">
        Page Not Found
      </h1>
      <p className="max-w-md text-sm text-[#888888] mb-8 leading-relaxed">
        The page you are looking for does not exist or has been moved. Return to
        Faizan Pathan&apos;s Full Stack Developer portfolio.
      </p>
      <Link
        href="/"
        className="inline-flex items-center px-6 py-3 rounded-full text-xs font-mono uppercase tracking-widest border border-white/20 text-[#f5f5f5] hover:bg-white hover:text-black transition-colors"
      >
        Back to Portfolio
      </Link>
    </main>
  );
}
