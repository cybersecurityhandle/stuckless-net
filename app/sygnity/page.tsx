import type { Metadata } from "next";
import Link from "next/link";
import { CompanyHoldingsView } from "@/components/company-holdings";
import { SYGNITY } from "@/lib/sygnity";

export const metadata: Metadata = {
  alternates: { canonical: "/sygnity" },
  title: "Sygnity | Stuckless",
  description: "Everything Sygnity owns: its Polish, Baltic and German software companies, and its acquisitions since 2024",
};

export default function Page() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <h1 className="text-3xl font-bold tracking-tight">Everything {SYGNITY.short} owns</h1>
      <p className="mt-2 max-w-3xl text-muted-foreground">
        Sygnity&apos;s subsidiaries from its H1 2026 report, and the software companies it has bought since 2024. Topicus owns 72.68% of it. Hover a node for details.
      </p>
      <p className="mt-4 text-sm">
        <Link href="/sygnity/analysis" className="underline hover:text-foreground">
          Read the analysis: what you pay and what you own
        </Link>
        <span className="text-muted-foreground">
          {" "}
          · PLN 443.5M of trailing revenue, PLN 104.5M of statutory profit, PLN 281.1M of cash earning 1.9%, and a
          reverse DCF at the company&apos;s own discount rate
        </span>
      </p>
      <CompanyHoldingsView config={SYGNITY} />
    </div>
  );
}
