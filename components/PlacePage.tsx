import Link from "next/link";
import { townFacts } from "@/content/towns";
import { TownNumbers, TownSources } from "@/components/TownProfile";
import { Container, Rule } from "./ui";
import { Photo } from "./Photo";
import { Monogram } from "./Monogram";
import { LeadForm } from "./LeadForm";
import { allPlaces, marketLabel, type Place } from "@/content/places";
import { ShareButton } from "./ShareButton";
import { placeImages } from "@/content/images";
import { site } from "@/lib/site";

// Shared layout for the village and town pages: a short local
// note, who the page is for, and a form. No prices, ratings, or statistics.
export function PlacePage({ place }: { place: Place }) {
  const parent = place.market === "cape" ? { href: "/cape-cod", label: "Cape Cod" } : { href: "/south-shore", label: "South Shore" };
  const image = placeImages[place.slug];
  const town = townFacts[place.town];

  // Breadcrumb data so search results can show "Cape Cod › Mashpee".
  const breadcrumbs = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: site.url },
      { "@type": "ListItem", position: 2, name: parent.label, item: `${site.url}${parent.href}` },
      { "@type": "ListItem", position: 3, name: place.name, item: `${site.url}${place.path}` },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbs).replace(/</g, "\\u003c") }}
      />
      <div className="relative overflow-hidden border-b border-brass bg-navy">
        {image ? null : (
          <Monogram className="pointer-events-none absolute right-10 -bottom-14 hidden h-[19rem] w-auto text-salt/[0.05] md:block" />
        )}
        <Container className="relative grid items-center gap-10 pt-9 pb-12 sm:pt-12 sm:pb-16 md:grid-cols-[minmax(0,1fr)_21rem] lg:grid-cols-[minmax(0,1fr)_26rem] lg:gap-16">
          <div>
            <nav aria-label="Breadcrumb" className="text-base text-salt/75">
              <Link href={parent.href} className="tap text-salt underline decoration-brass underline-offset-4">
                {parent.label}
              </Link>
              <span aria-hidden className="mx-2">/</span>
              <span aria-current="page">{place.name}</span>
            </nav>
            <p className="mt-8 text-[0.85rem] font-bold tracking-[0.14em] text-brass-light uppercase">
              {place.town === place.name ? marketLabel[place.market] : `${place.town} · ${marketLabel[place.market]}`}
            </p>
            <h1 className="mt-4 text-[2.8rem] text-salt sm:text-5xl lg:text-6xl">{place.name}</h1>
            <span aria-hidden className="mt-7 block h-px w-14 bg-brass" />
            <p className="mt-7 max-w-2xl text-lg text-salt/90">{place.summary}</p>
          </div>
          {/* Shown at a size the photograph can hold sharply. */}
          {image ? (
            <Photo
              src={image.src}
              alt={image.alt}
              position={image.position}
              aspect="aspect-[16/10] md:aspect-[4/3]"
              priority
              sizes="(min-width: 1024px) 26rem, (min-width: 768px) 21rem, 100vw"
            />
          ) : null}
        </Container>
      </div>

      <Container className="mt-14 grid gap-14 md:grid-cols-[minmax(0,1fr)_24rem] lg:grid-cols-[minmax(0,1fr)_27rem] lg:gap-20">
        <div className="reveal-items space-y-12">
          <section aria-labelledby="note">
            <h2 id="note" className="text-[2rem]">A local note</h2>
            <div className="prose-quiet mt-4 text-ink/90">
              {place.localNote.map((paragraph) => (
                <p key={paragraph.slice(0, 24)}>{paragraph}</p>
              ))}
            </div>
          </section>

          {town ? (
            <section aria-labelledby="numbers">
              <h2 id="numbers" className="text-[2rem]">
                {town.name === place.name ? "By the numbers" : `${town.name} by the numbers`}
              </h2>
              <p className="mt-3 text-base text-shingle-deep">
                {town.county} · Incorporated {town.incorporated}
                {town.name === place.name ? "" : ` · ${place.name} is part of ${town.name}; the figures are for the whole town`}
              </p>
              <p className="mt-3 text-ink/90">{town.history}</p>
              <div className="mt-6 border-t border-line pt-6">
                <TownNumbers town={town} />
              </div>
              <div className="mt-6">
                <TownSources />
              </div>
            </section>
          ) : null}

          <section aria-labelledby="for">
            <h2 id="for" className="text-[2rem]">A good fit for</h2>
            <ul className="mt-4 space-y-3">
              {place.forWhom.map((item) => (
                <li key={item} className="flex gap-3 text-ink/90">
                  <span aria-hidden className="mt-[0.8em] h-px w-4 shrink-0 bg-brass" />
                  {item}
                </li>
              ))}
            </ul>
          </section>

          <section aria-labelledby="ask">
            <h2 id="ask" className="text-[2rem]">Things to ask about</h2>
            <ul className="mt-4 space-y-3">
              {place.askAbout.map((item) => (
                <li key={item} className="flex gap-3 text-ink/90">
                  <span aria-hidden className="mt-[0.8em] h-px w-4 shrink-0 bg-brass" />
                  {item}
                </li>
              ))}
            </ul>
            <p className="mt-6 text-base text-shingle-deep">
              You won&rsquo;t find price averages or school ratings here. They change street by street and month by
              month. Ask, and Michelle will give you real numbers for the homes you care about.
            </p>
            <p className="mt-4">
              <Link href="/how-it-works" className="link font-semibold">
                How buying and selling works, step by step
              </Link>
            </p>
            <p className="mt-2">
              <a href={place.slug === "brockton" ? "/tools#multi" : "/tools"} className="link font-semibold">
                {place.slug === "brockton" ? "Two- or three-family: would the rent help pay the mortgage?" : "Run the numbers with a calculator"}
              </a>
            </p>
            <p className="mt-2">
              <Link href="/glossary" className="link font-semibold">
                What the words mean, in plain English
              </Link>
            </p>
          </section>

          <section aria-labelledby="nearby">
            <h2 id="nearby" className="text-[2rem]">Nearby</h2>
            <ul className="mt-4 flex flex-wrap gap-2">
              {allPlaces
                .filter((other) => other.market === place.market && other.slug !== place.slug)
                .map((other) => (
                  <li key={other.slug}>
                    <Link href={other.path} className="inline-flex min-h-11 items-center border border-line bg-white px-4 font-semibold text-navy hover:border-navy">
                      {other.name}
                    </Link>
                  </li>
                ))}
              <li>
                <Link href={place.market === "cape" ? "/south-shore" : "/cape-cod"} className="inline-flex min-h-11 items-center px-2 font-semibold text-navy underline decoration-brass underline-offset-4">
                  {place.market === "cape" ? "The South Shore" : "Cape Cod"}
                </Link>
              </li>
            </ul>
            <div className="mt-5">
              <ShareButton title={`${place.name} · ${site.name}`} />
            </div>
          </section>
        </div>

        <aside aria-labelledby="ask-michelle" className="md:sticky md:top-6 md:self-start">
          <div className="border border-line bg-white p-6 sm:p-8">
            <h2 id="ask-michelle" className="text-[1.9rem]">Ask Michelle about {place.name}</h2>
            <p className="mt-2 text-base text-ink/90">Buying, selling, or just curious. She&rsquo;ll get back to you herself.</p>
            <div className="mt-6">
              <LeadForm kind="place" source={place.path} market={place.market} town={place.town} />
            </div>
          </div>
        </aside>
      </Container>
    </>
  );
}
