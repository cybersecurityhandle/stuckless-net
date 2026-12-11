"use client";

import { useMemo } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { PERU_WATCHLIST } from "@/lib/peru-watchlist";
import {
  cagr5,
  fmtMoney,
  fmtPct,
  fmtPrice,
  pctClass,
  ret,
  screenRow,
  type BvlQuote,
  type BvlQuotesJson,
  type EeffIndexJson,
  type FxJson,
  type ScreenRow,
} from "@/lib/peru";

/**
 * A pinned name is followed whether or not it traded this month, so the
 * staleness test the screen applies is relaxed here. Grupo BVL trades a
 * handful of times a year and would otherwise drop off its own list.
 */
const STALE_DAYS = 400;

function Figure({
  label,
  value,
  tone,
  hint,
}: {
  label: string;
  value: string;
  tone?: string;
  hint?: string;
}) {
  return (
    <div title={hint}>
      <div className="text-xs text-muted-foreground">{label}</div>
      <div className={`font-mono text-base ${tone ?? ""}`}>{value}</div>
    </div>
  );
}

export function PeruWatchlist({
  data,
  eeff,
  fx,
}: {
  data: BvlQuotesJson | null;
  eeff: EeffIndexJson | null;
  fx: FxJson | null;
}) {
  const rows = useMemo(() => {
    if (!data || !eeff) return [];
    const quotes = new Map<string, BvlQuote>(data.quotes.map((q) => [q.nemonico, q]));
    const byTicker = new Map(
      eeff.issuers.flatMap((i) => i.tickers.map((t) => [t, i] as const)),
    );
    return PERU_WATCHLIST.map((watch) => {
      const quote = quotes.get(watch.nemonico) ?? null;
      const issuer = byTicker.get(watch.nemonico) ?? null;
      const row: ScreenRow | null = issuer
        ? screenRow(issuer, quotes, data.asOf, STALE_DAYS, fx)
        : null;
      return { watch, quote, row };
    });
  }, [data, eeff, fx]);

  if (!data || !eeff) {
    return (
      <p className="py-10 text-center text-sm text-muted-foreground">
        {data ? "No filings index. Run npm run refresh-bvl-eeff." : "Loading…"}
      </p>
    );
  }

  return (
    <div className="space-y-4">
      <p className="max-w-4xl text-sm text-muted-foreground">
        The names worth following, kept by hand in{" "}
        <code className="font-mono text-xs">lib/peru-watchlist.ts</code>. The figures are computed
        from the filings and the price feed, so only the words below each company are written down;
        every number refreshes with the data. A note is a record of why a name was picked up, not a
        case for owning it, and none of them has been checked against an annual report.
      </p>

      {rows.map(({ watch, quote, row }) => {
        const l = row?.issuer.latest ?? null;
        // What the company is worth is in the currency its shares are quoted in,
        // which for the miners is not the currency they keep their books in
        const cur = quote?.currency ?? l?.currency ?? "PEN";
        const partial = row?.listedWeight != null && row.listedWeight < 0.98;
        return (
          <Card key={watch.nemonico}>
            <CardHeader className="gap-2 pb-3">
              <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                <CardTitle className="text-base">
                  <a
                    href={`/peru?ticker=${watch.nemonico}`}
                    className="hover:text-emerald-400 hover:underline"
                  >
                    {quote?.shortName ?? watch.nemonico}
                  </a>{" "}
                  <span className="font-mono text-sm font-normal text-muted-foreground">
                    {watch.nemonico}
                  </span>
                </CardTitle>
                <div className="flex flex-wrap items-center gap-2">
                  {quote?.sector && <Badge variant="outline">{quote.sector}</Badge>}
                  {l && (
                    <Badge variant="outline" className="font-normal">
                      {l.basis === "consolidated" ? "group" : "parent"} FY{l.year}
                    </Badge>
                  )}
                  {row?.blocked && (
                    <Badge variant="outline" className="border-yellow-500/40 font-normal text-yellow-500">
                      {row.blocked}
                    </Badge>
                  )}
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-x-6 gap-y-3 sm:grid-cols-4 lg:grid-cols-7">
                <Figure label="Last" value={fmtPrice(quote?.last ?? null, quote?.currency ?? "PEN")} />
                <Figure
                  label="1 year"
                  value={fmtPct(ret(quote?.last ?? null, quote?.close1y ?? null))}
                  tone={pctClass(ret(quote?.last ?? null, quote?.close1y ?? null))}
                />
                <Figure
                  label="5y p.a."
                  value={fmtPct(cagr5(quote?.last ?? null, quote?.close5y ?? null))}
                  tone={pctClass(cagr5(quote?.last ?? null, quote?.close5y ?? null))}
                />
                <Figure
                  label="Traded a day"
                  value={fmtMoney(row?.liquidity ?? null)}
                  hint={`Averaged over every session the market held. Median ${fmtMoney(row?.depth ?? null)} on the sessions it did trade.`}
                />
                <Figure
                  label="Days a year"
                  value={row?.tradedDaysAvg == null ? "—" : row.tradedDaysAvg.toFixed(0)}
                  hint={`Sessions a year it trades in, over its whole history. ${row?.tradedDays1y ?? 0} of the last ${data.sessions1y} sessions.`}
                />
                <Figure
                  label="Float a year"
                  value={
                    row?.velocity == null
                      ? "—"
                      : `${(row.velocity * 100).toFixed(row.velocity < 0.0995 ? 2 : 1)}%`
                  }
                  hint={`What share of the listed value changed hands in the last year: ${fmtMoney(row?.turnover1y ?? null)} of it.`}
                />
                <Figure
                  label="Market cap"
                  value={fmtMoney(row?.marketCap ?? null, cur)}
                  hint={
                    partial
                      ? `The classes that trade. The whole company comes to ${fmtMoney(row?.companyValue ?? null, cur)}.`
                      : undefined
                  }
                />
                <Figure
                  label="Listed"
                  value={row?.listedWeight == null ? "—" : `${(row.listedWeight * 100).toFixed(0)}%`}
                  tone={partial ? "text-yellow-500" : undefined}
                  hint={
                    partial
                      ? "Share of subscribed capital on the board. The rest is an unlisted class, and the multiples carry it at the same value per unit of capital."
                      : "All of the subscribed capital is on the board"
                  }
                />
                <Figure label="P/E" value={row?.pe == null ? "—" : row.pe.toFixed(1)} />
                <Figure label="P/B" value={row?.pb == null ? "—" : row.pb.toFixed(2)} />
                <Figure
                  label="ROE"
                  value={fmtPct(l?.roeMedian ?? null, 0)}
                  tone={pctClass(l?.roeMedian ?? null)}
                  hint={
                    l?.roeYears
                      ? `Median of ${l.roeYears} filed years, worst ${fmtPct(l.roeMin, 0)}`
                      : undefined
                  }
                />
                <Figure
                  label="Worst year"
                  value={fmtPct(l?.roeMin ?? null, 0)}
                  tone={pctClass(l?.roeMin ?? null)}
                />
                <Figure
                  label="FCF yield"
                  value={fmtPct(row?.fcfYield ?? null)}
                  tone={pctClass(row?.fcfYield ?? null)}
                />
                <Figure
                  label="To holders"
                  value={fmtPct(row?.payoutYield ?? null)}
                  tone={pctClass(row?.payoutYield ?? null)}
                  hint="Dividends and buybacks paid, over company value"
                />
                <Figure
                  label="Cash conversion"
                  value={l?.conversion == null ? "—" : `${l.conversion.toFixed(2)}×`}
                  hint="Operating cash flow over net profit"
                />
                <Figure
                  label="Net debt / equity"
                  value={l?.gearing == null ? "—" : `${l.gearing.toFixed(2)}×`}
                  tone={l?.gearing != null && l.gearing > 2 ? "text-red-500" : undefined}
                />
                <Figure
                  label="Revenue p.a."
                  value={fmtPct(l?.revenueCagr ?? null, 0)}
                  tone={pctClass(l?.revenueCagr ?? null)}
                  hint={l?.filedYears ? `Over ${l.filedYears} filed years` : undefined}
                />
              </div>

              <div className="grid gap-3 border-t border-border/50 pt-3 text-sm md:grid-cols-2">
                <p>
                  <span className="text-xs uppercase tracking-wide text-muted-foreground">
                    Why it is here
                  </span>
                  <br />
                  {watch.note}
                </p>
                <p className="text-muted-foreground">
                  <span className="text-xs uppercase tracking-wide">What would break it</span>
                  <br />
                  {watch.risk}
                </p>
              </div>
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
}
