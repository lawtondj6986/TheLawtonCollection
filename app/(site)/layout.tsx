import { ViewTransition } from "react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { CallBar } from "@/components/CallBar";
import { StickyBar } from "@/components/StickyBar";

// The public site's chrome. The admin area under /admin has its own.
export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Header />
      <StickyBar />
      <main id="main" className="flex-1 pb-[calc(3.5rem+env(safe-area-inset-bottom))] md:pb-0">
        <ViewTransition>{children}</ViewTransition>
      </main>
      <Footer />
      <CallBar />
    </>
  );
}
