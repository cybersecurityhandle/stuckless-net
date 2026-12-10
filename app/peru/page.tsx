import type { Metadata } from "next";
import { PeruBoard } from "@/components/peru-board";

// Deliberately hidden, like /superinvestors?m=isolation: no navbar link, no
// entry in app/sitemap.ts, no card on /companies, and not in the command
// palette. The noindex tag is the belt to that braces, since robots.ts allows
// everything outside /api. Reachable by typing /peru.
export const metadata: Metadata = {
  title: "Lima Stock Exchange | Stuckless",
  description: "Prices for every share listed on the Bolsa de Valores de Lima",
  robots: { index: false, follow: false },
};

export default function PeruPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
      <PeruBoard />
    </div>
  );
}
