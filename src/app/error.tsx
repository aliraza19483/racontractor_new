"use client";

import { useEffect } from "react";
import Link from "next/link";
import { RotateCcw } from "lucide-react";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("Page error boundary caught:", error);
  }, [error]);

  return (
    <section className="min-h-[70vh] flex items-center justify-center bg-[var(--color-white)] px-6 py-28">
      <div className="max-w-md text-center">
        <span className="inline-block text-xs font-semibold uppercase tracking-[0.2em] text-[var(--color-gold-dark)] mb-3">
          Something went wrong
        </span>
        <h1 className="text-3xl font-[family-name:var(--font-playfair)] text-[var(--color-navy)] mb-4">
          Unable to load this section
        </h1>
        <p className="text-sm text-[var(--color-gray-medium)] mb-8 leading-relaxed">
          A temporary error occurred while loading the page. Please try again or return to the homepage.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-4">
          <button
            type="button"
            onClick={() => reset()}
            className="btn-luxury btn-gold"
          >
            <RotateCcw className="w-4 h-4" />
            Try Again
          </button>
          <Link href="/" className="btn-luxury btn-outline-dark">
            Go to Home
          </Link>
        </div>
      </div>
    </section>
  );
}
