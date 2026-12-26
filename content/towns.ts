// Town facts for the community profiles and the market update.
//
// Every number was read from the source named in `townSources`:
// - median, closed, days, listPct, forSale: the Massachusetts Association
//   of REALTORS® Local Market Update for each town, November 2026.
//   Single-family homes, January through November 2026, with the change
//   from the same months of 2025. `forSale` is the count at the end of
//   November.
// - population: U.S. Census Bureau, 2020 Census.
// - income: U.S. Census Bureau, American Community Survey 2020–2024,
//   median household income. It is a survey estimate; in the smallest
//   towns it can be off by many thousands of dollars.
// To update: open each link, copy the new numbers, and change the dates.

import type { Source } from "./market";

export type TownFacts = {
  name: string;
  county: string;
  incorporated: string;
  history: string;
  population: number;
  income: number;
  median: number;
  medianChange: number;
  closed: number;
  closedChange: number;
  days: number;
  listPct: number;
  forSale: number;
  links: { history: string; census: string; report: string };
};

export const townPeriod = "January through November 2026";
export const townChecked = "December 26, 2026";

export const townFacts: Record<string, TownFacts> = {
  "Brockton": {
    name: "Brockton",
    county: "Plymouth County",
    incorporated: "1821 as a town, 1881 as a city",
    history: "Brockton was part of Bridgewater until 1821, when it became the town of North Bridgewater. It took the name Brockton in 1874 and grew into one of the country’s great shoe-making cities. Boxers Rocky Marciano and Marvin Hagler made it the City of Champions.",
    population: 105643,
    income: 80115,
    median: 515000,
    medianChange: 2.0,
    closed: 442,
    closedChange: -13.3,
    days: 38,
    listPct: 100.0,
    forSale: 132,
    links: {
      history: "https://en.wikipedia.org/wiki/Brockton,_Massachusetts",
      census: "https://data.census.gov/profile?g=060XX00US2502309000",
      report: "https://marketstatsreports.showingtime.com/MAR_z4jps/sst/202611/Brockton.pdf",
    },
  },
  "Easton": {
    name: "Easton",
    county: "Bristol County",
    incorporated: "1725",
    history: "Easton became a town in 1725. The Ames family’s shovel works made North Easton known across the country in the 1800s, and left it a group of stone buildings by the architect H. H. Richardson. Stonehill College is here.",
    population: 25058,
    income: 124271,
    median: 765000,
    medianChange: -1.2,
    closed: 151,
    closedChange: 18.0,
    days: 53,
    listPct: 98.1,
    forSale: 42,
    links: {
      history: "https://en.wikipedia.org/wiki/Easton,_Massachusetts",
      census: "https://data.census.gov/profile?g=060XX00US2500520100",
      report: "https://marketstatsreports.showingtime.com/MAR_z4jps/sst/202611/Easton.pdf",
    },
  },
  "West Bridgewater": {
    name: "West Bridgewater",
    county: "Plymouth County",
    incorporated: "1822",
    history: "West Bridgewater is where old Bridgewater began in the 1650s. It became its own town in 1822 and has kept its farms and open land.",
    population: 7707,
    income: 123406,
    median: 650000,
    medianChange: 13.0,
    closed: 41,
    closedChange: -22.6,
    days: 58,
    listPct: 98.8,
    forSale: 13,
    links: {
      history: "https://en.wikipedia.org/wiki/West_Bridgewater,_Massachusetts",
      census: "https://data.census.gov/profile?g=060XX00US2502375260",
      report: "https://marketstatsreports.showingtime.com/MAR_z4jps/sst/202611/West-Bridgewater.pdf",
    },
  },
  "East Bridgewater": {
    name: "East Bridgewater",
    county: "Plymouth County",
    incorporated: "1823",
    history: "East Bridgewater was the last of the three towns to split from Bridgewater, in 1823. Its town common is still the center of things.",
    population: 14440,
    income: 133853,
    median: 600000,
    medianChange: -1.7,
    closed: 87,
    closedChange: -3.3,
    days: 39,
    listPct: 98.4,
    forSale: 23,
    links: {
      history: "https://en.wikipedia.org/wiki/East_Bridgewater,_Massachusetts",
      census: "https://data.census.gov/profile?g=060XX00US2502318455",
      report: "https://marketstatsreports.showingtime.com/MAR_z4jps/sst/202611/East-Bridgewater.pdf",
    },
  },
  "Bridgewater": {
    name: "Bridgewater",
    county: "Plymouth County",
    incorporated: "1656",
    history: "Bridgewater became a town in 1656, one of the oldest in Plymouth County. Bridgewater State University, founded in 1840, sits in the middle of it.",
    population: 28633,
    income: 112651,
    median: 650000,
    medianChange: 0.0,
    closed: 167,
    closedChange: 17.6,
    days: 35,
    listPct: 99.9,
    forSale: 49,
    links: {
      history: "https://en.wikipedia.org/wiki/Bridgewater,_Massachusetts",
      census: "https://data.census.gov/profile?g=060XX00US2502308130",
      report: "https://marketstatsreports.showingtime.com/MAR_z4jps/sst/202611/Bridgewater.pdf",
    },
  },
  "Stoughton": {
    name: "Stoughton",
    county: "Norfolk County",
    incorporated: "1726",
    history: "Stoughton became a town in 1726 and is named for William Stoughton. The Old Stoughton Musical Society, founded in 1786, still sings here.",
    population: 29281,
    income: 104794,
    median: 660000,
    medianChange: 4.8,
    closed: 159,
    closedChange: -8.1,
    days: 31,
    listPct: 100.8,
    forSale: 31,
    links: {
      history: "https://en.wikipedia.org/wiki/Stoughton,_Massachusetts",
      census: "https://data.census.gov/profile?g=060XX00US2502167945",
      report: "https://marketstatsreports.showingtime.com/MAR_z4jps/sst/202611/Stoughton.pdf",
    },
  },
  "Avon": {
    name: "Avon",
    county: "Norfolk County",
    incorporated: "1888",
    history: "Avon was East Stoughton until it became its own town in 1888. It is one of the smallest towns in the area.",
    population: 4777,
    income: 130625,
    median: 580000,
    medianChange: 4.1,
    closed: 23,
    closedChange: -14.8,
    days: 46,
    listPct: 97.8,
    forSale: 8,
    links: {
      history: "https://en.wikipedia.org/wiki/Avon,_Massachusetts",
      census: "https://data.census.gov/profile?g=060XX00US2502102935",
      report: "https://marketstatsreports.showingtime.com/MAR_z4jps/sst/202611/Avon.pdf",
    },
  },
  "Whitman": {
    name: "Whitman",
    county: "Plymouth County",
    incorporated: "1875",
    history: "Whitman became a town in 1875 as South Abington and took its present name in 1886. The chocolate chip cookie was invented here, at the Toll House Inn.",
    population: 15121,
    income: 108933,
    median: 571975,
    medianChange: 8.6,
    closed: 77,
    closedChange: -1.3,
    days: 38,
    listPct: 100.6,
    forSale: 19,
    links: {
      history: "https://en.wikipedia.org/wiki/Whitman,_Massachusetts",
      census: "https://data.census.gov/profile?g=060XX00US2502379530",
      report: "https://marketstatsreports.showingtime.com/MAR_z4jps/sst/202611/Whitman.pdf",
    },
  },
  "Abington": {
    name: "Abington",
    county: "Plymouth County",
    incorporated: "1712",
    history: "Abington became a town in 1712. Island Grove, by the pond, was a gathering place for anti-slavery meetings before the Civil War.",
    population: 17062,
    income: 125400,
    median: 645000,
    medianChange: 4.9,
    closed: 102,
    closedChange: -6.4,
    days: 40,
    listPct: 99.1,
    forSale: 8,
    links: {
      history: "https://en.wikipedia.org/wiki/Abington,_Massachusetts",
      census: "https://data.census.gov/profile?g=060XX00US2502300170",
      report: "https://marketstatsreports.showingtime.com/MAR_z4jps/sst/202611/Abington.pdf",
    },
  },
  "Falmouth": {
    name: "Falmouth",
    county: "Barnstable County",
    incorporated: "1686",
    history: "Falmouth became a town in 1686. Katharine Lee Bates, who wrote “America the Beautiful,” was born here, and Woods Hole grew into a world center for ocean science.",
    population: 32517,
    income: 93043,
    median: 970000,
    medianChange: 6.6,
    closed: 378,
    closedChange: -9.1,
    days: 55,
    listPct: 96.0,
    forSale: 99,
    links: {
      history: "https://en.wikipedia.org/wiki/Falmouth,_Massachusetts",
      census: "https://data.census.gov/profile?g=060XX00US2500123105",
      report: "https://marketstatsreports.showingtime.com/MAR_z4jps/sst/202611/Falmouth.pdf",
    },
  },
  "Mashpee": {
    name: "Mashpee",
    county: "Barnstable County",
    incorporated: "1870",
    history: "Mashpee is the homeland of the Mashpee Wampanoag people, who have lived here for thousands of years. It became a town in 1870.",
    population: 15060,
    income: 95299,
    median: 850000,
    medianChange: 1.2,
    closed: 333,
    closedChange: 4.4,
    days: 62,
    listPct: 94.8,
    forSale: 67,
    links: {
      history: "https://en.wikipedia.org/wiki/Mashpee,_Massachusetts",
      census: "https://data.census.gov/profile?g=060XX00US2500139100",
      report: "https://marketstatsreports.showingtime.com/MAR_z4jps/sst/202611/Mashpee.pdf",
    },
  },
  "Bourne": {
    name: "Bourne",
    county: "Barnstable County",
    incorporated: "1884",
    history: "Bourne split from Sandwich and became a town in 1884. The Cape Cod Canal opened through it in 1914.",
    population: 20452,
    income: 91058,
    median: 705000,
    medianChange: 12.8,
    closed: 191,
    closedChange: 6.1,
    days: 55,
    listPct: 96.1,
    forSale: 37,
    links: {
      history: "https://en.wikipedia.org/wiki/Bourne,_Massachusetts",
      census: "https://data.census.gov/profile?g=060XX00US2500107175",
      report: "https://marketstatsreports.showingtime.com/MAR_z4jps/sst/202611/Bourne.pdf",
    },
  },
  "Barnstable": {
    name: "Barnstable",
    county: "Barnstable County",
    incorporated: "1639",
    history: "Barnstable became a town in 1639 and is the county seat. Its seven villages grew up around harbors on both sides of the Cape.",
    population: 48916,
    income: 91982,
    median: 742000,
    medianChange: 0.6,
    closed: 401,
    closedChange: -7.8,
    days: 55,
    listPct: 95.3,
    forSale: 131,
    links: {
      history: "https://en.wikipedia.org/wiki/Barnstable,_Massachusetts",
      census: "https://data.census.gov/profile?g=060XX00US2500103690",
      report: "https://marketstatsreports.showingtime.com/MAR_z4jps/sst/202611/Barnstable.pdf",
    },
  },
};

export const southShoreTownNames = ["Easton", "Brockton", "West Bridgewater", "East Bridgewater", "Bridgewater", "Stoughton", "Avon", "Whitman", "Abington"] as const;
export const capeTownNames = ["Falmouth", "Mashpee", "Bourne", "Barnstable"] as const;

export const townSources: Source[] = [
  {
    name: "Massachusetts Association of REALTORS®",
    detail: "Local Market Update by town, November 2026: single-family prices, sales, and days to sell",
    url: "https://marealtor.com/market-data",
  },
  {
    name: "U.S. Census Bureau",
    detail: "2020 Census for population; American Community Survey 2020–2024 for median household income",
    url: "https://data.census.gov",
  },
];
