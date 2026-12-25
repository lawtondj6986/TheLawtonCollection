"use client";

export function PrintButton({ label = "Print this page", tone = "light" }: { label?: string; tone?: "light" | "dark" }) {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      className={`inline-flex min-h-12 items-center gap-2 border px-5 font-semibold print:hidden ${
        tone === "dark" ? "min-h-14 border-salt/50 text-salt hover:bg-salt hover:text-navy" : "border-navy text-navy hover:bg-navy hover:text-salt"
      }`}
    >
      <svg aria-hidden viewBox="0 0 24 24" className="size-5 fill-none stroke-current" strokeWidth="1.8">
        <path d="M7 9V4h10v5M7 17H5a1 1 0 0 1-1-1v-6a1 1 0 0 1 1-1h14a1 1 0 0 1 1 1v6a1 1 0 0 1-1 1h-2M7 14h10v6H7z" strokeLinejoin="round" />
      </svg>
      {label}
    </button>
  );
}
