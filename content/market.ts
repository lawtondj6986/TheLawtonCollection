// The market update. Every figure here was read from the source named
// beside it, on the date shown. Nothing is estimated or filled in.
//
// To publish a new update: change the numbers and dates below, keep each
// `source` accurate, and leave out anything you cannot point to. Michelle
// can add her own closed sales to `recentSales`; while that list is empty
// the page does not show a "recently sold" section at all.

export type Source = { name: string; detail: string; url: string };

export const market = {
  edition: "December 2026",
  // The date the newest figure on the page was published.
  asOf: "December 24, 2026",
  // The date each figure was read from its original report.
  checked: "December 25, 2026",

  rates: {
    date: "December 24, 2026",
    thirtyYear: 7.21,
    fifteenYear: 6.59,
    weekBefore: 7.15,
    yearAgo: 6.18,
    source: {
      name: "Freddie Mac",
      detail: "Primary Mortgage Market Survey, week of December 24, 2026",
      url: "https://www.freddiemac.com/pmms",
    } satisfies Source,
  },

  // Statewide, November 2026 compared with November 2025.
  state: {
    period: "November 2026",
    singleFamilyMedian: 675000,
    singleFamilyMedianChange: 2.3,
    condoMedian: 549000,
    condoMedianChange: 3.8,
    singleFamilySalesChange: -9.5,
    condoSalesChange: -13.2,
    singleFamilyInventoryChange: 3.4,
    condoInventoryChange: 4.8,
    source: {
      name: "Massachusetts Association of REALTORS®",
      detail: "November 2026 figures, as reported by Boston Agent Magazine on December 21, 2026",
      url: "https://bostonagentmagazine.com/2026/12/21/mar-november-data/",
    } satisfies Source,
  },

  // Single-family homes, January through March 2026 compared with the
  // same months of 2025. This is the newest report on the association's
  // public statistics site.
  cape: {
    period: "January through March 2026",
    edition: "March 2026",
    county: { closed: 433, closedChange: -11.5, median: 760000, medianChange: 1.3, days: 69, listPct: 94.4 },
    // End of March 2026.
    inventory: { homes: 464, change: -21.8, monthsSupply: 2.1 },
    towns: [
      { name: "Falmouth", href: "/cape-cod", closed: 67, median: 830000, medianChange: -3.5, days: 50, listPct: 95.6 },
      { name: "Mashpee", href: "/cape-cod/mashpee", closed: 30, median: 739000, medianChange: -7.6, days: 102, listPct: 95.0 },
      { name: "Bourne", href: "/cape-cod/bourne", closed: 20, median: 651500, medianChange: 9.4, days: 83, listPct: 94.4 },
      { name: "Barnstable", href: "/cape-cod/barnstable", closed: 83, median: 690000, medianChange: -4.2, days: 59, listPct: 94.8 },
    ],
    source: {
      name: "Cape Cod & Islands Association of REALTORS®",
      detail: "Local Market Update, March 2026, for Barnstable County, Falmouth, Mashpee, Bourne, and Barnstable",
      url: "https://capecod.stats.10kresearch.com/reports",
    } satisfies Source,
  },

  // Michelle's own closed sales, added by her. Empty means not shown.
  recentSales: [] as { town: string; kind: string; closed: string; price: number }[],
};

export const marketSources: Source[] = [market.rates.source, market.state.source, market.cape.source];
