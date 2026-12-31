/**
 * Bridge charts for the valuation write-ups: a descending waterfall for "where
 * the money goes", and a zero-centred diverging bar for "what changed".
 *
 * Both are plain HTML and CSS so the analysis pages stay static server
 * components. Hover is a CSS-only lift; every value is direct-labelled, so the
 * hover state enhances and never gates, and each chart ships a table view.
 *
 * Data marks use the validated diverging pair (blue for money in or a
 * favourable move, red for money out or an unfavourable one). Both hexes clear
 * the lightness band, chroma floor, CVD separation, normal-vision floor and 3:1
 * contrast against this site's own light (#ffffff) and dark (#0a0a0a) surfaces.
 * Chrome and text use the site's own tokens, never a series colour.
 */

const UP = "bg-[#257de0] dark:bg-[#338ced]";
const DOWN = "bg-[#ec4647] dark:bg-[#eb6263]";

function fmt(n: number) {
  const s = Math.abs(n).toLocaleString("en-US");
  return n < 0 ? `(${s})` : s;
}

export type WaterfallRow = { label: string; total?: number; delta?: number; note?: string };

/**
 * Rows are walked in order. A `total` row draws from the baseline and resets the
 * running figure; a `delta` row floats between the running figure and where it
 * lands. Totals therefore double as a check on the deltas above them.
 */
type WaterfallBar = WaterfallRow & { from: number; to: number; value: number; isTotal: boolean };

function layout(rows: WaterfallRow[]): WaterfallBar[] {
  const bars: WaterfallBar[] = [];
  let running = 0;
  for (const r of rows) {
    if (r.total !== undefined) {
      running = r.total;
      bars.push({ ...r, from: 0, to: r.total, value: r.total, isTotal: true });
      continue;
    }
    const delta = r.delta ?? 0;
    const to = running;
    const from = running + delta;
    running = from;
    bars.push({ ...r, from: Math.min(from, to), to: Math.max(from, to), value: delta, isTotal: false });
  }
  return bars;
}

export function Waterfall({
  rows,
  caption,
  unit = "EUR m",
  foot,
}: {
  rows: WaterfallRow[];
  caption: string;
  unit?: string;
  foot?: string;
}) {
  const bars = layout(rows);
  const max = Math.max(...bars.map((b) => b.to));

  return (
    <figure className="mt-5">
      <figcaption className="text-xs font-medium text-foreground">{caption}</figcaption>
      <div className="mt-3 space-y-1.5">
        {bars.map((b, i) => (
          <div key={i} className="group grid grid-cols-[1fr_auto] items-center gap-x-3 gap-y-1 sm:grid-cols-[13rem_1fr_5rem]">
            <div className={`text-xs sm:order-1 ${b.isTotal ? "font-medium text-foreground" : ""}`}>{b.label}</div>
            <div className="col-span-2 h-5 sm:order-2 sm:col-span-1">
              <div className="relative h-full border-l border-border">
                <div
                  className={`absolute top-0 h-full transition-[filter] group-hover:brightness-110 ${
                    b.isTotal ? `${UP} rounded-r-[4px]` : `${b.value < 0 ? DOWN : UP} rounded-[4px]`
                  }`}
                  style={{ left: `${(b.from / max) * 100}%`, width: `${Math.max((b.to - b.from) / max, 0.004) * 100}%` }}
                />
              </div>
            </div>
            <div
              className={`text-right text-xs tabular-nums sm:order-3 ${
                b.isTotal ? "font-medium text-foreground" : ""
              }`}
            >
              {fmt(b.value)}
            </div>
          </div>
        ))}
      </div>
      <TableView
        head={["", unit]}
        rows={bars.map((b) => [b.label, fmt(b.value)])}
      />
      {foot ? <figcaption className="mt-2 text-xs text-muted-foreground">{foot}</figcaption> : null}
    </figure>
  );
}

export type MovementRow = { label: string; value: number; note?: string };

/** Signed movements on a shared zero line: left of it is a fall, right is a rise. */
export function Movements({
  rows,
  caption,
  unit = "EUR m",
  foot,
}: {
  rows: MovementRow[];
  caption: string;
  unit?: string;
  foot?: string;
}) {
  const max = Math.max(...rows.map((r) => Math.abs(r.value)));

  return (
    <figure className="mt-5">
      <figcaption className="text-xs font-medium text-foreground">{caption}</figcaption>
      <div className="mt-3 space-y-1.5">
        {rows.map((r, i) => {
          const w = (Math.abs(r.value) / max) * 50;
          return (
            <div key={i} className="group grid grid-cols-[1fr_auto] items-center gap-x-3 gap-y-1 sm:grid-cols-[13rem_1fr_5rem]">
              <div className="text-xs sm:order-1">{r.label}</div>
              <div className="col-span-2 h-5 sm:order-2 sm:col-span-1">
                <div className="relative h-full">
                  <div className="absolute inset-y-0 left-1/2 w-px -translate-x-1/2 bg-border" />
                  <div
                    className={`absolute top-0 h-full rounded-[4px] transition-[filter] group-hover:brightness-110 ${
                      r.value < 0 ? DOWN : UP
                    }`}
                    style={{ left: r.value < 0 ? `${50 - w}%` : "50%", width: `${Math.max(w, 0.4)}%` }}
                  />
                </div>
              </div>
              <div className="text-right text-xs tabular-nums sm:order-3">
                {r.value > 0 ? `+${r.value.toLocaleString("en-US")}` : fmt(r.value)}
              </div>
            </div>
          );
        })}
      </div>
      <TableView head={["", unit]} rows={rows.map((r) => [r.label, r.value > 0 ? `+${r.value.toLocaleString("en-US")}` : fmt(r.value)])} />
      {foot ? <figcaption className="mt-2 text-xs text-muted-foreground">{foot}</figcaption> : null}
    </figure>
  );
}

/** Three or four headline figures, for when the point is the comparison itself. */
export function Tiles({ tiles }: { tiles: { value: string; label: string; tone?: "up" | "down" | "flat" }[] }) {
  return (
    <div className="mt-5 grid gap-3 sm:grid-cols-3">
      {tiles.map((t) => (
        <div key={t.label} className="rounded-md border border-border px-4 py-3">
          <div
            className={`text-2xl font-semibold tabular-nums ${
              t.tone === "down"
                ? "text-[#c22f30] dark:text-[#eb6263]"
                : t.tone === "up"
                  ? "text-[#1b64be] dark:text-[#338ced]"
                  : "text-foreground"
            }`}
          >
            {t.value}
          </div>
          <div className="mt-1 text-xs text-muted-foreground">{t.label}</div>
        </div>
      ))}
    </div>
  );
}

function TableView({ head, rows }: { head: string[]; rows: string[][] }) {
  return (
    <details className="mt-3 text-xs">
      <summary className="cursor-pointer text-muted-foreground hover:text-foreground">Table view</summary>
      <table className="mt-2 w-full border-collapse">
        <thead>
          <tr className="border-b border-border text-left">
            {head.map((h, i) => (
              <th key={i} className={`py-1.5 pr-4 font-medium ${i === 0 ? "" : "text-right"}`}>
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={i} className="border-b border-border/50">
              {r.map((c, j) => (
                <td key={j} className={`py-1.5 pr-4 ${j === 0 ? "" : "text-right tabular-nums"}`}>
                  {c}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </details>
  );
}
