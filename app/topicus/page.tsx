import type { Metadata } from "next";
import Link from "next/link";
import { TopicusWeb } from "@/components/topicus-web";

export const metadata: Metadata = {
  alternates: { canonical: "/topicus" },
  title: "Topicus.com | Stuckless",
  description: "Everything Topicus.com owns: Topicus (NL), every TSS acquisition since 2016, and its stakes in Sygnity and Asseco",
};

export default function TopicusPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <h1 className="text-3xl font-bold tracking-tight">Everything Topicus owns</h1>
      <p className="mt-2 max-w-3xl text-muted-foreground">
        Topicus.com, Constellation Software&apos;s European arm: the Dutch Topicus business, every company its TSS group has
        announced buying since 2016, and its listed stakes. Hover a node for details; click a company for its announcement.
      </p>
      <p className="mt-4 text-sm">
        <Link href="/topicus/analysis" className="underline hover:text-foreground">
          Read the analysis: the share count, the stake and the hurdle rate
        </Link>
        <span className="text-muted-foreground">
          {" "}
          · 129.8M fully diluted shares against 84.0M listed, an Asseco stake carried €671M below market, and 5%
          organic growth
        </span>
      </p>
      <TopicusWeb />
    </div>
  );
}
