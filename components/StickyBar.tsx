import Link from "next/link";
import { Monogram } from "./Monogram";
import { site, telHref } from "@/lib/site";

// Computers only: a slim bar that slides in once the header has scrolled
// away, so Michelle's name and number stay within reach. Driven by CSS
// scroll animation (see .sticky-bar in globals.css); where the browser has
// none, the bar simply never shows. Phones use the call bar instead.
export function StickyBar() {
  return (
    <nav aria-label="Michelle Lawton, quick contact" className="sticky-bar fixed inset-x-0 top-0 z-40 hidden border-b border-brass bg-navy text-salt md:block print:hidden">
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between gap-6 px-8 py-2.5">
        <Link href="/" className="flex items-center gap-3" aria-label={`${site.name}, home`}>
          <Monogram className="h-8 w-auto text-brass" />
          <span className="font-serif text-[1.2rem] leading-none tracking-[0.1em] uppercase">{site.name}</span>
        </Link>
        <div className="flex items-center gap-6">
          <a href={telHref} className="font-semibold tracking-wide text-salt hover:underline">
            {site.phone}
          </a>
          <Link
            href="/contact"
            className="inline-flex min-h-10 items-center border border-brass px-4 font-semibold text-salt transition-colors hover:bg-salt hover:text-navy"
          >
            Talk with Michelle
          </Link>
        </div>
      </div>
    </nav>
  );
}
