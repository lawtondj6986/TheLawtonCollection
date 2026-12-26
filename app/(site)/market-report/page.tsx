import Link from "next/link";
import { Container, PageHeader } from "@/components/ui";
import { SubscribeForm } from "@/components/SubscribeForm";
import { market, marketSources, type Source } from "@/content/market";
import { capeTownNames, southShoreTownNames, townFacts, townPeriod, townSources } from "@/content/towns";
import { monthlyPayment } from "@/lib/calc";
import { pageMeta } from "@/lib/metadata";
import { site, telHref } from "@/lib/site";

export const metadata = pageMeta({
  title: `Market update, ${market.edition}`,
  description:
    "Mortgage rates and home prices for Cape Cod, Plymouth County, and Bristol County, in plain words, with every number sourced and dated.",
  path: "/market-report",
});

const usd = (n: number) => `$${Math.round(n).toLocaleString("en-US")}`;
const change = (n: number) => (n === 0 ? "no change" : `${n > 0 ? "up" : "down"} ${Math.abs(n)}%`);

function Figure({ value, label, note }: { value: string; label: string; note?: string }) {
  return (
    <div className="border-t border-brass/60 pt-4">
      <p className="font-serif text-[2.1rem] leading-none text-navy tabular-nums min-[400px]:text-[2.5rem] sm:text-[2.9rem]">{value}</p>
      <p className="mt-2 font-semibold text-navy">{label}</p>
      {note ? <p className="mt-0.5 text-base text-shingle-deep">{note}</p> : null}
    </div>
  );
}

// Every section names where its numbers came from, links to the original,
// and says when it was checked.
function SourceLine({ source, children }: { source: Source; children?: React.ReactNode }) {
  return (
    <p className="mt-6 border-l-2 border-brass pl-4 text-base text-shingle-deep">
      <span className="font-semibold text-navy">Source:</span>{" "}
      <a href={source.url} target="_blank" rel="noopener" className="link font-semibold text-navy">
        {source.name}
        <span className="sr-only"> (opens in a new tab)</span>
      </a>
      . {source.detail}. Checked {market.checked}.{children ? <> {children}</> : null}
    </p>
  );
}

