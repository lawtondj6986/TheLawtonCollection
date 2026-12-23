"use client";

import { useState } from "react";

// Opens the phone's own share sheet (Messages, Mail, Facebook). Where the
// browser has no share sheet, copies the link instead.
export function ShareButton({ title, label = "Share this page" }: { title: string; label?: string }) {
  const [copied, setCopied] = useState(false);

  async function share() {
    const url = window.location.href.split("#")[0];
    try {
      if (navigator.share) {
        await navigator.share({ title, url });
        return;
      }
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // The person closed the share sheet; nothing to do.
    }
  }

  return (
    <button type="button" onClick={share} className="inline-flex min-h-11 items-center gap-2 font-semibold text-navy print:hidden">
      <svg aria-hidden viewBox="0 0 24 24" className="size-5 fill-none stroke-brass-deep" strokeWidth="1.8">
        <path d="M12 15V4m0 0L8 8m4-4 4 4M5 13v6h14v-6" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      <span className="border-b border-brass">{copied ? "Link copied" : label}</span>
      <span role="status" className="sr-only">
        {copied ? "Link copied" : ""}
      </span>
    </button>
  );
}
