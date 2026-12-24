import type { Metadata } from "next";
import Link from "next/link";
import { CompanyHoldingsView } from "@/components/company-holdings";
import { FAIRFAX } from "@/lib/fairfax";

export const metadata: Metadata = {
  alternates: { canonical: "/fairfax" },
  title: "Fairfax Financial | Stuckless",
  description: "Everything Fairfax Financial owns: its insurance subsidiaries, non-insurance companies, associates like Eurobank and Poseidon, and its US stocks",
};

export default function Page() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <h1 className="text-3xl font-bold tracking-tight">Everything {FAIRFAX.short} owns</h1>
      <p className="mt-2 max-w-3xl text-muted-foreground">
        {FAIRFAX.name}&apos;s insurance operations, the businesses it owns, its stakes outside the 13F and its US stocks. Hover a
        node for details; click a listed company for its stock page.
      </p>
      <p className="mt-3 max-w-3xl text-sm text-muted-foreground">
        There is also a{" "}
        <Link href="/fairfax/analysis" className="underline hover:text-foreground">
          valuation of Fairfax on its own filings
        </Link>
        : the $40.8bn of float that has cost nothing, the $5.1bn of fair value book value leaves out, and why the share
        price has risen three times as fast as book value since 2021.
      </p>
      <CompanyHoldingsView config={FAIRFAX} />
    </div>
  );
}
