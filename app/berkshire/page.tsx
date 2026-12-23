import type { Metadata } from "next";
import Link from "next/link";
import { BerkshireWeb } from "@/components/berkshire-web";

export const metadata: Metadata = {
  alternates: { canonical: "/berkshire" },
  title: "Berkshire Hathaway | Stuckless",
  description: "Everything Berkshire Hathaway owns: operating businesses, US stocks, stakes outside the 13F, and cash",
};

export default function BerkshirePage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <h1 className="text-3xl font-bold tracking-tight">Everything Berkshire owns</h1>
      <p className="mt-2 max-w-3xl text-muted-foreground">
        Its operating businesses, the US stocks in its 13F, known stakes the 13F can&apos;t show, and its cash. Hover a
        node for details; click a stock to open its page.
      </p>
      <p className="mt-3 text-sm text-muted-foreground">
        There is also a{" "}
        <Link href="/berkshire/analysis" className="underline hover:text-foreground">
          valuation of Berkshire on its own filings
        </Link>
        : the two columns, the capital Greg Abel has deployed since January 2026, and what 1.64x book asks for.
      </p>
      <BerkshireWeb />
    </div>
  );
}
