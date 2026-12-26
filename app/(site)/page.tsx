import Image from "next/image";
import Link from "next/link";
import { Container, ButtonLink, Rule } from "@/components/ui";
import { awards, designations } from "@/content/credentials";
import { Monogram } from "@/components/Monogram";
import { LcBadge } from "@/components/LcBadge";
import { ListingCard } from "@/components/Cards";
import { SubscribeForm } from "@/components/SubscribeForm";
import { images } from "@/content/images";
import { brockton, capeTowns, easton, southShoreTowns } from "@/content/places";
import { Headshot } from "@/components/Headshot";
import { getListings } from "@/lib/listings";
import { faq } from "@/content/faq";
import { market } from "@/content/market";
import { pageMeta } from "@/lib/metadata";
import { site, telHref } from "@/lib/site";

export const metadata = {
  ...pageMeta({
    title: "Cape Cod & the South Shore",
    description:
      "Michelle Lawton, CENTURY 21 North East, helps families buy and sell in Falmouth and the Upper Cape, and in Easton and Greater Brockton. Straight advice.",
    path: "/",
  }),
  title: { absolute: `${site.name} · Real Estate on Cape Cod & the South Shore` },
};

// Hero lockup on a navy panel. Michelle's notes: the name smaller ("big
// letters are a bit overwhelming"), the lines below it large and roomy.
function HeroLockup() {
  return (
    <div className="text-salt">
      <Monogram className="hidden h-14 w-auto text-brass md:block md:h-16" />
      <span aria-hidden className="mt-5 hidden h-px w-20 bg-brass/80 md:block" />
      <h1 className="md:mt-5 font-serif text-[1.85rem] leading-tight font-medium tracking-[0.08em] text-salt uppercase sm:text-[2.2rem] lg:text-[2.1rem] xl:text-[2.3rem]">
        {site.name}
      </h1>
      <p className="mt-3 font-serif text-[1.6rem] leading-snug italic sm:text-[1.8rem]">{site.brand}</p>
      <span aria-hidden className="mt-5 block h-px w-16 bg-brass/80" />
      <p className="mt-5 font-serif text-[1.45rem] leading-snug sm:text-[1.6rem]">Cape Cod and the South Shore</p>
      <p className="mt-2 font-serif text-[1.45rem] leading-snug text-brass-light italic sm:text-[1.6rem]">{site.line}</p>
      <Link
        href="/contact"
        className="mt-8 inline-flex min-h-12 items-center gap-3 border border-brass bg-transparent px-6 text-base font-semibold tracking-[0.12em] text-salt uppercase transition-colors hover:bg-salt hover:text-navy"
      >
        Talk with Michelle <span aria-hidden>→</span>
      </Link>
      <p className="mt-4">
        <a
          href={telHref}
          aria-label={`Call Michelle at ${site.phone}`}
          className="text-[1.15rem] font-semibold tracking-wide text-salt underline decoration-brass/80 underline-offset-4 select-text hover:decoration-salt"
        >
          {site.phone}
        </a>
      </p>
    </div>
  );
}

// The "Straight answers" section as FAQ data, so search engines can show
// the questions under Michelle's listing. Same text as on the page.
const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faq.map((item) => ({
    "@type": "Question",
    name: item.q,
    acceptedAnswer: { "@type": "Answer", text: item.a },
  })),
};

const usd = (n: number) => `$${n.toLocaleString("en-US")}`;