export default function MarketReportPage() {
  const { rates, state, counties } = market;
  const capeHref: Record<string, string> = { Falmouth: "/cape-cod#falmouth", Mashpee: "/cape-cod/mashpee", Bourne: "/cape-cod/bourne", Barnstable: "/cape-cod/barnstable" };
  const cape = { period: townPeriod, towns: capeTownNames.map((name) => ({ ...townFacts[name], href: capeHref[name] })), source: townSources[0] };
  const capeCounty = counties.cape;

  // Plain arithmetic on a $400,000 loan over 30 years: principal and
  // interest only, at this week's average rate and at last year's.
  const loan = 400000;
  const now = monthlyPayment(loan, rates.thirtyYear, 30);
  const then = monthlyPayment(loan, rates.yearAgo, 30);
  const perPoint = monthlyPayment(loan, rates.thirtyYear, 30) - monthlyPayment(loan, rates.thirtyYear - 0.5, 30);
  const rateUp = rates.thirtyYear > rates.yearAgo;

  return (
    <>
      <PageHeader eyebrow={`Market update · ${market.edition}`} title="Where things stand on Cape Cod and the South Shore">
        <p>
          Rates, prices, and how long homes are taking to sell, in plain words. Every number names its source,
          links to the original report, and carries its date. Figures as of {market.asOf}.
        </p>
      </PageHeader>

      <Container>
        <div className="space-y-16 sm:space-y-20">
          <section aria-labelledby="short" className="max-w-3xl">
            <p className="eyebrow">The short version</p>
            <h2 id="short" className="mt-3 text-[2.2rem] sm:text-[2.6rem]">Five things to know</h2>
            <ul className="mt-6 space-y-4 text-lg text-ink/90">
              {[
                `Mortgage rates are ${rateUp ? "higher" : "lower"} than a year ago. The average 30-year rate is ${rates.thirtyYear}%, against ${rates.yearAgo}% last December.`,
                `Across Massachusetts, prices are still edging up. The median single-family home sold for ${usd(state.singleFamilyMedian)} in November, ${change(state.singleFamilyMedianChange)} from a year earlier, while sales were ${change(state.singleFamilySalesChange)}.`,
                `Cape Cod is tighter than the rest of the state. Through November the median was ${usd(capeCounty.ytd.median)}, ${change(capeCounty.ytd.medianChange)}, and there were ${Math.abs(capeCounty.inventory.change)}% fewer houses for sale than a year ago.`,
                `On the South Shore, buyers have more to choose from. Houses for sale were ${change(counties.southShore[0].inventory.change)} in Plymouth County and ${change(counties.southShore[1].inventory.change)} in Bristol County. Median prices this year are ${change(counties.southShore[0].ytd.medianChange)} and ${change(counties.southShore[1].ytd.medianChange)}.`,
                `Pricing it right at the start still matters most. In all three counties, houses sold for between ${Math.round(capeCounty.ytd.listPct)}% and ${Math.round(counties.southShore[0].ytd.listPct)}% of their first asking price this year.`,
              ].map((line) => (
                <li key={line} className="flex gap-3">
                  <span aria-hidden className="mt-[0.75em] h-px w-5 shrink-0 bg-brass" />
                  {line}
                </li>
              ))}
            </ul>
          </section>

          <section aria-labelledby="rates">
            <p className="eyebrow">Mortgage rates</p>
            <h2 id="rates" className="mt-3 text-[2.2rem] sm:text-[2.6rem]">What a loan costs this week</h2>
            <div className="figures mt-8 grid grid-cols-2 gap-x-8 gap-y-8 max-[359px]:grid-cols-1 lg:grid-cols-4">
              <Figure value={`${rates.thirtyYear}%`} label="30-year fixed" note="national average" />
              <Figure value={`${rates.fifteenYear}%`} label="15-year fixed" note="national average" />
              <Figure value={`${rates.weekBefore}%`} label="A week earlier" note="30-year fixed" />
              <Figure value={`${rates.yearAgo}%`} label="A year ago" note="30-year fixed" />
            </div>

            <div className="mt-10 grid gap-8 border border-line bg-white p-6 sm:p-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-12">
              <div>
                <h3 className="text-[1.6rem]">What that means in dollars</h3>
                <p className="mt-3 text-ink/90">
                  On a {usd(loan)} loan over 30 years, the loan payment is about <strong>{usd(now)}</strong> a month at{" "}
                  {rates.thirtyYear}%. At last year&rsquo;s {rates.yearAgo}% it would have been about{" "}
                  <strong>{usd(then)}</strong>. That is {usd(Math.abs(now - then))} {rateUp ? "more" : "less"} every month for
                  the same loan.
                </p>
                <p className="mt-3 text-ink/90">
                  Each half point of rate moves that payment by about {usd(perPoint)} a month. Your own rate depends
                  on your credit, your down payment, and your lender, and it can be better than the average.
                </p>
              </div>
              <div className="border-t border-line pt-6 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-12">
                <h3 className="text-[1.6rem]">If you are deciding now</h3>
                <ul className="mt-3 space-y-3 text-ink/90">
                  <li><strong>Buying:</strong> shop the payment, not only the price. Ask a lender about rate buydowns and first-time buyer programs before you rule a house in or out.</li>
                  <li><strong>Selling:</strong> buyers are working with tighter budgets than last year. A fair first price brings offers; a hopeful one sits.</li>
                  <li><strong>Both:</strong> the rate you have on your current mortgage is part of the math. Michelle can walk through it with you.</li>
                </ul>
                <Link href="/tools#payment" className="link tap mt-3 font-semibold">
                  Try your own numbers<span aria-hidden className="arrow">→</span>
                </Link>
              </div>
            </div>
            <SourceLine source={rates.source}>
              The dollar examples are arithmetic on those rates: loan payment only, before property tax and
              insurance.
            </SourceLine>
          </section>

          <section aria-labelledby="state">
            <p className="eyebrow">Massachusetts · {state.period}</p>
            <h2 id="state" className="mt-3 text-[2.2rem] sm:text-[2.6rem]">Prices up a little, sales down</h2>
            <div className="figures mt-8 grid grid-cols-2 gap-x-8 gap-y-8 max-[359px]:grid-cols-1 lg:grid-cols-4">
              <Figure value={usd(state.singleFamilyMedian)} label="Median single-family price" note={`${change(state.singleFamilyMedianChange)} from a year earlier`} />
              <Figure value={usd(state.condoMedian)} label="Median condo price" note={`${change(state.condoMedianChange)} from a year earlier`} />
              <Figure value={state.singleFamilySales.toLocaleString("en-US")} label="Single-family homes sold" note={`${change(state.singleFamilySalesChange)}; condo sales ${change(state.condoSalesChange)}`} />
              <Figure value={state.singleFamilyInventory.toLocaleString("en-US")} label="Single-family homes for sale" note={`${change(state.singleFamilyInventoryChange)}; condos ${change(state.condoInventoryChange)}`} />
            </div>
            <p className="mt-8 max-w-3xl text-ink/90">
              A median is the middle sale: half sold for more, half for less. It tells you the direction of the
              market, not the value of any one house.
            </p>
            <SourceLine source={state.source} />
          </section>

          <section aria-labelledby="cape">
            <p className="eyebrow">Cape Cod · {counties.period}</p>
            <h2 id="cape" className="mt-3 text-[2.2rem] sm:text-[2.6rem]">Prices up, and little for sale</h2>
            <p className="mt-4 max-w-3xl text-ink/90">
              Single-family homes in {capeCounty.name}, which is {capeCounty.covers}, compared with the same months of
              2025.
            </p>
            <div className="figures mt-8 grid grid-cols-2 gap-x-8 gap-y-8 max-[359px]:grid-cols-1 lg:grid-cols-4">
              <Figure value={usd(capeCounty.ytd.median)} label="Median price" note={`${change(capeCounty.ytd.medianChange)} from a year earlier`} />
              <Figure value={capeCounty.ytd.closed.toLocaleString("en-US")} label="Homes sold" note={change(capeCounty.ytd.closedChange)} />
              <Figure value={capeCounty.inventory.homes.toLocaleString("en-US")} label="For sale at the end of November" note={`${change(capeCounty.inventory.change)}; about ${capeCounty.inventory.monthsSupply} months of supply`} />
              <Figure value={`${capeCounty.ytd.listPct}%`} label="Of the first asking price" note={`after about ${capeCounty.ytd.days} days`} />
            </div>
            <p className="mt-8 max-w-3xl text-ink/90">
              In November alone the median was {usd(capeCounty.month.median)}, {change(capeCounty.month.medianChange)}, on{" "}
              {capeCounty.month.closed} sales, which were {change(capeCounty.month.closedChange)}. One month with few
              sales can swing a long way, so the figures above use the whole year so far.
            </p>
            <SourceLine source={counties.source} />

            <h3 className="mt-14 text-[1.9rem]">Falmouth and the Upper Cape, town by town</h3>
            <p className="mt-3 max-w-3xl text-ink/90">
Single-family homes, {cape.period}, compared with the same months of 2025.
            </p>

            <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:hidden">
              {cape.towns.map((t) => (
                <div key={t.name} className="border border-line bg-white p-5">
                  <h4 className="font-serif text-[1.6rem] text-navy">
                    <Link href={t.href} className="link">{t.name}</Link>
                  </h4>
                  <p className="mt-2 font-serif text-[2.2rem] leading-none text-navy tabular-nums">{usd(t.median)}</p>
                  <p className="mt-1 text-base text-shingle-deep">median price, {change(t.medianChange)}</p>
                  <dl className="mt-4 grid grid-cols-3 gap-3 border-t border-line pt-4 text-base">
                    <div><dt className="text-shingle-deep">Sold</dt><dd className="font-semibold text-navy">{t.closed}</dd></div>
                    <div><dt className="text-shingle-deep">Days</dt><dd className="font-semibold text-navy">{t.days}</dd></div>
                    <div><dt className="text-shingle-deep">Of asking</dt><dd className="font-semibold text-navy">{t.listPct.toFixed(1)}%</dd></div>
                  </dl>
                </div>
              ))}
            </div>

            <table className="mt-8 hidden w-full border-collapse text-left lg:table">
              <caption className="sr-only">Single-family home sales by town, {cape.period}</caption>
              <thead>
                <tr className="border-b border-navy text-base text-shingle-deep">
                  <th scope="col" className="py-3 pr-4 font-semibold">Town</th>
                  <th scope="col" className="py-3 pr-4 font-semibold">Median price</th>
                  <th scope="col" className="py-3 pr-4 font-semibold">From a year earlier</th>
                  <th scope="col" className="py-3 pr-4 font-semibold">Homes sold</th>
                  <th scope="col" className="py-3 pr-4 font-semibold">Days to sell</th>
                  <th scope="col" className="py-3 font-semibold">Share of first asking price</th>
                </tr>
              </thead>
              <tbody>
                {cape.towns.map((t) => (
                  <tr key={t.name} className="border-b border-line">
                    <th scope="row" className="py-4 pr-4 font-serif text-[1.45rem] font-normal">
                      <Link href={t.href} className="link">{t.name}</Link>
                    </th>
                    <td className="py-4 pr-4 font-serif text-[1.45rem] text-navy tabular-nums">{usd(t.median)}</td>
                    <td className="py-4 pr-4">{change(t.medianChange)}</td>
                    <td className="py-4 pr-4 tabular-nums">{t.closed}</td>
                    <td className="py-4 pr-4 tabular-nums">{t.days}</td>
                    <td className="py-4 tabular-nums">{t.listPct.toFixed(1)}%</td>
                  </tr>
                ))}
              </tbody>
            </table>

            <p className="mt-6 max-w-3xl text-ink/90">
              Town numbers come from a small number of sales, so one unusual house can move them. For the last few
              months on your own street, ask Michelle.
            </p>
            <SourceLine source={cape.source} />
          </section>

          <section aria-labelledby="south">
            <p className="eyebrow">South Shore · {counties.period}</p>
            <h2 id="south" className="mt-3 text-[2.2rem] sm:text-[2.6rem]">Steady prices, more to choose from</h2>
            <p className="mt-4 max-w-3xl text-ink/90">
              Single-family homes in the two counties Michelle works on the South Shore, compared with the same
              months of 2025.
            </p>
            <div className="mt-8 grid gap-5 md:grid-cols-2">
              {counties.southShore.map((c) => (
                <div key={c.name} className="border border-line bg-white p-6 sm:p-7">
                  <h3 className="text-[1.75rem]">{c.name}</h3>
                  <p className="text-base text-shingle-deep">{c.covers}</p>
                  <p className="mt-4 font-serif text-[2.6rem] leading-none text-navy tabular-nums">{usd(c.ytd.median)}</p>
                  <p className="mt-1.5 text-base text-shingle-deep">median price, {change(c.ytd.medianChange)} from a year earlier</p>
                  <dl className="mt-5 grid grid-cols-2 gap-x-6 gap-y-4 border-t border-line pt-5 text-base">
                    <div><dt className="text-shingle-deep">Homes sold</dt><dd className="font-semibold text-navy">{c.ytd.closed.toLocaleString("en-US")}, {change(c.ytd.closedChange)}</dd></div>
                    <div><dt className="text-shingle-deep">For sale, end of November</dt><dd className="font-semibold text-navy">{c.inventory.homes}, {change(c.inventory.change)}</dd></div>
                    <div><dt className="text-shingle-deep">Days to sell</dt><dd className="font-semibold text-navy">{c.ytd.days}</dd></div>
                    <div><dt className="text-shingle-deep">Of first asking price</dt><dd className="font-semibold text-navy">{c.ytd.listPct.toFixed(1)}%</dd></div>
                  </dl>
                  <p className="mt-5 text-base text-shingle-deep">
                    November alone: {usd(c.month.median)} on {c.month.closed} sales.
                  </p>
                </div>
              ))}
            </div>
            <h3 className="mt-14 text-[1.9rem]">Easton and Greater Brockton, town by town</h3>
            <p className="mt-3 max-w-3xl text-ink/90">Single-family homes, {townPeriod}, compared with the same months of 2025.</p>
            <ul className="mt-6 border-t border-line lg:hidden">
              {southShoreTownNames.map((name) => {
                const t = townFacts[name];
                return (
                  <li key={name} className="flex flex-wrap items-baseline justify-between gap-x-4 border-b border-line py-3">
                    <Link href={`/south-shore#${name.toLowerCase().replace(/ /g, "-")}`} className="link font-serif text-[1.3rem]">{name}</Link>
                    <span className="text-base text-shingle-deep">
                      <span className="font-serif text-[1.3rem] text-navy tabular-nums">{usd(t.median)}</span>, {change(t.medianChange)} · {t.days} days
                    </span>
                  </li>
                );
              })}
            </ul>
            <div className="mt-6 hidden lg:block">
              <table className="w-full border-collapse text-left">
                <caption className="sr-only">Single-family home sales by South Shore town, {townPeriod}</caption>
                <thead>
                  <tr className="border-b border-navy text-base text-shingle-deep">
                    <th scope="col" className="py-3 pr-4 font-semibold">Town</th>
                    <th scope="col" className="py-3 pr-4 font-semibold">Median price</th>
                    <th scope="col" className="py-3 pr-4 font-semibold">From a year earlier</th>
                    <th scope="col" className="py-3 pr-4 font-semibold">Homes sold</th>
                    <th scope="col" className="py-3 font-semibold">Days to sell</th>
                  </tr>
                </thead>
                <tbody>
                  {southShoreTownNames.map((name) => {
                    const t = townFacts[name];
                    return (
                      <tr key={name} className="border-b border-line">
                        <th scope="row" className="py-3 pr-4 font-serif text-[1.3rem] font-normal">
                          <Link href={`/south-shore#${name.toLowerCase().replace(/ /g, "-")}`} className="link">{name}</Link>
                        </th>
                        <td className="py-3 pr-4 font-serif text-[1.3rem] text-navy tabular-nums">{usd(t.median)}</td>
                        <td className="py-3 pr-4">{change(t.medianChange)}</td>
                        <td className="py-3 pr-4 tabular-nums">{t.closed}</td>
                        <td className="py-3 tabular-nums">{t.days}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
            <p className="mt-6 max-w-3xl text-ink/90">
              Each town name opens its profile, with history, household income, and links to the reports. For your
              own street, ask Michelle.
            </p>
            <p className="mt-2 flex flex-wrap items-center gap-x-6 gap-y-1">
              <Link href="/home-value" className="link tap font-semibold">
                Ask what your home is worth<span aria-hidden className="arrow">→</span>
              </Link>
              <a href={telHref} className="link tap font-semibold">or call {site.phone}</a>
            </p>
            <SourceLine source={townSources[0]}>County figures are from the same association&rsquo;s county report.</SourceLine>
          </section>

          <section aria-labelledby="letter" className="grid gap-8 border-t border-line pt-14 md:grid-cols-2 md:items-center md:gap-12">
            <div>
              <p className="eyebrow">By email</p>
              <h2 id="letter" className="mt-3 text-[2.2rem] sm:text-[2.6rem]">Get the next update by email</h2>
              <p className="mt-4 max-w-md text-ink/90">A short note when the numbers change. No spam. Stop any time.</p>
            </div>
            <div className="border border-line bg-white p-6 sm:p-8">
              <SubscribeForm source="/market-report" />
            </div>
          </section>

          <section aria-labelledby="sources" className="max-w-3xl text-base text-shingle-deep">
            <h2 id="sources" className="font-sans text-base font-semibold tracking-[0.14em] text-navy uppercase">Sources and how the numbers are checked</h2>
            <p className="mt-4">
              Each figure on this page was read from the report listed below on {market.checked}. Nothing is
              estimated or filled in. Where a number could not be traced to a published report, it was left out.
            </p>
            <ul className="mt-4 space-y-3">
              {[...marketSources, ...townSources].map((s) => (
                <li key={s.detail}>
                  <a href={s.url} target="_blank" rel="noopener" className="link font-semibold text-navy">
                    {s.name}
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                  . {s.detail}.
                </li>
              ))}
            </ul>
            <p className="mt-5">
              These are published statistics for the whole market, not a record of Michelle&rsquo;s own sales, and
              not a valuation of any property. Rates and prices change; check the date beside each figure.
            </p>
          </section>
        </div>
      </Container>
    </>
  );
}
