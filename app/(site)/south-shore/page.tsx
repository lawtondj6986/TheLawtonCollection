import { Container, PageHeader, ButtonLink, Rule } from "@/components/ui";
import { FrameCard } from "@/components/Cards";
import { brockton, easton, southShoreTowns } from "@/content/places";
import { placeImages } from "@/content/images";
import { southShoreTownNames } from "@/content/towns";
import { TownCard, TownSources } from "@/components/TownProfile";
import { pageMeta } from "@/lib/metadata";
import { site, telHref } from "@/lib/site";

export const metadata = pageMeta({
  title: "South Shore",
  description:
    "Easton, Brockton, the Bridgewaters, Stoughton, and nearby towns: history, home prices, days to sell, and household income, each with its source.",
  path: "/south-shore",
});

export default function SouthShorePage() {
  return (
    <>
      <PageHeader eyebrow="South Shore" title="Easton and Greater Brockton">
        <p>
          This is home. Michelle grew up on the South Shore and works with first-time buyers, growing families, and
          people selling the house they were raised in.
        </p>
      </PageHeader>

      <Container>
        <div className="reveal-items grid gap-12 md:grid-cols-2 md:gap-6">
          {[easton, brockton].map((place) => (
            <FrameCard
              key={place.slug}
              href={place.path}
              kicker="South Shore"
              title={place.name}
              summary={place.summary}
              image={placeImages[place.slug]}
              headingLevel={2}
            />
          ))}
        </div>
      </Container>

      <Container className="reveal mt-20">
        <h2 id="towns" className="scroll-mt-28 text-[2.2rem]">Town by town</h2>
        <Rule className="mt-4" />
        <p className="mt-6 max-w-3xl text-ink/90">
          A little history and the current numbers for each town Michelle works in: what homes sell for, how long
          they take, and who lives there. Each card links to the town&rsquo;s history, its Census profile, and the
          latest sales report.
        </p>
        <ul className="mt-8 grid gap-5 lg:grid-cols-2">
          {southShoreTownNames.map((name) => (
            <TownCard
              key={name}
              name={name}
              id={name.toLowerCase().replace(/ /g, "-")}
              note={southShoreTowns.find((t) => t.name === name)?.note}
            />
          ))}
        </ul>
        <div className="mt-8 max-w-4xl">
          <TownSources />
        </div>
        <p className="mt-6 max-w-2xl text-ink/90">
          Town figures set the direction. For your own street, ask Michelle and she will send you the recent sales.
        </p>
        <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3">
          <ButtonLink href="/contact">Talk with Michelle</ButtonLink>
          <ButtonLink href="/home-value" variant="secondary">
            What is my home worth?
          </ButtonLink>
          <a href={telHref} className="text-lg font-semibold text-navy underline decoration-brass underline-offset-4 tap">
            or call {site.phone}
          </a>
        </div>
      </Container>
    </>
  );
}
