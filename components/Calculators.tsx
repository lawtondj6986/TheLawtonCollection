"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { PrintButton } from "./PrintButton";
import { affordablePrice, calculators, getCalculator, num, PREFILL_KEY, summarize, type Field, type Prefill, type Values } from "@/lib/calc";

const box =
  "flex min-h-13 items-center border border-line bg-white focus-within:border-navy focus-within:outline-2 focus-within:outline-brass";
const bare = "w-full min-w-0 bg-transparent px-3 py-3 text-[1.15rem] text-ink tabular-nums focus:outline-none";

function Input({ id, field, value, onChange }: { id: string; field: Field; value: number | string; onChange: (v: number | string) => void }) {
  if (field.kind === "select") {
    return (
      <div className={box}>
        <select id={id} value={String(value)} onChange={(e) => onChange(e.target.value)} className={bare}>
          {field.options.map((o) => (
            <option key={o.value} value={o.value}>
              {o.label}
            </option>
          ))}
        </select>
      </div>
    );
  }
  return (
    <div className={box}>
      {field.kind === "money" ? <span aria-hidden className="pl-3 text-[1.15rem] text-shingle-deep">$</span> : null}
      <input
        id={id}
        type="number"
        inputMode="decimal"
        min={0}
        step={field.step}
        value={value === "" ? "" : Number(value)}
        onChange={(e) => onChange(e.target.value === "" ? "" : Math.max(0, Number(e.target.value)))}
        aria-describedby={field.hint ? `${id}-hint` : undefined}
        className={bare}
      />
      {field.kind === "percent" ? <span aria-hidden className="pr-3 text-[1.15rem] text-shingle-deep">%</span> : null}
    </div>
  );
}

const STORE_KEY = "lc_calc";

