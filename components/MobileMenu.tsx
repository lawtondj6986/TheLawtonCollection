"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useState } from "react";
import { TextSize } from "./TextSize";

type Item = { href: string; label: string };

type Props = {
  items: readonly Item[];
  towns: { label: string; links: Item[] }[];
  phone: string;
  phoneHref: string;
  email: string;
  emailHref: string;
};

export function MobileMenu({ items, towns, phone, phoneHref, email, emailHref }: Props) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const panelId = useId();

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => event.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <div className="md:hidden">
      <button
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((value) => !value)}
        className="inline-flex min-h-11 shrink-0 items-center gap-2 border border-navy/30 px-3 text-sm font-semibold tracking-wide text-navy"
      >
        <span className="max-[379px]:sr-only">{open ? "Close" : "Menu"}</span>
        <span aria-hidden className="flex w-4 flex-col gap-[3px]">
          <span className={`h-px bg-navy transition ${open ? "translate-y-[4px] rotate-45" : ""}`} />
          <span className={`h-px bg-navy transition ${open ? "opacity-0" : ""}`} />
          <span className={`h-px bg-navy transition ${open ? "-translate-y-[4px] -rotate-45" : ""}`} />
        </span>
      </button>
      <nav
        id={panelId}
        aria-label="Main"
        hidden={!open}
        className="absolute inset-x-0 top-full z-40 max-h-[calc(100dvh-9.5rem)] overflow-y-auto overscroll-contain border-y border-line bg-salt px-5 pb-6 shadow-[0_12px_24px_-18px_rgba(11,31,51,0.35)]"
      >
        <ul className="divide-y divide-line">
          {items.map((item) => {
            const current = pathname === item.href || pathname.startsWith(`${item.href}/`);
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={current ? "page" : undefined}
                  className={`block py-3.5 text-lg ${current ? "font-semibold text-navy" : "text-ink"}`}
                >
                  {item.label}
                </Link>
              </li>
            );
          })}
        </ul>
        {towns.map((group) => (
          <div key={group.label} className="border-t border-line py-3.5">
            <p className="text-[0.85rem] font-bold tracking-[0.14em] text-brass-deep uppercase">{group.label}</p>
            <ul className="mt-1 flex flex-wrap gap-x-5">
              {group.links.map((town) => (
                <li key={town.href}>
                  <Link href={town.href} className="inline-block py-2 text-[1.05rem] text-navy underline decoration-brass/60 underline-offset-4">
                    {town.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
        <div className="space-y-1 border-t border-line pt-4">
          <a href={phoneHref} className="block py-1.5 text-lg font-semibold text-navy select-text">
            {phone}
          </a>
          <a href={emailHref} className="block py-1.5 text-[1.02rem] break-all text-navy select-text">
            {email}
          </a>
          <a href="/michelle-lawton.vcf" download className="block py-1.5 text-[1.02rem] text-navy underline decoration-brass underline-offset-4">
            Save Michelle&rsquo;s contact
          </a>
        </div>
        <div className="mt-3 border-t border-line pt-4">
          <TextSize tone="light" />
        </div>
        <Link
          href="/contact"
          className="mt-4 flex min-h-12 items-center justify-center bg-navy font-semibold text-salt"
        >
          Talk with Michelle
        </Link>
      </nav>
    </div>
  );
}
