"use client";

import Link from "next/link";
import { useEffect } from "react";
import { Monogram } from "@/components/Monogram";
import { mailHref, site, telHref } from "@/lib/site";

// Shown if a page fails unexpectedly. The header, footer, and call bar stay
// in place, and Michelle's number is right here.
export default function PageError({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="mx-auto w-full max-w-6xl px-5 py-20 text-center sm:px-8 sm:py-28">
      <Monogram className="mx-auto h-16 w-auto text-navy" />
      <p className="eyebrow mt-8">Something went wrong</p>
      <h1 className="mx-auto mt-3 max-w-2xl text-[2.6rem] sm:text-5xl">This page didn&rsquo;t load properly.</h1>
      <span aria-hidden className="mx-auto mt-7 block h-px w-14 bg-brass" />
      <p className="mx-auto mt-7 max-w-xl text-lg text-ink/90">
        It is a problem on our side, not yours. Try once more, or reach Michelle directly at{" "}
        <a href={telHref} className="link font-semibold whitespace-nowrap">
          {site.phone}
        </a>
        .
      </p>
      <p className="mx-auto mt-3 max-w-xl text-lg">
        <a href={mailHref} className="link">
          {site.email}
        </a>
      </p>
      <div className="mt-10 flex flex-wrap justify-center gap-3">
        <button
          type="button"
          onClick={reset}
          className="inline-flex min-h-12 items-center bg-navy px-7 font-semibold tracking-wide text-salt transition-colors hover:bg-[#13304d]"
        >
          Try again
        </button>
        <Link href="/" className="inline-flex min-h-12 items-center border border-navy px-7 font-semibold text-navy hover:bg-navy hover:text-salt">
          Back to home
        </Link>
      </div>
    </div>
  );
}
