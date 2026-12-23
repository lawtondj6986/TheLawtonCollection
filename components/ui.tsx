import { Monogram } from "./Monogram";
import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";

export function Container({ className = "", children }: { className?: string; children: ReactNode }) {
  return <div className={`mx-auto w-full max-w-6xl px-5 sm:px-8 ${className}`}>{children}</div>;
}

export function Rule({ className = "" }: { className?: string }) {
  return <hr className={`rule ${className}`} />;
}

type ButtonProps = ComponentProps<typeof Link> & { variant?: "primary" | "secondary" | "light" };

const buttonStyles = {
  primary:
    "bg-navy text-salt hover:bg-[#13304d] border border-navy",
  secondary:
    "border border-navy text-navy hover:bg-navy hover:text-salt",
  light:
    "border border-salt/70 text-salt hover:bg-salt hover:text-navy",
};

export function ButtonLink({ variant = "primary", className = "", ...props }: ButtonProps) {
  return (
    <Link
      {...props}
      className={`inline-flex min-h-12 items-center justify-center px-6 text-base font-semibold tracking-wide transition-colors ${buttonStyles[variant]} ${className}`}
    />
  );
}

export function PageHeader({
  eyebrow,
  title,
  children,
}: {
  eyebrow: string;
  title: string;
  children?: ReactNode;
}) {
  return (
    <div className="relative mb-12 overflow-hidden border-b border-brass bg-navy sm:mb-16 print:mb-0 print:border-0 print:bg-transparent">
      <Monogram className="pointer-events-none absolute right-10 -bottom-14 hidden h-[19rem] w-auto text-salt/[0.05] md:block print:hidden" />
      <Container className="relative pt-12 pb-12 sm:pt-16 sm:pb-16 print:px-0 print:pt-4 print:pb-3">
        <p className="text-[0.85rem] font-bold tracking-[0.14em] text-brass-light uppercase print:text-ink">{eyebrow}</p>
        <h1 className="mt-4 max-w-3xl text-[2.6rem] text-salt sm:text-6xl print:mt-1 print:text-[22pt] print:text-ink">{title}</h1>
        <span aria-hidden className="mt-7 block h-px w-14 bg-brass print:hidden" />
        {children ? (
          <div className="mt-7 max-w-2xl text-lg text-salt/90 print:mt-2 print:max-w-none print:text-[10pt] print:text-ink">{children}</div>
        ) : null}
      </Container>
    </div>
  );
}
