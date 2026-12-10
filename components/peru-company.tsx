"use client";

import { useEffect, useMemo, useState } from "react";
import {
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  cagr5,
  fmtCount,
  fmtMoney,
  fmtPct,
  fmtPrice,
  figures,
  pctClass,
  rangePos,
  ret,
  sym,
  type BvlQuote,
  type BvlSeriesJson,
  type BvlYear,
} from "@/lib/peru";

const TOOLTIP_STYLE = {
  background: "var(--color-zinc-900)",
  border: "1px solid var(--color-zinc-700)",
  borderRadius: 6,
  fontSize: 12,
} as const;
const LINE = "var(--color-emerald-500)";

const RANGES = [
  { id: "1m", label: "1M", days: 31 },
  { id: "6m", label: "6M", days: 183 },
  { id: "1y", label: "1Y", days: 365 },
  { id: "5y", label: "5Y", days: 5 * 365 },
  { id: "max", label: "Max", days: 0 },
] as const;

type RangeId = (typeof RANGES)[number]["id"];

function Stat({ label, value, hint, tone }: { label: string; value: string; hint?: string; tone?: string }) {
  return (
    <div className="flex items-baseline justify-between gap-3 border-b border-border/50 py-1.5" title={hint}>
      <span className="text-xs text-muted-foreground">{label}</span>
      <span className={`font-mono text-sm ${tone ?? ""}`}>{value}</span>
    </div>
  );
}

