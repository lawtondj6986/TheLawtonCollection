// Tests for the calculator math. Run with: npm test
import test from "node:test";
import assert from "node:assert/strict";
import { affordablePrice, calculators, deedExcise, getCalculator, monthlyPayment, summarize, usd } from "../lib/calc.ts";

const near = (actual, expected, tolerance = 1) => assert.ok(Math.abs(actual - expected) <= tolerance, `${actual} is not within ${tolerance} of ${expected}`);
const result = (id, values, label) => {
  const calc = getCalculator(id);
  return calc.compute({ ...calc.defaults, ...values }).find((r) => r.label === label)?.value;
};

test("monthly payment matches the standard loan formula", () => {
  near(monthlyPayment(405000, 6.5, 30), 2559.88, 0.01);
  near(monthlyPayment(200000, 5, 15), 1581.59, 0.01);
  assert.equal(monthlyPayment(120000, 0, 10), 1000); // no interest: straight division
  assert.equal(monthlyPayment(0, 6.5, 30), 0);
  assert.equal(monthlyPayment(100000, 6.5, 0), 0);
});

test("deed excise uses the right rate on each side of the bridge", () => {
  near(deedExcise(600000, "south_shore"), 2736, 0.001); // $4.56 per $1,000
  near(deedExcise(600000, "cape"), 3888, 0.001); // $6.48 per $1,000 in Barnstable County
  near(deedExcise(450250, "south_shore"), 901 * 2.28, 0.001); // rounds up to the next $500
  assert.equal(deedExcise(0, "cape"), 0);
});

test("affordability follows the 28% and 36% guidelines", () => {
  const plain = affordablePrice(120000, 0, 0, 6.5, 30);
  near(plain.budget, 2800, 0.01);
  assert.equal(plain.limitedByDebt, false);
  const indebted = affordablePrice(120000, 1500, 0, 6.5, 30);
  near(indebted.budget, 2100, 0.01);
  assert.equal(indebted.limitedByDebt, true);
  assert.equal(affordablePrice(30000, 5000, 0, 6.5, 30).price, 0); // debts above the limit: no budget, never negative
  assert.ok(affordablePrice(120000, 0, 50000, 6.5, 30).price > plain.price); // savings raise the price
});

test("payment calculator adds tax, insurance, and fees", () => {
  assert.equal(result("payment", {}, "Estimated monthly payment"), "$3,160");
  assert.equal(result("payment", { hoa: 300 }, "Estimated monthly payment"), "$3,460");
  assert.equal(result("payment", { down: 100 }, "Loan payment"), "$0");
  assert.equal(result("payment", { pmi: 150 }, "Estimated monthly payment"), "$3,310");
  // 10% of 450,000 down plus 9,000 closing costs
  assert.equal(result("payment", {}, "Cash needed at closing"), "$54,000");
});

test("seller net subtracts every cost", () => {
  // 600,000 - 180,000 payoff - 30,000 commission - 3,888 deed tax - 2,500 closing
  assert.equal(result("net", { price: 600000, area: "cape" }, "Estimated cash to you"), "$383,612");
  assert.equal(result("net", { price: 600000, area: "south_shore" }, "Massachusetts deed tax"), "$2,736");
  // Owing more than the sale brings: said in words, not as a negative number.
  // 150,000 payoff + 5,000 commission + 456 deed tax + 2,500 closing - 100,000
  assert.equal(result("net", { price: 100000, payoff: 150000 }, "You would need to bring"), "$57,956");
});

test("two- or three-family counts rent only for the months it comes in", () => {
  assert.equal(result("multi", { rent: 2400, vacancy: 0 }, "Rent you can count on"), "$2,400");
  assert.equal(result("multi", { rent: 2400, vacancy: 3 }, "Rent you can count on"), "$1,800");
  assert.equal(result("multi", { rent: 2400, vacancy: 99 }, "Rent you can count on"), "$0");
});

test("every calculator survives empty and odd input", () => {
  for (const calc of calculators) {
    const blank = Object.fromEntries(Object.keys(calc.defaults).map((k) => [k, ""]));
    for (const values of [blank, calc.defaults, Object.fromEntries(Object.keys(calc.defaults).map((k) => [k, -5]))]) {
      for (const row of calc.compute(values)) {
        assert.ok(!/NaN|Infinity|undefined/.test(row.value), `${calc.id} / ${row.label}: ${row.value}`);
      }
    }
    assert.ok(summarize(calc, calc.defaults).length < 1800, `${calc.id} summary fits the notes box`);
  }
});

test("money is formatted plainly", () => {
  assert.equal(usd(1234.5), "$1,235");
  assert.equal(usd(-50), "-$50");
  assert.equal(usd(NaN), "—");
});

test("interest over the whole loan is every payment minus the amount borrowed", () => {
  const loan = 450000 * 0.9;
  const expected = monthlyPayment(loan, 6.5, 30) * 360 - loan;
  assert.equal(result("payment", {}, "Interest over the whole loan"), usd(expected));
  assert.equal(result("payment", { down: 100 }, "Interest over the whole loan"), "$0");
});

const first = (id, values) => {
  const calc = getCalculator(id);
  return calc.compute({ ...calc.defaults, ...values })[0];
};

test("results never show a minus sign where plain words are clearer", () => {
  const owing = first("net", { payoff: 900000 });
  assert.equal(owing.label, "You would need to bring");
  assert.ok(!owing.value.includes("-"));

  const landlord = first("multi", { rent: 9000 });
  assert.equal(landlord.label, "Left over each month");
  assert.ok(!landlord.value.includes("-"));

  const stretched = first("afford", { debts: 5000 });
  assert.equal(stretched.value, "—");
  assert.match(stretched.note, /lender/);
});

test("no calculator produces a broken number from empty, zero, or very large input", () => {
  for (const calc of calculators) {
    const tries = [Object.fromEntries(calc.fields.map((f) => [f.key, f.kind === "select" ? calc.defaults[f.key] : ""]))];
    for (const f of calc.fields) {
      if (f.kind === "select") continue;
      for (const value of ["", 0, f.kind === "percent" ? 100 : f.kind === "number" ? 12 : 100000000]) tries.push({ ...calc.defaults, [f.key]: value });
    }
    for (const values of tries) {
      const text = calc.compute(values).map((r) => `${r.value} ${r.note ?? ""}`).join(" ") + summarize(calc, values);
      assert.doesNotMatch(text, /NaN|Infinity|undefined|-\$/, `${calc.id}: ${JSON.stringify(values)}`);
    }
  }
});
