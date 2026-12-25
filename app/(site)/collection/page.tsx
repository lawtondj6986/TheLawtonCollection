import { Container, PageHeader } from "@/components/ui";
import { LeadForm } from "@/components/LeadForm";
import { site, telHref } from "@/lib/site";
import { ListingCard } from "@/components/Cards";
import { getListings } from "@/lib/listings";
import { pageMeta } from "@/lib/metadata";

export const metadata = pageMeta({
  title: "Homes for sale",
  description: "Homes Michelle Lawton is representing on Cape Cod and the South Shore, described honestly.",
  path: "/collection",
});

export default function CollectionPage() {
  const listings = getListings();
  const hasSamples = listings.some((listing) => listing.sample);

  return (
    <>
      <PageHeader eyebrow="The Collection" title="Homes for sale">
        {listings.length ? (
          <p>
            Michelle knows every house here firsthand. Each description tells you what&rsquo;s good and what needs
            work.
          </p>
        ) : null}
      </PageHeader>
      <Container>
        {hasSamples ? (
          <p className="mb-8 border-l-2 border-[#9b2c2c] bg-white px-4 py-3 text-base text-ink">
            Listings marked SAMPLE are examples of how this page will look. They are not real homes for sale.
          </p>
        ) : null}
        {listings.length ? (
          <div className="grid gap-6 md:grid-cols-2">
            {listings.map((listing) => (
              <ListingCard key={listing.slug} listing={listing} />
            ))}
          </div>
        ) : (
          <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_27rem] lg:gap-20">
            <div>
              <h2 className="text-[2.2rem] leading-tight">New listings are on the way.</h2>
              <p className="mt-3 max-w-xl text-lg text-ink/90">
                Some homes sell before they&rsquo;re ever listed. Tell Michelle what you&rsquo;re looking for and
                she&rsquo;ll keep an eye out for you.
              </p>
              <ul className="mt-6 space-y-3 text-ink/90">
                {[
                  "The town or towns you like",
                  "How many bedrooms, and anything you can’t do without",
                  "A rough price range, if you have one",
                ].map((item) => (
                  <li key={item} className="flex gap-3">
                    <span aria-hidden className="mt-[0.7em] h-px w-5 shrink-0 bg-brass" />
                    {item}
                  </li>
                ))}
              </ul>
              <p className="mt-6">
                <a href={telHref} className="text-lg font-semibold text-navy underline decoration-brass underline-offset-4 tap">
                  or call {site.phone}
                </a>
              </p>
            </div>
            <div className="border border-line bg-white p-6 sm:p-8">
              <h2 className="text-[1.9rem]">Tell Michelle what you&rsquo;re looking for</h2>
              <div className="mt-6">
                <LeadForm kind="contact" source="/collection" />
              </div>
            </div>
          </div>
        )}
      </Container>
    </>
  );
}
