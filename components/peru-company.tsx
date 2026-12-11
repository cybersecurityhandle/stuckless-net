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
  balance,
  cagr5,
  capitalStructure,
  cashflow,
  classValue,
  fmtCount,
  fmtMoney,
  fmtPct,
  fmtPrice,
  figures,
  fxRate,
  growth,
  income,
  latestFull,
  pctClass,
  rangePos,
  ret,
  sym,
  TEMPLATE_NAMES,
  type Basis,
  type BvlQuote,
  type BvlSeriesJson,
  type BvlYear,
  type EeffIndexEntry,
  type EeffIssuer,
  type CapitalStructure,
  type EeffPeriod,
  type FxJson,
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

const BASES: { id: Basis; label: string; hint: string }[] = [
  { id: "consolidated", label: "Group", hint: "The company and its subsidiaries, line by line" },
  { id: "individual", label: "Parent", hint: "The parent company alone, subsidiaries equity-accounted" },
];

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
  quotes,
  sessions1y,
  bulletin,
  years,
  statementYears,
  filer,
  fx,
}: {
  quote: BvlQuote;
  /** Every instrument on the board, so the other classes of this company can be priced */
  quotes: Map<string, BvlQuote>;
  /** Sessions the market held in the last year, to read days traded against */
  sessions1y: number;
  /** The bulletin keyed by ticker, for every class this company lists */
  bulletin: Record<string, { years: BvlYear[] }>;
  years: BvlYear[];
  statementYears: number[];
  /** The issuer behind this ticker in public/bvl/eeff/index.json, if any */
  filer: EeffIndexEntry | null;
  /** Year-end rates off the board's own trades, for a filer reporting in dollars */
  fx: FxJson | null;
}) {
  const [series, setSeries] = useState<BvlSeriesJson | null>(null);
  const [missing, setMissing] = useState(false);
  const [range, setRange] = useState<RangeId>("5y");
  const [eeff, setEeff] = useState<EeffIssuer | null>(null);
  // Group figures where the company files them, since that is the business;
  // the parent-only column is a click away. Derived rather than initialised,
  // because the filings index arrives a tick after the first render and a
  // useState initialiser would have frozen the default at parent-only.
  const [chosenBasis, setChosenBasis] = useState<Basis | null>(null);
  const basis: Basis = chosenBasis ?? (filer?.hasConsolidated ? "consolidated" : "individual");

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

  useEffect(() => {
    if (!filer) return;
    let cancelled = false;
    fetch(`/bvl/eeff/${filer.rpjCode}.json`)
      .then((res) => (res.ok ? res.json() : Promise.reject(new Error(String(res.status)))))
      .then((json) => !cancelled && setEeff(json))
      .catch(() => !cancelled && setEeff(null));
    return () => {
      cancelled = true;
    };
  }, [filer]);

  // Guard against a series left over from another company, since the fetch
  // resolves after the one that asked for it may have changed
  const bars = series?.nemonico === quote.nemonico ? series : null;
  const filed = eeff?.rpjCode === filer?.rpjCode ? eeff : null;
  const cur = quote.currency;
  // Memoised because it is a dependency of the per-year capital structures,
  // and a fresh array each render would rebuild them each render
  const periods: EeffPeriod[] = useMemo(() => (filed ? filed[basis] : []) ?? [], [filed, basis]);
  const fullYears = periods.filter((p) => p.full);
  const period = latestFull(periods);
  const cf = cashflow(period);
  const bs = balance(period);
  const pl = income(period);
  // The filings of a company that reports in dollars cannot be divided by a
  // price in soles, and three of the big miners do report in dollars
  const sameCurrency = period != null && period.currency === quote.currency;
  // Where they differ, the rate the board itself closed the filed year at.
  // Volcan's 2025 accounts are in dollars against a price in soles, and 3.3645
  // is what the exchange cleared its last session of that year at.
  const fxUsed = period && !sameCurrency ? fxRate(fx, period.year) : null;
  // Soles per dollar, or its reciprocal for the handful quoted the other way
  const toQuote = !fxUsed ? 1 : cur === "PEN" ? fxUsed.rate : 1 / fxUsed.rate;
  const priceable = sameCurrency || fxUsed != null;
  // Shares in issue for the filed year, all classes: from the bulletin where
  // it printed a sound count and from capital issued where it did not
  const sharesByYear = useMemo(
    () => new Map((filed?.shares ?? []).map((x) => [x.year, x])),
    [filed],
  );

  // Every class of share, year by year. The bulletin counts only the classes
  // that trade, so for a company that lists its non-voting minority alone its
  // count is a fraction of the company and every per-share figure read off it
  // is out by that fraction. Gloria's count is a tenth of its shares.
  const structures = useMemo(() => {
    const out = new Map<number, CapitalStructure>();
    if (!filed) return out;
    for (const p of periods) {
      if (!p.full) continue;
      const st = capitalStructure(p, filed.tickers, bulletin, sharesByYear.get(p.year)?.shares ?? null);
      if (st) out.set(p.year, st);
    }
    return out;
  }, [filed, periods, bulletin, sharesByYear]);

  // The bulletin's own count is unusable for some companies, so the figures on
  // this page use the capital accounts wherever they reach further
  const repair = (y: BvlYear): BvlYear => {
    const fixed = structures.get(y.year)?.sharesIssued ?? sharesByYear.get(y.year)?.shares;
    return fixed == null ? y : { ...y, sharesAllClasses: fixed };
  };
  // What the board puts on the company, class by class at each class's own
  // price, and then the whole company at that same value per unit of capital
  const structure =
    (period && structures.get(period.year)) ?? filer?.latest?.capital ?? null;
  const classRows = (structure?.classes ?? []).map((cls) => ({
    cls,
    ...classValue(cls, quotes),
  }));
  const listedValue = classRows.reduce<number | null>(
    (n, r) => (r.value == null ? n : (n ?? 0) + r.value),
    null,
  );
  const companyValue =
    listedValue == null || !structure?.listedWeight ? null : listedValue / structure.listedWeight;

  // Every share in issue for the filed year, the unlisted classes included, so
  // that a per-share figure is the whole company's divided by the whole company
  const counted = period ? sharesByYear.get(period.year) : undefined;
  const issued = structure?.sharesIssued ?? counted?.shares ?? null;
  const issuedFrom = structure?.sharesIssued != null ? "capital accounts" : counted?.source;
  const perShare = (value: number | null) => (value != null && issued ? value / issued : null);

  const latest = years.length ? repair(years[years.length - 1]) : null;
  // Price times share count would not do here: where a company's classes carry
  // different par values no single price describes them
  const f = figures(latest, quote, cur === "PEN" ? companyValue : null);
  const fcfYield =
    priceable && cf.free != null && f.marketCap ? (cf.free * toQuote) / f.marketCap : null;
  const payoutYield =
    priceable && cf.returned != null && f.marketCap
      ? (cf.returned * toQuote) / f.marketCap
      : null;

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
      years.map((year) => {
        const fixed = sharesByYear.get(year.year)?.shares;
        const y = fixed == null ? year : { ...year, sharesAllClasses: fixed };
        const g = figures(y, null);
        return { y, eps: g.eps, bvps: g.bvps, roe: g.roe };
      }),
    [years, sharesByYear]
  );
  const epsFirst = rows.find((r) => r.eps != null)?.eps ?? null;
  const epsLast = [...rows].reverse().find((r) => r.eps != null)?.eps ?? null;
  const epsYears = rows.filter((r) => r.eps != null).length - 1;
  const epsCagr =
    epsFirst != null && epsLast != null && epsFirst > 0 && epsYears > 0
      ? Math.pow(epsLast / epsFirst, 1 / epsYears) - 1
      : null;

  const pos = rangePos(quote);

  // Every class of share the company has issued, the ones that do not trade
  // included. On this exchange that is often most of the company: the common
  // shares stay with the founding family and only the non-voting class lists.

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

      {/* ── Which set of accounts ── */}
      {filed && (
        <div className="flex flex-wrap items-center gap-3">
          <div className="flex gap-1">
            {BASES.map((b) => {
              const has = (filed[b.id] ?? []).length > 0;
              return (
                <Button
                  key={b.id}
                  size="sm"
                  variant={basis === b.id ? "default" : "outline"}
                  disabled={!has}
                  title={has ? b.hint : "Not filed on this basis"}
                  onClick={() => setChosenBasis(b.id)}
                >
                  {b.label}
                </Button>
              );
            })}
          </div>
          <span className="text-xs text-muted-foreground">
            {TEMPLATE_NAMES[filed.template] ?? "Filer"} template
            {period && ` · ${fullYears.length} filed years to ${period.year}`}
            {period && !period.full && ` (Q${period.quarter}, year in progress)`}
            {period && ` · reported in ${period.currency === "USD" ? "US dollars" : "soles"}`}
            {fxUsed && (
              <span
                title={`The last session of ${fxUsed.year} on this exchange cleared at ${fxUsed.rate} soles a dollar, read off the dollar-quoted lines' own turnover. Yields below are struck at that rate; the filed figures themselves are left in the currency the company reports in.`}
              >
                {" · "}
                {fxUsed.rate.toFixed(4)} soles a dollar at the close of {fxUsed.year}
              </span>
            )}
          </span>
        </div>
      )}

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
            <p className="text-xs text-muted-foreground">
              Profit and equity from the bulletin&apos;s parent-company accounts, in soles, over
              every share the company has issued rather than only the class that trades. The cards
              below use the filings themselves, on the basis chosen above and in the currency the
              company reports in, so the two sets of figures need not agree.
            </p>
          </CardHeader>
          <CardContent className="pt-0">
            <Stat
              label={structure?.partlyListed ? "Company value" : "Market cap"}
              value={fmtMoney(f.marketCap)}
              hint={
                cur === "USD"
                  ? "Not shown: dollar quote against filings in soles"
                  : structure?.partlyListed
                    ? `Each class that trades at its own price (${fmtMoney(listedValue)}), and the unlisted classes at the same value per unit of capital`
                    : "Each class the company has issued, at its own price"
              }
            />
            {structure?.partlyListed && (
              <Stat
                label="Of that, on the board"
                value={fmtMoney(listedValue)}
                hint={`${(structure.listedWeight * 100).toFixed(1)}% of subscribed capital`}
                tone="text-yellow-500"
              />
            )}
            <Stat
              label="Shares (all classes)"
              value={fmtCount(f.shares)}
              hint={
                structure?.partlyListed
                  ? "Every class, the unlisted one included. The bulletin counts only what trades."
                  : undefined
              }
            />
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
            <Stat
              label="Traded a day"
              value={fmtMoney(quote.turnoverAvg1y)}
              hint="Turnover averaged over every session the market held in the last year, the ones this line did not trade in included"
            />
            <Stat
              label="Depth when it deals"
              value={fmtMoney(quote.turnoverMedian)}
              hint="Median turnover on the sessions this line actually traded, over two years"
            />
            <Stat
              label="Days a year"
              value={quote.tradedDaysAvg == null ? "—" : quote.tradedDaysAvg.toFixed(0)}
              hint="Sessions a year this line trades in, averaged over its whole history"
            />
            <Stat
              label="Days traded, last year"
              value={sessions1y ? `${quote.tradedDays1y} of ${sessions1y}` : fmtCount(quote.tradedDays1y)}
            />
            <Stat
              label="Shares traded, last year"
              value={fmtCount(quote.volume1y)}
              hint={`Against ${fmtMoney(quote.turnover1y)} of value, in soles`}
            />
            <Stat label="Sessions on file" value={fmtCount(quote.sessions)} />
            <Stat label="History since" value={quote.firstDate ?? "—"} />
            <Stat label="Board" value={quote.segment === "RV1" ? "Main (RV1)" : quote.segment === "RV2" ? "Thin (RV2)" : quote.segment} />
            <Stat label="Filed years" value={years.length ? `${years[0].year}–${years[years.length - 1].year}` : "—"} />
          </CardContent>
        </Card>
      </div>

      {/* ── Capital structure ── */}
      {structure && (
        <Card>
          <CardHeader className="gap-1">
            <CardTitle className="text-base">Capital structure · FY{structure.year}</CardTitle>
            <p className="max-w-4xl text-xs text-muted-foreground">
              Every class of share the company has subscribed, from its capital accounts, whether or
              not it trades. Peruvian companies carry two kinds: acciones comunes, which vote, and
              acciones de inversion, which do not and which began as a compulsory profit share for
              employees. Dozens of companies on this board list only the second kind and leave the
              voting shares unlisted, so the share count the bulletin prints is a fraction of the
              company.{" "}
              {structure.partlyListed
                ? `Here ${(structure.listedWeight * 100).toFixed(1)}% of the capital is on the board.`
                : "Here every class is on the board."}
            </p>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Class</TableHead>
                    <TableHead>On the board</TableHead>
                    <TableHead className="text-right">Capital</TableHead>
                    <TableHead className="text-right">Of capital</TableHead>
                    <TableHead className="text-right">Shares</TableHead>
                    <TableHead className="text-right">Par</TableHead>
                    <TableHead className="text-right">Price</TableHead>
                    <TableHead className="text-right">Value</TableHead>
                    <TableHead
                      className="text-right"
                      title="Shares of this class that changed hands over the last year, and what share of the class that is"
                    >
                      Traded, 1y
                    </TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {classRows.map(({ cls, price, prices, value, volume1y, turnedOver }) => (
                    <TableRow key={cls.kind}>
                      <TableCell className="whitespace-nowrap">
                        {cls.kind === "common" ? "Common" : "Investment"}
                        <span className="ml-2 text-xs text-muted-foreground">
                          {cls.kind === "common" ? "votes" : "no vote"}
                        </span>
                      </TableCell>
                      <TableCell className="whitespace-nowrap font-mono text-xs">
                        {cls.tickers.length ? (
                          cls.tickers.join(" · ")
                        ) : (
                          <span className="font-sans text-yellow-500">not listed</span>
                        )}
                      </TableCell>
                      <TableCell className="text-right font-mono">
                        {fmtMoney(cls.capital, structure.currency)}
                      </TableCell>
                      <TableCell className="text-right font-mono">
                        {(cls.weight * 100).toFixed(1)}%
                      </TableCell>
                      <TableCell
                        className="text-right font-mono"
                        title={
                          cls.estimated
                            ? "Read off this class's capital at the other class's par, because only a listed class is counted anywhere. The two pars need not agree."
                            : undefined
                        }
                      >
                        {fmtCount(cls.shares)}
                        {cls.estimated && <span className="ml-1 text-xs text-yellow-500">est</span>}
                      </TableCell>
                      <TableCell className="text-right font-mono">
                        {fmtPrice(cls.par, structure.currency)}
                      </TableCell>
                      <TableCell
                        className="text-right font-mono"
                        title={
                          prices.length > 1
                            ? prices
                                .map(([series, p]) => `${series} ${fmtPrice(p, quote.currency)}`)
                                .join(" · ")
                            : undefined
                        }
                      >
                        {fmtPrice(price, quote.currency)}
                        {prices.length > 1 && (
                          <sup className="ml-0.5 text-[9px] text-muted-foreground">
                            +{prices.length - 1}
                          </sup>
                        )}
                      </TableCell>
                      <TableCell className="text-right font-mono">
                        {fmtMoney(value, quote.currency)}
                      </TableCell>
                      <TableCell className="text-right font-mono">
                        {fmtCount(volume1y)}
                        {turnedOver != null && (
                          <span className="ml-1.5 text-xs text-muted-foreground">
                            {(turnedOver * 100).toFixed(turnedOver < 0.0995 ? 2 : 1)}%
                          </span>
                        )}
                      </TableCell>
                    </TableRow>
                  ))}
                  <TableRow className="border-t-2 font-bold">
                    <TableCell>All classes</TableCell>
                    <TableCell />
                    <TableCell className="text-right font-mono">
                      {fmtMoney(structure.capital, structure.currency)}
                    </TableCell>
                    <TableCell className="text-right font-mono">100.0%</TableCell>
                    <TableCell className="text-right font-mono">
                      {fmtCount(structure.sharesIssued)}
                    </TableCell>
                    <TableCell />
                    <TableCell />
                    <TableCell className="text-right font-mono">
                      {fmtMoney(listedValue, quote.currency)}
                    </TableCell>
                    <TableCell className="text-right font-mono">
                      {fmtCount(
                        classRows.reduce<number | null>(
                          (n, r) => (r.volume1y == null ? n : (n ?? 0) + r.volume1y),
                          null,
                        ),
                      )}
                    </TableCell>
                  </TableRow>
                </TableBody>
              </Table>
            </div>
            <div className="mt-3 space-y-1 text-xs text-muted-foreground">
              {structure.partlyListed && (
                <p className="text-yellow-500">
                  The value above is only the part of the company that trades. Carried at the same
                  value per unit of capital, the whole company comes to{" "}
                  <span className="font-mono">
                    {fmtMoney(
                      listedValue == null ? null : listedValue / (structure.listedWeight || 1),
                      quote.currency,
                    )}
                  </span>
                  . That is an assumption. Backus is the one company on this board with both
                  kinds listed, and there it holds to within about an eighth: against S/29.10 a sol
                  of par for the non-voting class, its B series prices at S/29.00 and its A series,
                  which is most of the voting class, at S/25.50. Voting shares being the cheaper per
                  unit of capital, a company whose only listed line is the non-voting class tends to
                  read dearer this way than it is.
                </p>
              )}
              {structure.parSuspect && (
                <p className="text-yellow-500">
                  Capital over this count comes to{" "}
                  {fmtPrice(
                    [...structure.classes].sort((a, b) => b.capital - a.capital)[0]?.par ?? null,
                    structure.currency,
                  )}{" "}
                  of par a share. That is ordinary in a company that is closely held and barely
                  trades, and several here are: Prima AFP&apos;s shares are S/1,000 each. In one
                  that trades regularly it is instead the signature of a count covering only the
                  free float, with a parent or the state holding unlisted shares of the same class.
                  If that is the case here, the count is too small and every per-share figure on
                  this page too large. The capital accounts cannot separate one holder of a class
                  from another, so it is flagged rather than corrected.
                </p>
              )}
              {!!structure.treasury && (
                <p>
                  Shares held in treasury: {fmtMoney(structure.treasury, structure.currency)} of
                  capital, which the figures above do not net off.
                </p>
              )}
              <p>
                Par is capital over shares, and it is not the same for both kinds. Peruvian capital
                accounts were restated for inflation, so a par of S/0.68 or S/1.25 is ordinary here
                and says nothing is wrong.
              </p>
            </div>
          </CardContent>
        </Card>
      )}

      {/* ── Cash ── */}
      {period && (
        <div className="grid gap-6 md:grid-cols-3">
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Cash, FY{period.year}</CardTitle>
            </CardHeader>
            <CardContent className="pt-0">
              <Stat label="Operating cash flow" value={fmtMoney(cf.operating, period.currency)} />
              <Stat
                label="Capital spending"
                value={fmtMoney(cf.capex, period.currency)}
                hint="Property, plant and equipment plus intangibles"
              />
              <Stat
                label="Free cash flow"
                value={fmtMoney(cf.free, period.currency)}
                tone={cf.free == null ? undefined : cf.free >= 0 ? "text-emerald-500" : "text-red-500"}
              />
              <Stat
                label="Cash conversion"
                value={cf.conversion == null ? "—" : `${cf.conversion.toFixed(2)}×`}
                hint="Operating cash flow over net profit. Near or above 1 means the profit arrived."
                tone={cf.conversion == null ? undefined : cf.conversion >= 0.8 ? "text-emerald-500" : "text-yellow-500"}
              />
              <Stat label="Investing" value={fmtMoney(cf.investing, period.currency)} />
              <Stat label="Financing" value={fmtMoney(cf.financing, period.currency)} />
              <Stat label="Cash at year end" value={fmtMoney(cf.cashEnd, period.currency)} />
              <Stat
                label="Free cash flow a share"
                value={fmtPrice(perShare(cf.free), period.currency)}
                hint={issued ? `Over ${fmtCount(issued)} shares (${issuedFrom})` : undefined}
              />
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-base">To shareholders</CardTitle>
            </CardHeader>
            <CardContent className="pt-0">
              <Stat label="Dividends paid" value={fmtMoney(cf.dividends, period.currency)} />
              <Stat label="Buybacks" value={fmtMoney(cf.buybacks, period.currency)} />
              <Stat label="Returned in all" value={fmtMoney(cf.returned, period.currency)} />
              <Stat
                label="Payout of profit"
                value={
                  cf.returned == null || !pl.net || pl.net <= 0 ? "—" : fmtPct(cf.returned / pl.net, 0)
                }
                hint="What went out to holders, against the year's net profit"
              />
              <Stat
                label="Payout yield"
                value={fmtPct(payoutYield)}
                hint={
                  sameCurrency
                    ? "Against market cap"
                    : fxUsed
                      ? `Against market cap, the filings converted at ${fxUsed.rate.toFixed(4)}`
                      : "Not shown: filings and quote in different currencies"
                }
                tone={pctClass(payoutYield)}
              />
              <Stat
                label="Free cash flow yield"
                value={fmtPct(fcfYield)}
                hint={
                  sameCurrency
                    ? "Free cash flow over market cap"
                    : fxUsed
                      ? `Free cash flow over market cap, converted at ${fxUsed.rate.toFixed(4)}`
                      : "Not shown: filings and quote in different currencies"
                }
                tone={pctClass(fcfYield)}
              />
              <Stat label="Acquisitions" value={fmtMoney(cf.acquisitions, period.currency)} />
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-base">Balance and margins</CardTitle>
            </CardHeader>
            <CardContent className="pt-0">
              <Stat label="Total assets" value={fmtMoney(bs.assets, period.currency)} />
              <Stat
                label="Net profit"
                value={fmtMoney(pl.net, period.currency)}
                hint={
                  pl.netMinorities
                    ? `Attributable to this company's shareholders; the group earned ${fmtMoney(pl.netGroup, period.currency)}`
                    : undefined
                }
              />
              <Stat
                label="Equity"
                value={fmtMoney(bs.equityOwners, period.currency)}
                hint={
                  bs.minorityInterest
                    ? `Attributable to this company's shareholders; a further ${fmtMoney(bs.minorityInterest, period.currency)} belongs to minorities in subsidiaries`
                    : undefined
                }
              />
              <Stat label="Borrowings" value={fmtMoney(bs.debt, period.currency)} />
              <Stat
                label="Net debt"
                value={fmtMoney(bs.netDebt, period.currency)}
                hint="Borrowings less cash"
                tone={bs.netDebt == null ? undefined : bs.netDebt <= 0 ? "text-emerald-500" : undefined}
              />
              <Stat
                label="Net debt to equity"
                value={bs.gearing == null ? "—" : `${bs.gearing.toFixed(2)}×`}
                tone={bs.gearing == null ? undefined : bs.gearing > 2 ? "text-red-500" : undefined}
              />
              <Stat label={filed?.template === "F" ? "Net interest income" : "Revenue"}
                value={fmtMoney(filed?.template === "F" ? pl.netInterestIncome : pl.revenue, period.currency)} />
              <Stat label="Operating margin" value={fmtPct(pl.operatingMargin)} tone={pctClass(pl.operatingMargin)} />
              <Stat label="Net margin" value={fmtPct(pl.netMargin)} tone={pctClass(pl.netMargin)} />
              <Stat label="Return on assets" value={fmtPct(bs.roa)} tone={pctClass(bs.roa)} />
              <Stat label="Return on equity" value={fmtPct(bs.roe)} tone={pctClass(bs.roe)} />
              <Stat
                label="Earnings a share"
                value={fmtPrice(perShare(pl.net), period.currency)}
                hint={issued ? `On ${basis === "consolidated" ? "group" : "parent"} profit` : undefined}
              />
              <Stat label="Book value a share" value={fmtPrice(perShare(bs.equityOwners), period.currency)} />
            </CardContent>
          </Card>
        </div>
      )}

      {/* ── Cash flow by year ── */}
      {fullYears.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle className="text-base">
              Cash flow as filed · {basis === "consolidated" ? "group" : "parent company"}
            </CardTitle>
            <p className="text-xs text-muted-foreground">
              From the cash flow statement itself, not reconstructed. Payments are negative, so free
              cash flow is operating cash flow plus capital spending. Figures in{" "}
              {fullYears[0].currency === "USD" ? "US dollars" : "soles"}.
            </p>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Year</TableHead>
                    <TableHead className="text-right">
                      {filed?.template === "F" ? "Net interest income" : "Revenue"}
                    </TableHead>
                    <TableHead className="text-right">Net profit</TableHead>
                    <TableHead className="text-right">Operating cash</TableHead>
                    <TableHead className="text-right">Capex</TableHead>
                    <TableHead className="text-right">Free cash flow</TableHead>
                    <TableHead className="text-right">Conversion</TableHead>
                    <TableHead className="text-right">Dividends</TableHead>
                    <TableHead className="text-right">Buybacks</TableHead>
                    <TableHead className="text-right">Net debt</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {[...fullYears].reverse().map((p) => {
                    const c = cashflow(p);
                    const b = balance(p);
                    const i = income(p);
                    return (
                      <TableRow key={p.year}>
                        <TableCell className="font-mono">{p.year}</TableCell>
                        <TableCell className="text-right font-mono">
                          {fmtMoney(filed?.template === "F" ? i.netInterestIncome : i.revenue, p.currency)}
                        </TableCell>
                        <TableCell className="text-right font-mono">{fmtMoney(i.net, p.currency)}</TableCell>
                        <TableCell className="text-right font-mono">{fmtMoney(c.operating, p.currency)}</TableCell>
                        <TableCell className="text-right font-mono">{fmtMoney(c.capex, p.currency)}</TableCell>
                        <TableCell
                          className={`text-right font-mono ${c.free == null ? "" : c.free >= 0 ? "text-emerald-500" : "text-red-500"}`}
                        >
                          {fmtMoney(c.free, p.currency)}
                        </TableCell>
                        <TableCell className="text-right font-mono text-xs text-muted-foreground">
                          {c.conversion == null ? "—" : `${c.conversion.toFixed(2)}×`}
                        </TableCell>
                        <TableCell className="text-right font-mono">{fmtMoney(c.dividends, p.currency)}</TableCell>
                        <TableCell className="text-right font-mono">{fmtMoney(c.buybacks, p.currency)}</TableCell>
                        <TableCell className="text-right font-mono text-xs text-muted-foreground">
                          {fmtMoney(b.netDebt, p.currency)}
                        </TableCell>
                      </TableRow>
                    );
                  })}
                </TableBody>
              </Table>
            </div>
            <p className="mt-4 text-xs text-muted-foreground">
              Over {fullYears.length} filed years: operating cash flow{" "}
              <span className="font-mono">{fmtPct(growth(fullYears, "operatingCashFlow"))}</span> a year,
              revenue <span className="font-mono">{fmtPct(growth(fullYears, "revenue"))}</span>, equity{" "}
              <span className="font-mono">{fmtPct(growth(fullYears, "equity"))}</span>.{" "}
              {issued && issuedFrom !== "bulletin" && (
                <>
                  Per-share figures use <span className="font-mono">{fmtCount(issued)}</span>{" "}
                  shares, from the {issuedFrom}
                  {structure?.partlyListed
                    ? ", because the bulletin counts only the class that trades and that is a fraction of this company"
                    : ", because the bulletin's count for this company is unusable"}
                  .{" "}
                </>
              )}
              <a href="/bvl/statements/eeff.csv" className="underline hover:text-foreground">
                Every account, every filer, as CSV
              </a>{" "}
              (filter on <code className="font-mono">{filed?.rpjCode}</code>).
            </p>
          </CardContent>
        </Card>
      )}

      {/* ── Filed figures ── */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base">Filed figures</CardTitle>
          <p className="text-xs text-muted-foreground">
            Profit, equity and revenue from the exchange&apos;s quarterly bulletin, over every share
            in issue. Parent-company accounts, so revenue is the parent&apos;s own and means little for
            a holding company; the group figures are in the tables above. The share count is the
            bulletin&apos;s where it counts the whole company, and the capital accounts&apos; where it
            counts only the class that trades.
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
