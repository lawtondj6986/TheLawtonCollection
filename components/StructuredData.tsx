import { site } from "@/lib/site";
import { awards, designations } from "@/content/credentials";
import { allPlaces, southShoreTowns } from "@/content/places";

// schema.org RealEstateAgent markup so search engines can show Michelle's
// name, phone, brokerage, and service area. Facts only, no ratings or reviews.
export function StructuredData() {
  const data = {
    "@context": "https://schema.org",
    "@type": "RealEstateAgent",
    "@id": `${site.url}/#michelle-lawton`,
    name: site.name,
    alternateName: site.brand,
    jobTitle: site.title,
    url: site.url,
    image: `${site.url}/brand/michelle-lawton-headshot.jpg`,
    logo: `${site.url}/icon`,
    telephone: site.phoneTel,
    email: site.email,
    slogan: site.line,
    parentOrganization: { "@type": "RealEstateAgent", name: site.brokerage },
    areaServed: [
      ...allPlaces.map((p) => `${p.name}, MA`),
      "Falmouth, MA",
      ...southShoreTowns.map((t) => `${t.name}, MA`),
    ].map((name) => ({ "@type": "Place", name })),
    knowsAbout: designations.map((d) => d.name),
    award: awards.map((a) => `${a.name} (${a.years})`),
    sameAs: [site.profileUrl, site.facebook, site.instagram, site.linkedin].filter(Boolean),
  };

  // Tells search engines the site's name, so results can show it.
  const website = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${site.url}/#website`,
    url: site.url,
    name: `${site.name} · ${site.brand}`,
    alternateName: site.brand,
    publisher: { "@id": `${site.url}/#michelle-lawton` },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify([data, website]).replace(/</g, "\\u003c") }}
    />
  );
}
