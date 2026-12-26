// Tests that keep the written guides honest. Run with: npm test
import test from "node:test";
import assert from "node:assert/strict";
import { glossary, termId } from "../content/glossary.ts";
import { checklists } from "../content/checklists.ts";
import { deedExcise } from "../lib/calc.ts";

const allText = [
  ...glossary.flatMap((t) => [t.term, t.also ?? "", t.meaning]),
  ...checklists.flatMap((c) => [c.title, c.intro, ...c.groups.flatMap((g) => [g.heading, ...g.items])]),
].join("\n");

test("glossary is alphabetical with unique anchors", () => {
  const key = (t) => t.term.replace(/^[^a-z]+/i, "").toLowerCase();
  const sorted = [...glossary].sort((a, b) => key(a).localeCompare(key(b)));
  assert.deepEqual(glossary.map((t) => t.term), sorted.map((t) => t.term));
  const ids = glossary.map((t) => termId(t.term));
  assert.equal(new Set(ids).size, ids.length);
});

test("deed tax rates in the glossary match the calculator", () => {
  const meaning = glossary.find((t) => t.term === "Deed tax").meaning;
  assert.ok(meaning.includes(`$${(deedExcise(1000, "south_shore")).toFixed(2)}`), "South Shore rate");
  assert.ok(meaning.includes(`$${(deedExcise(1000, "cape")).toFixed(2)}`), "Cape rate");
});

test("guides follow the tone rules", () => {
  for (const banned of ["stunning", "must-see", "luxury", "private client", "masterpiece", "!"]) {
    assert.ok(!allText.toLowerCase().includes(banned), `found "${banned}"`);
  }
});

test("every checklist item is one short line", () => {
  for (const list of checklists) for (const group of list.groups) for (const item of group.items) {
    assert.ok(item.length <= 170, item);
  }
});

test("links from the Start here page point at real anchors", () => {
  assert.ok(glossary.some((t) => termId(t.term) === "probate"));
  assert.deepEqual(checklists.map((c) => c.id), ["selling", "buying"]);
});

// The market update only prints figures that carry a source and a date.
import { market, marketSources } from "../content/market.ts";
import { capeTownNames, southShoreTownNames, townChecked, townFacts, townSources } from "../content/towns.ts";

test("every market figure has a source, a link, and a date", () => {
  for (const s of marketSources) {
    assert.ok(s.name && s.detail, "source needs a name and detail");
    assert.match(s.url, /^https:\/\//);
    assert.match(s.detail, /20\d\d/, `${s.name}: the detail must say which period it covers`);
  }
  assert.match(market.asOf, /20\d\d/);
  assert.match(market.checked, /20\d\d/, "say when the figures were checked");
  assert.match(market.rates.date, /20\d\d/);
  assert.ok(market.rates.thirtyYear > 0 && market.rates.thirtyYear < 20);
  for (const county of [market.counties.cape, ...market.counties.southShore]) {
    assert.ok(county.ytd.median > 100000 && county.ytd.closed > 0 && county.inventory.homes > 0, county.name);
    assert.ok(county.ytd.listPct > 50 && county.ytd.listPct < 120, county.name);
  }
});

test("every town profile has complete figures and links to its sources", () => {
  const names = [...southShoreTownNames, ...capeTownNames];
  assert.equal(names.length, 13);
  for (const name of names) {
    const town = townFacts[name];
    assert.ok(town, name);
    assert.ok(town.closed > 0 && town.median > 100000 && town.days > 0, name);
    assert.ok(town.listPct > 50 && town.listPct < 120, name);
    assert.ok(town.population > 1000 && town.income > 20000, name);
    assert.ok(town.history.length > 40 && /\d{4}/.test(town.incorporated), name);
    for (const url of Object.values(town.links)) assert.match(url, /^https:\/\//, name);
  }
  for (const s of townSources) assert.ok(s.name && s.detail && /^https:\/\//.test(s.url));
  assert.match(townChecked, /20\d\d/);
});

test("no sold homes are listed unless Michelle adds her own", () => {
  for (const sale of market.recentSales) {
    assert.ok(sale.town && sale.kind && sale.closed && sale.price > 0);
  }
});
