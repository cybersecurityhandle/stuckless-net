/**
 * Shared furniture for the per-company valuation write-ups under
 * /<company>/analysis: a plain table with an optional footnote for the
 * provenance of its figures, and a titled, anchor-linkable section.
 */

export type Cell = string | number;

export function Table({ head, rows, foot }: { head: Cell[]; rows: Cell[][]; foot?: string }) {
  return (
    <div className="mt-4 overflow-x-auto">
      <table className="w-full min-w-[32rem] border-collapse text-sm">
        <thead>
          <tr className="border-b border-border text-left">
            {head.map((h, i) => (
              <th key={i} className={`py-2 pr-4 font-medium ${i === 0 ? "" : "text-right"}`}>
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={i} className="border-b border-border/50">
              {r.map((c, j) => (
                <td key={j} className={`py-2 pr-4 ${j === 0 ? "" : "text-right tabular-nums"}`}>
                  {c}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      {foot ? <p className="mt-2 text-xs text-muted-foreground">{foot}</p> : null}
    </div>
  );
}

export function Section({ id, title, children }: { id: string; title: string; children: React.ReactNode }) {
  return (
    <section id={id} className="mt-12 scroll-mt-20">
      <h2 className="text-xl font-semibold tracking-tight">{title}</h2>
      <div className="mt-3 space-y-4 text-sm leading-relaxed text-muted-foreground">{children}</div>
    </section>
  );
}

export function SourceList({ sources }: { sources: { label: string; url: string }[] }) {
  return (
    <ul className="ml-5 list-disc space-y-1">
      {sources.map((s) => (
        <li key={s.url}>
          <a href={s.url} target="_blank" rel="noopener noreferrer" className="underline hover:text-foreground">
            {s.label}
          </a>
        </li>
      ))}
    </ul>
  );
}
