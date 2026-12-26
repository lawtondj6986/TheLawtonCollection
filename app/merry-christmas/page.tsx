import Image from "next/image";
import Link from "next/link";
import { Monogram } from "@/components/Monogram";
import { PrintButton } from "@/components/PrintButton";
import { pageMeta } from "@/lib/metadata";
import { site } from "@/lib/site";

// A private page for Michelle: the gift, and a short tour of her website.
// It is not linked from anywhere, not in the sitemap, and hidden from
// search engines. Delete this folder to remove it.
export const metadata = pageMeta({
  title: "Merry Christmas",
  description: "A Christmas present for Michelle Lawton.",
  path: "/merry-christmas",
  noIndex: true,
});

const stops = [
  {
    href: "/",
    name: "Your front door",
    body: "Your name, your card, and both shores side by side. Nothing loud. It looks like you.",
    link: "See the home page",
  },
  {
    href: "/cape-cod",
    name: "The towns you work",
    body: "Falmouth and the Upper Cape, then Easton and Greater Brockton. Each town has a little history and its real numbers: what homes sell for and how long they take.",
    link: "Walk through Cape Cod",
  },
  {
    href: "/market-report",
    name: "The market, in plain numbers",
    body: "This week’s mortgage rates and what they cost each month, with prices for the Cape and the South Shore. Every number says where it came from.",
    link: "Read the market update",
  },
  {
    href: "/home-value",
    name: "What is my home worth?",
    body: "No computer guess. It asks for a conversation with you, because that is how you do it.",
    link: "See the home value page",
  },
  {
    href: "/tools",
    name: "Four calculators",
    body: "Monthly payment, what a buyer can afford, what a seller keeps, and two- and three-families. People can send you their numbers with one tap.",
    link: "Try the calculators",
  },
  {
    href: "/start",
    name: "Help before they ever call",
    body: "Three quick questions that point people the right way, checklists they can print, and a glossary of the words that confuse everyone.",
    link: "Answer the three questions",
  },
  {
    href: "/about",
    name: "Your story",
    body: "Who you are, where you come from, and how you work, told the way you would tell it.",
    link: "Read your page",
  },
  {
    href: "/accessibility",
    name: "Bigger letters",
    body: "You asked for larger fonts. The whole site is set larger, and every page has a text size button for anyone who wants more.",
    link: "Try the text size buttons",
  },
];

export default function MerryChristmasPage() {
  return (
    <main id="main" className="flex-1 bg-navy text-salt print:bg-white print:text-ink">
      <section className="relative flex min-h-dvh flex-col items-center justify-center overflow-hidden px-8 py-14 text-center sm:py-20 print:min-h-0 print:py-10">
        <Monogram className="pointer-events-none absolute -right-24 -bottom-28 hidden h-[34rem] w-auto text-salt/[0.04] md:block print:hidden" />
        <span aria-hidden className="pointer-events-none absolute inset-4 border border-brass/40 sm:inset-7 print:hidden" />

        <Monogram className="unveil h-20 w-auto text-brass sm:h-32 print:text-navy" title="The Lawton Collection" />
        <span aria-hidden className="unveil mt-7 block h-px w-16 bg-brass [animation-delay:0.5s]" />
        <p className="unveil mt-7 text-[0.82rem] font-semibold tracking-[0.28em] text-brass-light uppercase [animation-delay:0.9s] print:text-brass-deep">
          Christmas 2026
        </p>
        <h1 className="unveil mt-5 text-[3.2rem] leading-[1.05] text-salt [animation-delay:1.3s] sm:text-7xl print:text-navy">
          Merry Christmas, Mom.
        </h1>
        <p className="unveil mx-auto mt-6 max-w-xl font-serif text-[1.4rem] sm:mt-8 leading-snug text-salt/95 italic [animation-delay:2.1s] sm:text-[1.8rem] print:text-ink">
          This is yours. A website with your name on it, built the way you work: plain words, straight answers,
          and your phone number never more than a tap away.
        </p>
        <p className="unveil mt-7 text-lg text-brass-light [animation-delay:2.9s] print:text-ink">With love, from your son</p>

        <div className="unveil mt-8 flex flex-col sm:mt-12 items-center gap-4 [animation-delay:3.5s] print:hidden">
          <a
            href="#tour"
            className="inline-flex min-h-14 items-center border border-brass px-9 text-[0.95rem] font-semibold tracking-[0.18em] text-salt uppercase transition-colors hover:bg-salt hover:text-navy"
          >
            Take the tour
          </a>
        </div>

        {/* On paper this page becomes a card to tuck under the tree. */}
        <div className="mt-10 hidden flex-col items-center print:flex">
          <Image src="/brand/gift-qr.svg" alt="" width={190} height={190} unoptimized priority />
          <p className="mt-3 text-lg text-ink">Point your phone&rsquo;s camera here.</p>
          <p className="mt-1 text-base text-shingle-deep">{site.url.replace("https://", "")}</p>
        </div>
      </section>

      <section id="tour" aria-labelledby="tour-title" className="scroll-mt-6 bg-salt px-6 py-20 text-ink sm:py-28 print:hidden">
        <div className="mx-auto max-w-3xl">
          <p className="eyebrow">A short tour</p>
          <h2 id="tour-title" className="mt-3 text-[2.5rem] leading-tight sm:text-5xl">
            Eight things to look at first
          </h2>
          <p className="mt-5 max-w-2xl text-lg text-ink/90">
            Each one opens a page of your website. Come back here with the back button whenever you like.
          </p>

          <ol className="mt-12 border-t border-line">
            {stops.map((stop, index) => (
              <li key={stop.href} className="grid grid-cols-[2.6rem_minmax(0,1fr)] gap-x-4 border-b border-line py-8 sm:grid-cols-[4rem_minmax(0,1fr)]">
                <span aria-hidden className="font-serif text-[2.4rem] leading-none text-brass sm:text-[3rem]">
                  {index + 1}
                </span>
                <div>
                  <h3 className="text-[1.75rem] leading-tight sm:text-[2rem]">{stop.name}</h3>
                  <p className="mt-2 text-lg text-ink/90">{stop.body}</p>
                  <Link href={stop.href} className="link mt-4 inline-flex min-h-11 items-center font-semibold">
                    {stop.link}
                    <span aria-hidden className="arrow">→</span>
                  </Link>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section aria-labelledby="yours-title" className="px-6 py-20 text-center sm:py-28 print:hidden">
        <div className="mx-auto max-w-2xl">
          <Monogram className="mx-auto h-14 w-auto text-brass" />
          <h2 id="yours-title" className="mt-8 text-[2.4rem] leading-tight text-salt sm:text-5xl">
            It is yours to change.
          </h2>
          <p className="mt-6 text-lg text-salt/90">
            Every word, every photograph, every town. If something doesn&rsquo;t sound like you, say so and it gets
            changed. Nothing here is finished until you say it is.
          </p>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-x-6 gap-y-4">
            <Link
              href="/"
              className="inline-flex min-h-14 items-center bg-salt px-9 text-[0.95rem] font-semibold tracking-[0.18em] text-navy uppercase transition-colors hover:bg-white"
            >
              Open your website
            </Link>
            <PrintButton label="Print this as a card" tone="dark" />
          </div>
          <p className="mt-12 text-base text-salt/70">
            {site.name} · {site.brand}
          </p>
        </div>
      </section>
    </main>
  );
}