export default function HomePage() {
  const listings = getListings().slice(0, 2);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema).replace(/</g, "\\u003c") }}
      />
      {/* Hero. A navy panel with the lockup beside the photograph (after the
          social frame reference); on phones the photo sits above the panel. */}
      <section aria-label="Introduction" className="bg-navy">
        <div className="grid lg:min-h-[34rem] lg:grid-cols-2">
          <div className="order-2 flex items-center border-t border-brass/60 px-5 py-9 sm:px-8 sm:py-14 lg:order-1 lg:border-t-0 lg:border-r lg:px-14 xl:pl-[calc((100vw-72rem)/2+2rem)]">
            <HeroLockup />
          </div>
          <div className="relative order-1 aspect-[3/2] overflow-hidden lg:order-2 lg:aspect-auto">
            <Image
              src={images.hero.src}
              alt={images.hero.alt}
              fill
              preload
              fetchPriority="high"
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="settle object-cover object-[50%_55%]"
            />
            <span aria-hidden className="pointer-events-none absolute inset-3 border border-salt/35 sm:inset-4" />
            <LcBadge className="absolute right-6 bottom-6 w-14 sm:right-8 sm:bottom-8 sm:w-16" />
          </div>
        </div>
      </section>

      {/* Proof line and second action, at the fold. */}
      <section aria-label="About Michelle" className="border-b border-line bg-salt">
        <Container className="flex flex-col gap-4 py-6 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-[1.05rem] text-ink">
              <span className="tap font-semibold text-navy">{site.native}.</span> Helping families buy and sell in
              Falmouth and the Upper Cape, and in Easton and Greater Brockton.
            </p>
            <p className="mt-1 text-base text-shingle-deep">
              {site.title} with {site.brokerage}. Award-winning, and easy to reach.
            </p>
          </div>
          <Link href="/home-value" className="hidden shrink-0 font-semibold text-navy md:block">
            <span className="border-b border-brass">What is my home worth?</span> <span aria-hidden>→</span>
          </Link>
        </Container>
        {/* Phones: the four places people go most, one tap from the top. */}
        <Container className="pb-7 md:hidden">
          <nav aria-label="Quick links">
            <ul className="grid grid-cols-2 gap-2.5">
              {[
                { href: "/cape-cod", label: "Cape Cod" },
                { href: "/south-shore", label: "South Shore" },
                { href: "/home-value", label: "Home value" },
                { href: "/tools", label: "Calculators" },
              ].map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="group flex min-h-14 items-center justify-between gap-1 border border-line bg-white px-3.5 font-serif text-[1.2rem] leading-tight whitespace-nowrap text-navy max-[359px]:text-[1.05rem]"
                  >
                    {item.label}
                    <span aria-hidden className="arrow font-sans text-base text-brass-deep">→</span>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </Container>
      </section>

      {/* Two shores, after public/brand/08-social-frame.jpg. Equal paths. */}
      <section id="shores" aria-labelledby="two-shores" className="py-20 sm:py-24">
        <Container>
          <div className="max-w-2xl">
            <p className="eyebrow">Two shores</p>
            <h2 id="two-shores" className="mt-3 text-4xl sm:text-5xl">
              Where are you buying or selling?
            </h2>
          </div>
          <div className="reveal-items mt-12 grid gap-10 md:grid-cols-2 md:gap-6">
            <ShoreCard
              href="/cape-cod"
              caption="Cape Cod"
              image={images.capeShore}
              places={["Falmouth", ...capeTowns.map((t) => t.name)]}
              kind="Waterfront, village, and year-round homes in Falmouth and the Upper Cape."
            />
            <ShoreCard
              href="/south-shore"
              caption="South Shore"
              image={images.southShoreStreet}
              places={[easton.name, brockton.name, ...southShoreTowns.slice(0, 4).map((t) => t.name)]}
              kind="First homes, family homes, and two- and three-families in Easton and Greater Brockton."
            />
          </div>
        </Container>
      </section>

      <section aria-labelledby="paths" className="relative overflow-hidden bg-navy py-20 text-salt sm:py-24">
        <Monogram className="pointer-events-none absolute -right-10 -bottom-16 h-[28rem] w-auto text-salt/[0.04]" />
        <Container className="relative">
          <p className="text-[0.85rem] font-bold tracking-[0.14em] text-brass-light uppercase">Start where you are</p>
          <h2 id="paths" className="mt-3 max-w-2xl text-4xl text-salt sm:text-5xl">
            Three kinds of help, one person to call.
          </h2>
          <p className="mt-5">
            <Link href="/start" className="group inline-flex min-h-11 items-center font-semibold text-salt">
              <span className="border-b border-brass">Not sure? Answer three quick questions</span>
              <span aria-hidden className="arrow"> →</span>
            </Link>
          </p>
          <ul className="reveal-items mt-12 grid gap-8 md:grid-cols-3 md:gap-6">
            {[
              {
                href: "/how-it-works#buying",
                title: "Buying your first home",
                body: "The steps, the paperwork, and what you can afford, explained before you look at a single house.",
                cta: "See how buying works",
              },
              {
                href: "/home-value",
                title: "Selling a family home",
                body: "An honest price, a short list of what is worth fixing, and what you would walk away with.",
                cta: "Ask what your home is worth",
              },
              {
                href: "/fine-homes",
                title: "Waterfront and fine homes",
                body: "A careful, private sale for a house on the water or one that has been in the family for generations.",
                cta: "See how Michelle handles it",
              },
            ].map((path) => (
              <li key={path.href}>
                <Link href={path.href} className="group flex h-full flex-col border-t border-brass pt-6">
                  <h3 className="text-[1.9rem] leading-tight text-salt">{path.title}</h3>
                  <p className="mt-3 flex-1 text-salt/85">{path.body}</p>
                  <p className="mt-5 font-semibold text-salt">
                    <span className="border-b border-brass group-hover:border-salt">{path.cta}</span>
                    <span aria-hidden className="arrow"> →</span>
                  </p>
                </Link>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section aria-labelledby="how" className="border-b border-line bg-sand/60 py-20 sm:py-24">
        <Container className="reveal">
          <div className="flex flex-col gap-8 sm:flex-row sm:items-end">
            <Headshot className="w-40 shrink-0 sm:w-44" />
            <div>
              <p className="eyebrow">How Michelle works</p>
              <h2 id="how" className="mt-3 max-w-2xl text-4xl sm:text-5xl">
                A known local person who tells you the truth about a house.
              </h2>
              <p className="mt-4 flex flex-wrap gap-x-7 gap-y-2">
                <Link href="/about" className="tap font-semibold text-navy">
                  <span className="border-b border-brass">Meet Michelle</span> <span aria-hidden>→</span>
                </Link>
                <Link href="/how-it-works" className="tap font-semibold text-navy">
                  <span className="border-b border-brass">How buying and selling works</span> <span aria-hidden>→</span>
                </Link>
              </p>
            </div>
          </div>
          <div className="reveal-items mt-12 grid gap-10 md:grid-cols-3">
            {[
              {
                title: "A straight answer on price",
                body: "If your house needs work before it sells, Michelle will tell you. If it doesn’t, she’ll tell you that too.",
              },
              {
                title: "Your schedule, not hers",
                body: "Nurses, firefighters, police officers, teachers: shifts don’t stop for open houses. Early, late, and weekend showings are normal.",
              },
              {
                title: "One call for both shores",
                body: "Moving from the South Shore to the Cape, or from the Cape back near family? Michelle knows both areas and the people in them.",
              },
            ].map((item) => (
              <div key={item.title}>
                <Rule />
                <h3 className="mt-5 text-[1.75rem]">{item.title}</h3>
                <p className="mt-3 text-ink/90">{item.body}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section aria-labelledby="answers" className="py-20 sm:py-24">
        <Container className="reveal">
          <p className="eyebrow">Straight answers</p>
          <h2 id="answers" className="mt-3 max-w-2xl text-4xl sm:text-5xl">
            Questions people ask before they call
          </h2>
          <div className="mt-10 grid gap-12 lg:grid-cols-[minmax(0,1fr)_23rem] lg:gap-16">
          <div className="border-b border-line lg:self-start">
            {faq.map((item, index) => (
              <details key={item.q} open={index === 0} className="group border-t border-line">
                <summary className="flex cursor-pointer list-none items-start justify-between gap-5 py-5 [&::-webkit-details-marker]:hidden">
                  <span className="font-serif text-[1.55rem] leading-snug text-navy sm:text-[1.7rem]">{item.q}</span>
                  <span aria-hidden className="relative mt-2 size-5 shrink-0">
                    <span className="absolute inset-x-0 top-1/2 h-0.5 -translate-y-1/2 bg-brass-deep" />
                    <span className="absolute inset-y-0 left-1/2 w-0.5 -translate-x-1/2 bg-brass-deep transition-transform duration-200 group-open:rotate-90 motion-reduce:transition-none" />
                  </span>
                </summary>
                <p className="pb-6 pr-10 text-ink/90">{item.a}</p>
              </details>
            ))}
          </div>
          <InHerWords />
          </div>
          <div className="mt-12 flex flex-wrap items-center gap-x-6 gap-y-3">
            <ButtonLink href="/contact">Talk with Michelle</ButtonLink>
            <a href={telHref} className="text-lg font-semibold text-navy underline decoration-brass underline-offset-4 tap">
              or call {site.phone}
            </a>
            <Link href="/how-it-works" className="tap text-lg font-semibold text-navy">
              <span className="border-b border-brass">See every step</span> <span aria-hidden>→</span>
            </Link>
            <Link href="/tools" className="tap text-lg font-semibold text-navy">
              <span className="border-b border-brass">Run the numbers</span> <span aria-hidden>→</span>
            </Link>
          </div>
        </Container>
      </section>

      <section aria-labelledby="guides" className="border-t border-line bg-sand/60 py-14 sm:py-16">
        <Container>
          <p className="eyebrow">Free to use</p>
          <h2 id="guides" className="mt-3 text-[2.2rem] sm:text-[2.6rem]">Helpful before you ever call</h2>
          <ul className="reveal-items mt-8 grid grid-cols-2 gap-2.5 lg:grid-cols-4">
            {[
              { href: "/start", title: "Where do I start?", note: "Three questions, then a short plan." },
              { href: "/tools", title: "Calculators", note: "Payment, budget, and what you would keep." },
              { href: "/checklists", title: "Checklists", note: "For sellers and buyers. Tick as you go." },
              { href: "/glossary", title: "What the words mean", note: "Offer, P&S, Title 5, in plain English." },
            ].map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="group block h-full border border-line bg-white p-4 transition-colors hover:border-navy sm:p-5">
                  <span className="flex items-baseline justify-between gap-2 font-serif text-[1.25rem] leading-tight text-navy sm:text-[1.5rem] lg:text-[1.3rem]">
                    {item.title}
                    <span aria-hidden className="arrow font-sans text-base text-brass-deep">→</span>
                  </span>
                  <span className="mt-1.5 hidden text-base text-ink/90 sm:block">{item.note}</span>
                </Link>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {listings.length ? (
      <section aria-labelledby="collection" className="border-t border-line py-20 sm:py-24">
        <Container>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="eyebrow">The Collection</p>
              <h2 id="collection" className="mt-3 text-4xl sm:text-5xl">
                Homes for sale
              </h2>
            </div>
            <Link href="/collection" className="tap font-semibold text-navy">
              <span className="border-b border-brass">See all homes</span> <span aria-hidden>→</span>
            </Link>
          </div>
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {listings.map((listing) => (
              <ListingCard key={listing.slug} listing={listing} />
            ))}
          </div>
        </Container>
      </section>
      ) : null}

      <section aria-labelledby="letter" className="pt-16 pb-4 sm:pt-20">
        <Container>
          <div aria-hidden className="flex items-center gap-5">
            <span className="h-px flex-1 bg-brass/60" />
            <Monogram className="h-9 w-auto text-brass" />
            <span className="h-px flex-1 bg-brass/60" />
          </div>
        </Container>
        <Container className="grid grid-cols-1 gap-10 pt-14 md:grid-cols-2 md:items-center">
          <div>
            <p className="eyebrow">Market update</p>
            <h2 id="letter" className="mt-3 text-4xl sm:text-5xl">
              Get Michelle&rsquo;s market update by email.
            </h2>
            <p className="mt-5 max-w-md text-ink/90">
              Rates, prices, and what they mean for your street. No spam. Stop any time.
            </p>
            <dl className="figures mt-7 grid max-w-md grid-cols-3 gap-4 border-t border-line pt-5 max-[359px]:grid-cols-1">
              {[
                [`${market.rates.thirtyYear}%`, "30-year mortgage rate"],
                [usd(market.counties.cape.ytd.median), "Cape Cod median price"],
                [usd(market.counties.southShore[0].ytd.median), "Plymouth County median"],
              ].map(([value, label]) => (
                <div key={label}>
                  <dd className="font-serif text-[1.55rem] leading-none text-navy tabular-nums">{value}</dd>
                  <dt className="mt-1.5 text-[0.95rem] leading-snug text-shingle-deep">{label}</dt>
                </div>
              ))}
            </dl>
            <p className="mt-3 text-[0.95rem] text-shingle-deep">
              As of {market.asOf}. Sources are on the update.
            </p>
            <Link href="/market-report" className="tap mt-3 font-semibold text-navy">
              <span className="border-b border-brass">Read the latest update</span> <span aria-hidden>→</span>
            </Link>
          </div>
          <div className="border border-line bg-white p-6 sm:p-8">
            <SubscribeForm source="/" />
          </div>
        </Container>
      </section>
    </>
  );
}

// Michelle's own sentence from the About page, with the credentials on
// her brokerage profile. Nothing here is invented.
function InHerWords() {
  return (
    <figure className="relative bg-navy p-8 text-salt sm:p-10 lg:self-start">
      <span aria-hidden className="pointer-events-none absolute inset-2.5 border border-brass/50" />
      <div className="relative">
        <span aria-hidden className="block font-serif text-[4.5rem] leading-[0.6] text-brass">&ldquo;</span>
        <blockquote className="mt-3 font-serif text-[1.65rem] leading-snug text-salt italic">
          A house is usually the biggest thing a family will ever buy. People deserve someone who will tell them
          the truth about it.
        </blockquote>
        <figcaption className="mt-6">
          <span className="block h-px w-12 bg-brass" />
          <span className="mt-4 block font-serif text-[1.25rem] tracking-[0.12em] uppercase">{site.name}</span>
          <span className="mt-1 block text-base text-salt/80">
            {site.title}, {site.brokerage}
          </span>
        </figcaption>
        <ul className="mt-6 space-y-1.5 border-t border-salt/20 pt-5 text-base text-salt/85">
          <li className="font-semibold tracking-[0.14em] text-brass-light">
            {designations.map((d) => d.short).join(" · ")}
          </li>
          {awards.map((award) => (
            <li key={award.name}>
              {award.name}, {award.years}
            </li>
          ))}
        </ul>
        <Link href="/about" className="group tap mt-4 font-semibold text-salt">
          <span className="border-b border-brass">Meet Michelle</span>
          <span aria-hidden className="arrow"> →</span>
        </Link>
      </div>
    </figure>
  );
}

function ShoreCard({
  href,
  caption,
  kind,
  image,
  places,
}: {
  href: string;
  caption: string;
  kind: string;
  image: { src: string; alt: string };
  places: string[];
}) {
  return (
    <Link href={href} className="group block">
      <div className="relative aspect-[5/4] overflow-hidden bg-navy sm:aspect-[3/4] md:aspect-[4/5]">
        <Image
          src={image.src}
          alt={image.alt}
          fill
          sizes="(min-width: 768px) 50vw, 100vw"
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03] motion-reduce:transition-none"
        />
        <div aria-hidden className="absolute inset-x-0 bottom-0 h-2/5 bg-gradient-to-t from-navy/90 via-navy/45 to-transparent sm:h-3/5" />
        <span aria-hidden className="pointer-events-none absolute inset-3 border border-salt/35 transition-[inset] duration-500 ease-out group-hover:inset-4 motion-reduce:transition-none" />
        <div className="absolute inset-x-0 bottom-0 p-5 pr-24 sm:p-8 sm:pr-32 md:p-6 md:pr-28 lg:p-8 lg:pr-32">
          <span aria-hidden className="block h-px w-14 bg-brass-light" />
          <h3 className="mt-3 text-[1.7rem] leading-none whitespace-nowrap text-salt min-[380px]:text-[2.3rem] sm:mt-4 sm:text-[3.1rem] md:text-[2.3rem] lg:text-[3.1rem]">{caption}</h3>
          <p className="mt-2.5 hidden text-[1.1rem] leading-snug text-salt sm:block">{kind}</p>
        </div>
      </div>
      <p className="mt-4 text-ink/90 sm:hidden">{kind}</p>
      <p className="mt-2 text-base text-shingle-deep sm:mt-4">{places.join(" · ")}</p>
      <p className="mt-2 font-semibold text-navy">
        <span className="border-b border-brass/70 group-hover:border-navy">Explore {caption === "Cape Cod" ? caption : `the ${caption}`}</span>
        <span aria-hidden className="arrow"> →</span>
      </p>
    </Link>
  );
}
