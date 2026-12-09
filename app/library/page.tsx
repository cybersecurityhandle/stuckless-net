import type { Metadata } from "next";

const DESCRIPTION =
  "Investor letters, essays and valuation classes worth reading, each linked to the publisher's own copy: Buffett, Howard Marks, Nick Sleep, Terry Smith, Damodaran, Keynes, Kahneman.";

export const metadata: Metadata = {
  alternates: { canonical: "/library" },
  title: "Reading library | Stuckless",
  description: DESCRIPTION,
  openGraph: {
    title: "Investing reading library",
    description: DESCRIPTION,
    url: "https://stuckless.net/library",
    siteName: "stuckless.net",
    type: "website",
  },
};

// Every entry points at the author's or publisher's own copy, never a mirror
// held here. Primary sources outlive re-uploads and keep the rights where they
// belong.
type Item = {
  title: string;
  by: string;
  span: string;
  href: string;
  host: string;
  note: string;
  gated?: string;
};

const SECTIONS: { title: string; blurb: string; items: Item[] }[] = [
  {
    title: "Shareholder and partnership letters",
    blurb: "Primary accounts of how capital actually got allocated, written while it was happening.",
    items: [
      {
        title: "Berkshire Hathaway shareholder letters",
        by: "Warren Buffett",
        span: "1977–2024",
        href: "https://www.berkshirehathaway.com/letters/letters.html",
        host: "berkshirehathaway.com",
        note: "The full run, free from Berkshire. 1977–2003 as HTML, 2004 onward as PDFs.",
      },
      {
        title: "President's letters",
        by: "Mark Leonard, Constellation Software",
        span: "2007\u20132021",
        href: "https://www.csisoftware.com/generic-document/?category=presidents-letters",
        host: "csisoftware.com",
        note: "Nineteen letters on hurdle rates, decentralisation and why he stopped giving guidance, posted by Constellation itself. The archive ends with February 2021: he stopped writing them, so the set is closed.",
      },
      {
        title: "Blue Chip Stamps and Wesco shareholder letters",
        by: "Charlie Munger",
        span: "1977\u20132009",
        href: "https://worldlypartners.com/charlie-munger-archive/",
        host: "worldlypartners.com",
        note: "Thirty-three years of Munger writing as the operator rather than being transcribed, filed year by year. The same archive holds his speeches, the Wesco meeting notes and the Daily Journal transcripts.",
      },
      {
        title: "Client letters",
        by: "Christopher Bloomstran, Semper Augustus",
        span: "1999\u20132025",
        href: "https://www.semperaugustus.com/clientletter",
        host: "semperaugustus.com",
        note: "Book-length annuals, each carrying a Berkshire teardown that is the deepest public analysis of the company anywhere. Reported numbers over adjusted ones, at length. The archive skips 2005\u20132013.",
      },
      {
        title: "Oaktree memos",
        by: "Howard Marks",
        span: "1990–present",
        href: "https://www.oaktreecapital.com/insights/memos",
        host: "oaktreecapital.com",
        note: "Oaktree's own archive, including the market-cycle memos and the compilations.",
      },
      {
        title: "Nomad Investment Partnership letters",
        by: "Nick Sleep and Qais Zakaria",
        span: "2001–2014",
        href: "https://igyfoundation.org.uk/nomad-partnership-letters/",
        host: "igyfoundation.org.uk",
        note: "Released by Sleep and Zakaria's own foundation, which is the authorised copy rather than one of the many re-uploads.",
      },
      {
        title: "Annual letters to partners",
        by: "François Rochon, Giverny Capital",
        span: "2017–2025 online",
        href: "https://givernycapital.com/en/letters-to-our-partners/",
        host: "givernycapital.com",
        note: "A Montreal manager reporting results against a declared owner's-earnings yardstick each year.",
      },
      {
        title: "Fundsmith annual letters",
        by: "Terry Smith",
        span: "2010–present",
        href: "https://www.fundsmith.co.uk/annual-letters/",
        host: "fundsmith.co.uk",
        note: "Return on capital as the whole thesis, plus Smith's running argument with adjusted earnings.",
      },
      {
        title: "Amazon shareholder letters",
        by: "Jeff Bezos",
        span: "1997–2020",
        href: "https://ir.aboutamazon.com/annual-reports-proxies-and-shareholder-letters/default.aspx",
        host: "ir.aboutamazon.com",
        note: "Filed with each annual report; the 1997 letter is reattached to every one of them.",
      },
      {
        title: "Turtle Creek commentary",
        by: "Turtle Creek Asset Management",
        span: "ongoing",
        href: "https://www.turtlecreek.ca/communications/",
        host: "turtlecreek.ca",
        note: "Concentrated Canadian compounders, with unusually plain writing about position sizing.",
        gated: "residency check and password",
      },
    ],
  },
  {
    title: "Essays and speeches",
    blurb: "Short pieces that carry more than most books.",
    items: [
      {
        title: "The Superinvestors of Graham-and-Doddsville",
        by: "Warren Buffett",
        span: "1984",
        href: "https://business.columbia.edu/insights/chazen-global-insights/superinvestors-graham-and-doddsville",
        host: "business.columbia.edu",
        note: "The Columbia talk on the 50th anniversary of Security Analysis, hosted by Columbia itself.",
      },
      {
        title: "How Inflation Swindles the Equity Investor",
        by: "Warren Buffett",
        span: "Fortune, May 1977",
        href: "https://fortune.com/article/buffett-how-inflation-swindles-the-equity-investor-fortune-classics-1977",
        host: "fortune.com",
        note: "Earnings on equity as a coupon that inflation does not raise. Fortune keeps it free in its Classics series.",
      },
      {
        title: "Poor Charlie's Almanack",
        by: "Charles T. Munger, edited by Peter D. Kaufman",
        span: "Stripe Press edition, 2023",
        href: "https://stripe.press/poor-charlies-almanack",
        host: "stripe.press",
        note: "The whole book free online, forewords and reading list included. Chapter Four holds the eleven talks, among them The Psychology of Human Misjudgment and The Art of Stock Picking. There is a free audiobook too.",
      },
      {
        title: "The Best of Charlie Munger: 1994\u20132011",
        by: "compiled by Yanan Ma Bledsoe from Whitney Tilson's archives",
        span: "2012",
        href: "https://www.valueplays.net/wp-content/uploads/The-Best-of-Charlie-Munger-1994-2011.pdf",
        host: "valueplays.net",
        note: "The USC and Harvard talks, Wesco meeting notes and essays in one bookmarked file. Released deliberately: Tilson supplied his own notes and asked for it to be circulated.",
      },
      {
        title: "The State of Long-Term Expectation",
        by: "John Maynard Keynes",
        span: "1936, General Theory ch. 12",
        href: "https://www.marxists.org/reference/subject/economics/keynes/general-theory/ch12.htm",
        host: "marxists.org",
        note: "Where the beauty contest and animal spirits come from. Public domain, so this full-text copy is clean.",
      },
      {
        title: "Maps of Bounded Rationality",
        by: "Daniel Kahneman",
        span: "2002 Nobel lecture",
        href: "https://www.nobelprize.org/prizes/economic-sciences/2002/kahneman/lecture/",
        host: "nobelprize.org",
        note: "Kahneman's own summary of the Tversky years, published free by the Nobel Foundation with the lecture video.",
      },
    ],
  },
  {
    title: "Valuation and research",
    blurb: "Teaching material and research archives the authors themselves give away.",
    items: [
      {
        title: "Valuation classes, lecture notes and webcasts",
        by: "Aswath Damodaran, NYU Stern",
        span: "updated each semester",
        href: "https://pages.stern.nyu.edu/~adamodar/New_Home_Page/teaching.html",
        host: "pages.stern.nyu.edu",
        note: "The whole MBA valuation and corporate finance sequence, slides and session recordings, posted free by Damodaran.",
      },
      {
        title: "Collected publications",
        by: "Daniel Kahneman, Princeton",
        span: "1962\u20132023",
        href: "https://kahneman.scholar.princeton.edu/publications",
        host: "kahneman.scholar.princeton.edu",
        note: "His own bibliography, around 200 papers from the pupil-dilation work to Noise, kept up after his death in 2024. A selected few are posted as PDFs, including the whole of his 1973 book Attention and Effort; the rest are citations to chase through a library.",
      },
      {
        title: "Research archive",
        by: "Michael Mauboussin",
        span: "1990s–present",
        href: "https://www.michaelmauboussin.com/",
        host: "michaelmauboussin.com",
        note: "Expected value, base rates and the frequency-versus-magnitude papers, collected on his own site.",
      },
    ],
  },
];

