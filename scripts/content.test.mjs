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
