import { townChecked, townFacts, townPeriod, townSources, type TownFacts } from "@/content/towns";

const usd = (n: number) => `$${n.toLocaleString("en-US")}`;
const change = (pct: number) => (pct === 0 ? "no change" : `${pct > 0 ? "up" : "down"} ${Math.abs(pct)}%`);

function Out({ href, town, children }: { href: string; town: string; children: React.ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noopener" className="link tap font-semibold text-navy">
      {children}
      <span className="sr-only"> for {town} (opens in a new tab)</span>
    </a>
  );
}

// The figures and outside links for one town. Used inside the town cards
// and on each town's own page.
export function TownNumbers({ town }: { town: TownFacts }) {
  const facts: [string, string, string?][] = [
    ["Median price", usd(town.median), change(town.medianChange)],
    ["Days to sell", String(town.days)],
    ["Homes sold", String(town.closed), change(town.closedChange)],
    ["Of asking price", `${town.listPct.toFixed(1)}%`],
    ["Household income", usd(town.income), "median"],
    ["People", town.population.toLocaleString("en-US"), "2020 Census"],
  ];
  return (
    <>
      <dl className="grid grid-cols-2 gap-x-6 gap-y-4 text-base min-[520px]:grid-cols-3">
        {facts.map(([label, value, note]) => (
          <div key={label}>
            <dt className="text-shingle-deep">{label}</dt>
            <dd className="font-serif text-[1.45rem] leading-tight text-navy tabular-nums">{value}</dd>
            {note ? <dd className="text-[0.95rem] text-shingle-deep">{note}</dd> : null}
          </div>
        ))}
      </dl>
      <p className="mt-4 flex flex-wrap gap-x-6 text-base">
        <Out href={town.links.history} town={town.name}>History</Out>
        <Out href={town.links.census} town={town.name}>Census profile</Out>
        <Out href={town.links.report} town={town.name}>Sales report</Out>
      </p>
    </>
  );
}

export function TownCard({ name, note, id }: { name: string; note?: string; id?: string }) {
  const town = townFacts[name];
  return (
    <li id={id} className="scroll-mt-28 border border-line bg-white p-6 sm:p-7">
      <h3 className="text-[1.75rem] leading-tight">{town.name}</h3>
      <p className="mt-1 text-base text-shingle-deep">
        {town.county} · Incorporated {town.incorporated}
      </p>
      {note ? <p className="mt-3 text-ink/90">{note}</p> : null}
      <p className="mt-2 text-ink/90">{town.history}</p>
      <div className="mt-5 border-t border-line pt-5">
        <TownNumbers town={town} />
      </div>
    </li>
  );
}

// Where the numbers came from. Shown once under any group of town figures.
export function TownSources() {
  return (
    <p className="border-l-2 border-brass pl-4 text-base text-shingle-deep">
      <span className="font-semibold text-navy">Sources:</span> home prices, sales, and days to sell are for
      single-family homes, {townPeriod}, with the change from the same months of 2025, from the{" "}
      <a href={townSources[0].url} target="_blank" rel="noopener" className="link font-semibold text-navy">
        {townSources[0].name}
        <span className="sr-only"> (opens in a new tab)</span>
      </a>
      . Population and household income are from the{" "}
      <a href={townSources[1].url} target="_blank" rel="noopener" className="link font-semibold text-navy">
        {townSources[1].name}
        <span className="sr-only"> (opens in a new tab)</span>
      </a>
      ; income is a 2020–2024 survey estimate and is less exact in small towns. Checked {townChecked}. These are
      figures for the whole town, not a valuation of any home.
    </p>
  );
}