export function PeruCompany({
  quote,
  years,
  statementYears,
}: {
  quote: BvlQuote;
  years: BvlYear[];
  statementYears: number[];
}) {
  const [series, setSeries] = useState<BvlSeriesJson | null>(null);
  const [missing, setMissing] = useState(false);
  const [range, setRange] = useState<RangeId>("5y");

  useEffect(() => {
    let cancelled = false;
    fetch(`/bvl/series/${quote.nemonico}.json`)
      .then((res) => (res.ok ? res.json() : Promise.reject(new Error(String(res.status)))))
      .then((json) => !cancelled && setSeries(json))
      .catch(() => !cancelled && setMissing(true));
    return () => {
      cancelled = true;
    };
  }, [quote.nemonico]);

  // Guard against a series left over from another company, since the fetch
  // resolves after the one that asked for it may have changed
  const bars = series?.nemonico === quote.nemonico ? series : null;

  const latest = years.length ? years[years.length - 1] : null;
  const f = figures(latest, quote);

  const chart = useMemo(() => {
    if (!bars?.bars.length) return [];
    const days = RANGES.find((r) => r.id === range)?.days ?? 0;
    // Counted back from the last session on file, not from today: a thin name
    // whose last trade was months ago would otherwise show an empty window
    const end = Date.parse(bars.bars[bars.bars.length - 1][0]);
    const cutoff = days ? new Date(end - days * 864e5).toISOString().slice(0, 10) : "";
    return bars.bars
      .filter(([d]) => !cutoff || d >= cutoff)
      .map(([d, close]) => ({ t: Date.parse(d), close }));
  }, [bars, range]);

  // Recharts picks tick positions by pixel spacing, which on a multi-year
  // window prints the same year two or three times. Place them by hand: one
  // per January for the long ranges, and let it choose for the short ones.
  const ticks = useMemo(() => {
    if (chart.length < 2 || range === "1m" || range === "6m") return undefined;
    const first = new Date(chart[0].t);
    const last = new Date(chart[chart.length - 1].t);
    const years: number[] = [];
    for (let y = first.getUTCFullYear(); y <= last.getUTCFullYear(); y++) {
      const t = Date.UTC(y, 0, 1);
      if (t >= chart[0].t && t <= chart[chart.length - 1].t) years.push(t);
    }
    // A tick every other year once the window runs long
    const step = Math.ceil(years.length / 8);
    return years.filter((_, i) => i % step === 0);
  }, [chart, range]);

  // Earnings per share for each filed year, so the table can show the trend
  const rows = useMemo(
    () =>
      years.map((y) => {
        const g = figures(y, null);
        return { y, eps: g.eps, bvps: g.bvps, roe: g.roe };
      }),
    [years]
  );
  const epsFirst = rows.find((r) => r.eps != null)?.eps ?? null;
  const epsLast = [...rows].reverse().find((r) => r.eps != null)?.eps ?? null;
  const epsYears = rows.filter((r) => r.eps != null).length - 1;
  const epsCagr =
    epsFirst != null && epsLast != null && epsFirst > 0 && epsYears > 0
      ? Math.pow(epsLast / epsFirst, 1 / epsYears) - 1
      : null;

  const pos = rangePos(quote);
  const cur = quote.currency;

  return (
    <div className="space-y-6">
      <div>
        <a href="/peru" className="text-xs text-muted-foreground underline hover:text-foreground">
          ← All Lima listings
        </a>
        <div className="mt-2 flex flex-wrap items-baseline gap-x-3 gap-y-1">
          <h1 className="text-3xl font-bold">{quote.shortName}</h1>
          <span className="font-mono text-lg text-muted-foreground">{quote.nemonico}</span>
          {quote.sector && <Badge variant="outline">{quote.sector}</Badge>}
          {cur === "USD" && <Badge variant="outline">Quoted in dollars</Badge>}
        </div>
        <p className="mt-1 text-sm text-muted-foreground">{quote.name}</p>
        <div className="mt-3 flex items-baseline gap-3">
          <span className="font-mono text-3xl">{fmtPrice(quote.last, cur)}</span>
          <span className={`font-mono text-lg ${pctClass(quote.changePct == null ? null : quote.changePct / 100)}`}>
            {quote.changePct == null
              ? "—"
              : `${quote.changePct > 0 ? "+" : ""}${quote.changePct.toFixed(2)}%`}
          </span>
          <span className="text-xs text-muted-foreground">
            {quote.lastDate ? `last trade ${quote.lastDate}` : "no trades on record"}
          </span>
        </div>
      </div>

      {/* ── Price history ── */}
      <Card>
        <CardHeader className="flex-row items-center justify-between gap-4 space-y-0">
          <CardTitle className="text-base">Price history</CardTitle>
          <div className="flex gap-1">
            {RANGES.map((r) => (
              <Button
                key={r.id}
                size="sm"
                variant={range === r.id ? "default" : "outline"}
                onClick={() => setRange(r.id)}
              >
                {r.label}
              </Button>
            ))}
          </div>
        </CardHeader>
        <CardContent>
          {missing && <p className="py-10 text-center text-sm text-muted-foreground">No price history on file.</p>}
          {!missing && !bars && <p className="py-10 text-center text-sm text-muted-foreground">Loading…</p>}
          {bars && chart.length > 1 && (
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={chart} margin={{ top: 8, right: 16, bottom: 0, left: 8 }}>
                <CartesianGrid stroke="var(--color-zinc-800)" strokeDasharray="3 3" vertical={false} />
                <XAxis
                  dataKey="t"
                  type="number"
                  scale="time"
                  domain={["dataMin", "dataMax"]}
                  ticks={ticks}
                  tickFormatter={(t) =>
                    range === "1m" || range === "6m"
                      ? new Date(t).toISOString().slice(5, 10)
                      : new Date(t).getUTCFullYear().toString()
                  }
                  tick={{ fontSize: 11, fill: "var(--color-zinc-400)" }}
                  axisLine={false}
                  tickLine={false}
                  minTickGap={32}
                />
                <YAxis
                  domain={["auto", "auto"]}
                  tick={{ fontSize: 11, fill: "var(--color-zinc-400)" }}
                  axisLine={false}
                  tickLine={false}
                  width={60}
                  tickFormatter={(v) => `${sym(cur)}${Number(v) < 1 ? Number(v).toFixed(2) : Number(v).toFixed(0)}`}
                />
                <Tooltip
                  contentStyle={TOOLTIP_STYLE}
                  content={({ payload }) => {
                    const d = payload?.[0]?.payload as { t: number; close: number } | undefined;
                    if (!d) return null;
                    return (
                      <div style={TOOLTIP_STYLE} className="px-3 py-2">
                        {new Date(d.t).toISOString().slice(0, 10)} · {fmtPrice(d.close, cur)}
                      </div>
                    );
                  }}
                />
                <Line dataKey="close" stroke={LINE} strokeWidth={1.5} dot={false} isAnimationActive={false} />
              </LineChart>
            </ResponsiveContainer>
          )}
          {bars && chart.length <= 1 && (
            <p className="py-10 text-center text-sm text-muted-foreground">
              Too few sessions in this window. {bars.bars.length} on record since {bars.bars[0]?.[0]}.
            </p>
          )}
        </CardContent>
      </Card>

      {/* ── The numbers ── */}
      <div className="grid gap-6 md:grid-cols-3">
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Session</CardTitle>
          </CardHeader>
          <CardContent className="pt-0">
            <Stat label="Previous close" value={fmtPrice(quote.previous, cur)} hint={quote.previousDate ?? undefined} />
            <Stat label="Open" value={fmtPrice(quote.open, cur)} />
            <Stat label="Bid" value={fmtPrice(quote.bid, cur)} />
            <Stat label="Ask" value={fmtPrice(quote.ask, cur)} />
            <Stat
              label="Day range"
              value={quote.low == null || quote.high == null ? "—" : `${fmtPrice(quote.low, cur)} – ${fmtPrice(quote.high, cur)}`}
            />
            <Stat
              label="52-week range"
              value={quote.low52 == null || quote.high52 == null ? "—" : `${fmtPrice(quote.low52, cur)} – ${fmtPrice(quote.high52, cur)}`}
              hint={pos == null ? undefined : `${(pos * 100).toFixed(0)}% of the way up the range`}
            />
            <Stat label="Volume" value={fmtCount(quote.volume)} />
            <Stat label="Traded value" value={fmtMoney(quote.turnover)} hint="In soles, as the exchange reports it" />
            <Stat label="Trades" value={fmtCount(quote.trades)} />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-base">Valuation</CardTitle>
          </CardHeader>
          <CardContent className="pt-0">
            <Stat
              label="Market cap"
              value={fmtMoney(f.marketCap)}
              hint={cur === "USD" ? "Not shown: dollar quote against filings in soles" : "Price times every class of share"}
            />
            <Stat label="Shares (all classes)" value={fmtCount(f.shares)} />
            <Stat label={`EPS (FY${latest?.year ?? "—"})`} value={fmtPrice(f.eps, "PEN")} />
            <Stat label="P/E" value={f.pe == null ? "—" : f.pe.toFixed(1)} />
            <Stat label="Book value a share" value={fmtPrice(f.bvps, "PEN")} />
            <Stat label="P/B" value={f.pb == null ? "—" : f.pb.toFixed(2)} />
            <Stat label="ROE" value={fmtPct(f.roe, 1)} tone={pctClass(f.roe)} />
            <Stat
              label={`EPS growth p.a.`}
              value={fmtPct(epsCagr)}
              tone={pctClass(epsCagr)}
              hint={epsYears > 0 ? `Over ${epsYears} filed years` : undefined}
            />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-base">Returns</CardTitle>
          </CardHeader>
          <CardContent className="pt-0">
            <Stat label="1 year" value={fmtPct(ret(quote.last, quote.close1y))} tone={pctClass(ret(quote.last, quote.close1y))} />
            <Stat
              label="5 years p.a."
              value={fmtPct(cagr5(quote.last, quote.close5y))}
              tone={pctClass(cagr5(quote.last, quote.close5y))}
            />
            <Stat label="Sessions on file" value={fmtCount(quote.sessions)} />
            <Stat label="History since" value={quote.firstDate ?? "—"} />
            <Stat label="Board" value={quote.segment === "RV1" ? "Main (RV1)" : quote.segment === "RV2" ? "Thin (RV2)" : quote.segment} />
            <Stat label="Filed years" value={years.length ? `${years[0].year}–${years[years.length - 1].year}` : "—"} />
          </CardContent>
        </Card>
      </div>

      {/* ── Filed figures ── */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base">Filed figures</CardTitle>
          <p className="text-xs text-muted-foreground">
            Parent-company accounts from the exchange&apos;s quarterly bulletin, in soles. Subsidiaries are
            equity-accounted, so profit and equity are the shareholders&apos; share. Revenue is the parent&apos;s own
            and means little for a holding company.
          </p>
        </CardHeader>
        <CardContent>
          {!rows.length && <p className="py-6 text-center text-sm text-muted-foreground">Nothing filed for this line.</p>}
          {rows.length > 0 && (
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Year</TableHead>
                    <TableHead className="text-right">Net profit</TableHead>
                    <TableHead className="text-right">Equity</TableHead>
                    <TableHead className="text-right">EPS</TableHead>
                    <TableHead className="text-right">Book value a share</TableHead>
                    <TableHead className="text-right">ROE</TableHead>
                    <TableHead className="text-right">Shares</TableHead>
                    <TableHead className="text-right">Revenue (parent)</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {[...rows].reverse().map(({ y, eps, bvps, roe }) => (
                    <TableRow key={y.year}>
                      <TableCell className="font-mono">{y.year}</TableCell>
                      <TableCell className="text-right font-mono">{fmtMoney(y.netIncome)}</TableCell>
                      <TableCell className="text-right font-mono">{fmtMoney(y.equity)}</TableCell>
                      <TableCell className="text-right font-mono">{fmtPrice(eps, "PEN")}</TableCell>
                      <TableCell className="text-right font-mono">{fmtPrice(bvps, "PEN")}</TableCell>
                      <TableCell className={`text-right font-mono ${pctClass(roe)}`}>{fmtPct(roe, 1)}</TableCell>
                      <TableCell className="text-right font-mono text-xs text-muted-foreground">
                        {fmtCount(y.sharesAllClasses)}
                      </TableCell>
                      <TableCell className="text-right font-mono text-xs text-muted-foreground">
                        {fmtMoney(y.revenue)}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          )}
          {statementYears.length > 0 && (
            <p className="mt-4 text-xs text-muted-foreground">
              Every line item this company filed, about 85 accounts a year:{" "}
              {statementYears.map((y, i) => (
                <span key={y}>
                  {i > 0 && " "}
                  <a href={`/bvl/statements/${y}.csv`} className="underline hover:text-foreground">
                    {y}
                  </a>
                </span>
              ))}{" "}
              (whole-market CSV, filter on <code className="font-mono">{quote.nemonico}</code>).
            </p>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