export default function Page() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8">
      <h1 className="text-3xl font-bold tracking-tight">Reading library</h1>
      <p className="mt-2 max-w-3xl text-muted-foreground">
        The letters, essays and classes I keep going back to. Every link goes to the author&apos;s or
        publisher&apos;s own copy, so nothing here is a mirror and nothing rots when someone&apos;s
        shared folder disappears.
      </p>

      {SECTIONS.map((s) => (
        <section key={s.title} className="mt-10">
          <h2 className="text-lg font-semibold">{s.title}</h2>
          <p className="mt-1 max-w-3xl text-sm text-muted-foreground">{s.blurb}</p>
          <ul className="mt-4 space-y-3">
            {s.items.map((it) => (
              <li key={it.href}>
                <a
                  href={it.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block rounded-md border border-border px-4 py-3 transition-colors hover:bg-muted/40"
                >
                  <div className="flex flex-wrap items-baseline gap-x-2 gap-y-1">
                    <span className="font-medium">{it.title}</span>
                    <span className="text-sm text-muted-foreground">{it.by}</span>
                    <span className="text-xs text-muted-foreground">· {it.span}</span>
                  </div>
                  <p className="mt-1 text-sm text-muted-foreground">{it.note}</p>
                  <p className="mt-1 text-xs text-muted-foreground">
                    {it.host}
                    {it.gated ? ` · ${it.gated}` : ""}
                  </p>
                </a>
              </li>
            ))}
          </ul>
        </section>
      ))}

    </div>
  );
}
