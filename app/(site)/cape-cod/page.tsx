import Link from "next/link";
import { Container, PageHeader, ButtonLink, Rule } from "@/components/ui";
import { FrameCard } from "@/components/Cards";
import { Monogram } from "@/components/Monogram";
import { capeTowns, villages } from "@/content/places";
import { placeImages } from "@/content/images";
import { capeTownNames } from "@/content/towns";
import { TownCard, TownSources } from "@/components/TownProfile";
import { pageMeta } from "@/lib/metadata";
import { site } from "@/lib/site";

export const metadata = pageMeta({
  title: "Cape Cod",
  description:
    "Falmouth, Woods Hole, Mashpee, Bourne, and Barnstable: local notes, history, home prices, and days to sell, each with its source.",
  path: "/cape-cod",
});

export default function CapeCodPage() {
  return (
    <>
      <PageHeader eyebrow="Cape Cod" title="Falmouth and the Upper Cape">
        <p>
          Falmouth, Mashpee, Bourne, and Barnstable. Each town is a little different, with its own things to check
          before you buy or sell.
        </p>
      </PageHeader>

      <Container>
        <h2 className="text-[2.2rem]">Falmouth</h2>
        <Rule className="mt-4" />
        <div className="reveal-items mt-8 grid gap-12 md:grid-cols-3 md:gap-6">
          {villages.map((village) => (
            <FrameCard
              key={village.slug}
              href={village.path}
              kicker="Falmouth"
              title={village.name}
              summary={village.summary}
              image={placeImages[village.slug]}
            />
          ))}
        </div>
      </Container>

      <Container className="mt-20">
        <h2 className="text-[2.2rem]">Mashpee, Bourne, and Barnstable</h2>
        <Rule className="mt-4" />
        <div className="reveal-items mt-8 grid gap-12 md:grid-cols-3 md:gap-6">
          {capeTowns.map((town) => (
            <FrameCard
              key={town.slug}
              href={town.path}
              kicker="Upper Cape"
              title={town.name}
              summary={town.summary}
              image={placeImages[town.slug]}
            />
          ))}
        </div>
      </Container>

      <Container className="reveal mt-20">
        <h2 id="towns" className="scroll-mt-28 text-[2.2rem]">Town by town</h2>
        <Rule className="mt-4" />
        <p className="mt-6 max-w-3xl text-ink/90">
          A little history and the current numbers for each town: what homes sell for, how long they take, and who
          lives there. Each card links to the town&rsquo;s history, its Census profile, and the latest sales
          report.
        </p>
        <ul className="mt-8 grid gap-5 lg:grid-cols-2">
          {capeTownNames.map((name) => (
            <TownCard key={name} name={name} id={name.toLowerCase()} />
          ))}
        </ul>
        <div className="mt-8 max-w-4xl">
          <TownSources />
        </div>
        <p className="mt-6 max-w-2xl text-ink/90">
          Many Cape homes are second homes, so the people and income figures count year-round residents only. For
          your own street, ask Michelle and she will send you the recent sales.
        </p>
      </Container>

      <Container className="mt-20">
        <div className="flex flex-col gap-8 border-t border-brass bg-navy px-6 py-10 text-salt sm:px-10 md:flex-row md:items-center md:justify-between">
          <div className="flex items-center gap-6">
            <Monogram className="hidden h-14 w-auto shrink-0 text-brass sm:block" />
            <div>
              <p className="font-serif text-[1.9rem] leading-tight text-salt">South Shore roots · Cape Cod homes</p>
              <p className="mt-2 max-w-xl text-salt/85">
                Selling a family place on the Cape, or moving here from off-Cape? Start with a phone call. No
                pressure.{" "}
                <Link href="/fine-homes" className="text-salt underline decoration-brass underline-offset-4">
                  Waterfront and fine homes
                </Link>
              </p>
            </div>
          </div>
          <div className="flex shrink-0 flex-col items-start gap-3 md:items-end">
            <ButtonLink href="/contact" variant="light">
              Talk with Michelle
            </ButtonLink>
            <a href={`tel:${site.phoneTel}`} className="tap font-semibold text-salt underline decoration-brass underline-offset-4">
              or call {site.phone}
            </a>
          </div>
        </div>
      </Container>
    </>
  );
}