export function Calculators() {
  const [activeId, setActiveId] = useState(calculators[0].id);
  const [all, setAll] = useState<Record<string, Values>>(() => Object.fromEntries(calculators.map((c) => [c.id, c.defaults])));
  const ready = useRef(false);

  // On arrival: open the calculator named in the link (/tools#net) and bring
  // back anything typed earlier in this visit.
  useEffect(() => {
    try {
      const saved = JSON.parse(sessionStorage.getItem(STORE_KEY) || "null") as Record<string, Values> | null;
      if (saved) setAll((prev) => Object.fromEntries(calculators.map((c) => [c.id, { ...prev[c.id], ...(saved[c.id] ?? {}) }])));
    } catch {}
    const open = () => {
      const id = window.location.hash.slice(1);
      if (calculators.some((c) => c.id === id)) setActiveId(id);
    };
    open();
    ready.current = true;
    window.addEventListener("hashchange", open);
    return () => window.removeEventListener("hashchange", open);
  }, []);

  useEffect(() => {
    if (!ready.current) return;
    try {
      sessionStorage.setItem(STORE_KEY, JSON.stringify(all));
    } catch {}
  }, [all]);

  function choose(id: string) {
    setActiveId(id);
    window.history.replaceState(null, "", `#${id}`);
  }

  function onTabKey(event: React.KeyboardEvent, index: number) {
    const step = event.key === "ArrowRight" ? 1 : event.key === "ArrowLeft" ? -1 : 0;
    if (!step) return;
    event.preventDefault();
    const next = calculators[(index + step + calculators.length) % calculators.length];
    choose(next.id);
    document.getElementById(`calc-tab-${next.id}`)?.focus();
  }

  const calc = getCalculator(activeId);
  const v = all[calc.id];
  const results = calc.compute(v);
  const set = (key: string, value: number | string) => setAll((prev) => ({ ...prev, [calc.id]: { ...prev[calc.id], [key]: value } }));
  const router = useRouter();

  // Carries the price from "What I can afford" into the payment calculator.
  function tryInPayment() {
    const cash = num(v, "cash");
    const price = Math.round(affordablePrice(num(v, "income"), num(v, "debts"), cash, num(v, "rate"), num(v, "term")).price / 1000) * 1000;
    if (price <= 0) return;
    const down = Math.min(100, Math.round((cash / price) * 10000) / 100);
    // Same tax-and-insurance assumption the affordability estimate used
    // (about 1.6% of the price a year), so the two answers agree.
    const tax = Math.round((price * 0.012) / 100) * 100;
    const ins = Math.round((price * 0.004) / 100) * 100;
    setAll((prev) => ({ ...prev, payment: { ...prev.payment, price, down, rate: v.rate, term: v.term, tax, ins } }));
    choose("payment");
    document.getElementById("calc-panel")?.scrollIntoView({ block: "start" });
  }

  // Hands the numbers to the contact form. Nothing is sent until the person
  // fills in their name and presses Send there.
  function sendToMichelle() {
    const prefill: Prefill = { purpose: calc.purpose, notes: summarize(calc, v), from: `/tools#${calc.id}` };
    try {
      sessionStorage.setItem(PREFILL_KEY, JSON.stringify(prefill));
    } catch {}
    router.push("/contact#message");
  }

  return (
    <div>
      <div role="tablist" aria-label="Calculators" className="grid grid-cols-2 gap-2 lg:grid-cols-4 print:hidden">
        {calculators.map((c, index) => {
          const selected = c.id === calc.id;
          return (
            <button
              key={c.id}
              type="button"
              role="tab"
              id={`calc-tab-${c.id}`}
              aria-selected={selected}
              aria-controls="calc-panel"
              tabIndex={selected ? 0 : -1}
              onClick={() => choose(c.id)}
              onKeyDown={(e) => onTabKey(e, index)}
              className={`min-h-14 border px-3 py-2 text-[1.05rem] leading-snug font-semibold ${
                selected ? "border-navy bg-navy text-salt" : "border-line bg-white text-navy hover:border-navy"
              }`}
            >
              {c.label}
            </button>
          );
        })}
      </div>

      <div id="calc-panel" role="tabpanel" aria-labelledby={`calc-tab-${calc.id}`} className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-2 lg:gap-14 print:mt-4 print:grid-cols-2 print:gap-8">
        <div>
          <h2 className="text-[2.1rem] sm:text-[2.4rem] print:text-[18pt]">{calc.title}</h2>
          <p className="mt-3 text-ink/90">{calc.intro}</p>
          {/* Phones: the answer sits here too, so it is visible while typing. */}
          <p aria-hidden className="sticky top-0 z-10 mt-5 flex items-baseline justify-between gap-4 border-b-2 border-brass bg-navy px-4 py-3 text-salt lg:hidden print:hidden">
            <span className="text-base leading-snug">{results[0].label}</span>
            <span className="font-serif text-[1.9rem] leading-none tabular-nums">{results[0].value}</span>
          </p>
          <form className="mt-7 grid grid-cols-1 gap-x-5 gap-y-5 sm:grid-cols-2 print:mt-3 print:grid-cols-2 print:gap-y-2" onSubmit={(e) => e.preventDefault()}>
            {calc.fields.map((f) => {
              const id = `calc-${calc.id}-${f.key}`;
              return (
                <div key={f.key} className={f.wide ? "sm:col-span-2" : ""}>
                  <label htmlFor={id} className="block font-semibold text-navy">
                    {f.label}
                  </label>
                  <div className="mt-1.5">
                    <Input id={id} field={f} value={v[f.key]} onChange={(value) => set(f.key, value)} />
                  </div>
                  {f.hint ? (
                    <p id={`${id}-hint`} className="mt-1 text-base text-shingle-deep">
                      {f.hint}
                    </p>
                  ) : null}
                </div>
              );
            })}
          </form>
        </div>

        <div className="lg:sticky lg:top-6 lg:self-start">
          <div className="border-t-2 border-brass bg-navy p-6 text-salt sm:p-9 print:border print:border-navy print:bg-white print:p-4 print:text-navy">
            <dl aria-live="polite" className="grid grid-cols-1 gap-x-8 gap-y-6 sm:grid-cols-2">
              {results.map((row) => (
                <div key={row.label} className={`border-t border-brass/50 pt-4 ${row.primary ? "border-t-0 pt-0 sm:col-span-2" : ""}`}>
                  <dt className={row.primary ? "text-[0.85rem] font-bold tracking-[0.14em] text-brass-light uppercase print:text-navy" : "text-base text-salt/85 print:text-navy"}>{row.label}</dt>
                  <dd className={`mt-1 font-serif leading-none tabular-nums ${row.primary ? "text-[3.2rem] sm:text-[4rem] print:text-[28pt]" : "text-[2rem] print:text-[16pt]"}`}>{row.value}</dd>
                  {row.note ? <dd className="mt-1.5 text-base text-salt/75 print:text-ink">{row.note}</dd> : null}
                </div>
              ))}
            </dl>
            {calc.id === "afford" ? (
              <button
                type="button"
                onClick={tryInPayment}
                className="mt-8 flex min-h-13 w-full items-center justify-center bg-salt px-6 text-[1.05rem] font-semibold text-navy hover:bg-white sm:w-fit print:hidden"
              >
                See the monthly payment at this price
              </button>
            ) : null}
            <button
              type="button"
              onClick={sendToMichelle}
              className={`${calc.id === "afford" ? "mt-3" : "mt-8"} flex min-h-13 w-full items-center justify-center border border-brass px-6 text-[1.05rem] font-semibold text-salt hover:bg-salt hover:text-navy sm:w-fit print:hidden`}
            >
              Send these numbers to Michelle
            </button>
            <p className="mt-3 text-base text-salt/75 print:hidden">You&rsquo;ll add your name on the next page. Nothing is sent until you press Send.</p>
          </div>
          <p className="mt-4 text-base text-shingle-deep print:text-[9pt]">{calc.footnote}</p>
          <div className="mt-5 print:hidden">
            <PrintButton label="Print these numbers" />
          </div>
        </div>
      </div>
    </div>
  );
}
