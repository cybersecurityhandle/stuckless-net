import type { Metadata } from "next";
import Link from "next/link";
import { Section, SourceList, Table } from "@/components/analysis";
import { Movements, Waterfall } from "@/components/bridge";

export const metadata: Metadata = {
  alternates: { canonical: "/prosus/analysis" },
  title: "Prosus: Tencent for less than Tencent, and what comes with it | Stuckless",
  description:
    "A value read of Prosus (AMS:PRX) on its own filings: a 40% discount to net asset value, a market value below the Tencent stake less debt, and a group that earns nothing outside Tencent on its own preferred measure.",
};

/* Figures are from Prosus N.V.'s condensed consolidated interim financial
 * statements to 30 September 2026, its summary annual report to 31 March 2026,
 * and the net asset value, buyback and shares in issue pages on prosus.com, read
 * on 31 December 2026. Tencent figures are from its Q3 2026 release of 18
 * November 2026 and its 2025 annual results. Voting control is from Naspers's
 * 2026 annual financial statements. Prosus reports in US dollars and trades in
 * euros; the rate used is the one its own net asset value table implies, 1.063
 * dollars per euro. Arithmetic that is mine is labelled as such. */

const AS_AT =
  "Six months to 30 September 2026; net asset value at 30 December 2026; share price €34.05 at 31 December 2026";

const NAV_WATERFALL = [
  { label: "Tencent, 2,036.4m shares", total: 91600 },
  { label: "Other listed stakes", delta: 7000 },
  { label: "OLX", delta: 8600 },
  { label: "iFood", delta: 6200 },
  { label: "Just Eat Takeaway.com", delta: 3800 },
  { label: "PayU", delta: 3600 },
  { label: "Everything else unlisted", delta: 10900 },
  { label: "Net debt", delta: -7100 },
  { label: "Net asset value", total: 124600 },
  { label: "Discount", delta: -50100 },
  { label: "Market capitalisation", total: 74500 },
];

const HAIRCUTS = [
  ["As Prosus publishes it", "124.6", "56.9", "40%"],
  ["Halve every unlisted asset except OLX, deduct head office", "110.3", "50.4", "32%"],
  ["Tencent, other listed stakes and OLX only, less debt and head office", "98.0", "44.8", "24%"],
  ["Tencent only, less debt and head office", "82.4", "37.7", "10%"],
];

const EARNINGS = [
  ["Tencent", "3,843", "8,117", "4,361", "8,635"],
  ["Everything else, after head office and interest", "157", "223", "(98)", "(32)"],
  ["Adjusted earnings", "4,000", "8,340", "4,263", "8,603"],
  ["Headline earnings", "2,680", "6,321", "3,385", "7,026"],
  ["Net profit, shareholders", "5,632", "11,638", "4,103", "10,109"],
  ["Of which gains on selling stakes in associates", "3,519", "4,858", "817", "2,156"],
];

const UNITS = [
  { label: "OLX (classifieds)", value: 272 },
  { label: "Despegar (travel)", value: 17 },
  { label: "iyzico (payments, Türkiye)", value: 10 },
  { label: "Other", value: 5 },
  { label: "iFood (delivery, Brazil)", value: -2 },
  { label: "PayU (payments, India)", value: -3 },
  { label: "eMAG (retail, Romania)", value: -14 },
  { label: "Just Eat Takeaway.com", value: -33 },
  { label: "Head office", value: -145 },
];

const VALUES = [
  ["OLX", "8.6", "550", "16x", "Revenue up 13%, margin 51%. The one clear prize."],
  ["iFood", "6.2", "244", "25x", "38x without a $79m one-off tax benefit."],
  ["Just Eat Takeaway.com", "3.8", "100", "38x", "On this year's guidance, before one-off costs. Bought for $4.9bn in October 2025."],
  ["PayU India", "3.6", "31", "116x", "Payments revenue fell 4% in local currency."],
  ["eMAG", "2.0", "99", "20x", "Loss-making after depreciation and share awards in the half."],
  ["Despegar", "1.7", "140", "12x", "Bought for $1.8bn in May 2025."],
  ["iyzico", "1.2", "32", "38x", ""],
];

const CASH = [
  ["Free cash flow as Prosus reports it", "1,296", "1,512", "1,061", "1,277"],
  ["Interest received", "502", "760", "199", "457"],
  ["Interest paid", "(317)", "(608)", "(385)", "(676)"],
  ["Free cash flow after interest", "1,481", "1,664", "875", "1,058"],
  ["Of which the Tencent dividend", "1,237", "1,237", "1,400", "1,400"],
  ["Everything else", "244", "427", "(525)", "(342)"],
];

const BUYBACK = [
  ["Prosus shares bought, June 2022 to September 2026", "998.3m", "$35.36", "$36.20"],
  ["Prosus shares bought, April to September 2026", "55.0m", "$45.45", "$36.20"],
  ["Tencent shares sold, April to September 2026", "22.0m", "$58.57", "$45.00"],
  ["Delivery Hero shares sold, April and May 2026", "28.8m", "$24.68", "$41.25"],
];

const DECISIONS = [
  ["Sold 2% of Tencent at HK$595", "April 2021", "$14.7bn received", "$8.6bn", "Excellent. The best trade on the page."],
  ["Swapped Tencent shares for its own", "Since June 2022", "$35.3bn spent", "$36.1bn", "Good, at a discount, but slowed at the wrong time."],
  ["Bought the last third of iFood", "November 2022", "$1.6bn", "$2.1bn", "Good so far. The price war decides it."],
  ["Sold Avito, its Russian classifieds business", "October 2022", "$2.4bn received", "$568m gain", "Excellent. Got cash out eight months into the war."],
  ["Backed Swiggy", "2017 to now", "$1.3bn", "$1.75bn, $452m of it cash", "Good, but it sold little near $4bn."],
  ["Backed Meesho", "2019 to now", "$134m in 2021, earlier sums not found", "$1.5bn", "Very good. $831m gain booked on listing."],
  ["Sold Trip.com", "Year to March 2025", "$1.5bn received", "$494m gain", "Good. A clean exit."],
  ["Sold Remitly", "May 2025 to June 2026", "$730m received", "About $410m gain", "Good. Sold in stages, now fully out."],
  ["Bought Despegar", "May 2025", "$1.8bn", "$1.7bn", "Unproven. Lost $87m by March 2026."],
  ["Bought La Centrale", "November 2025", "$1.3bn", "Inside OLX", "Sensible fit, full price: 160 times its $8m profit."],
  ["Bought into BYJU'S", "2018 to 2021", "$536m", "Nil", "Total loss."],
  ["Built, then closed, OLX Autos", "To 2023", "$648m of trading losses in two years", "Sold or shut", "Poor. A capital-heavy trade bolted to a capital-light one."],
  ["Held VK in Russia", "To March 2022", "$700m written off", "Nil", "Sanctions. Bad luck more than bad judgement."],
  ["Kept Meituan shares received from Tencent", "Since late 2022", "$4.5bn when received", "$2.6bn, $1.0bn of it cash", "Poor. Said it would sell in due course, then waited."],
  ["Bought Just Eat Takeaway.com", "October 2025", "$4.9bn", "$3.8bn", "Poor so far, and it forced the next line."],
  ["Sold 28.8m Delivery Hero shares", "April and May 2026", "$710m received", "$1.27bn at Uber's offer", "Very poor. See below."],
  ["Bought Stack Overflow", "August 2021", "$1.7bn", "Goodwill nil", "Terrible. At least $1.27bn impaired."],
  ["Raised Delivery Hero from 17% to 27%, the last 6.5%", "March to October 2021", "$2.3bn", "Under $1.0bn", "Terrible. Bought near the top."],
];

const DECISION_MOVES = [
  { label: "Tencent sold in 2021", value: 6100 },
  { label: "Tencent swapped for Prosus shares", value: 2400 },
  { label: "Meesho", value: 800 },
  { label: "Avito", value: 600 },
  { label: "Swiggy", value: 500 },
  { label: "Last third of iFood", value: 500 },
  { label: "Trip.com", value: 500 },
  { label: "Remitly", value: 400 },
  { label: "Despegar", value: -100 },
  { label: "BYJU'S", value: -500 },
  { label: "Delivery Hero, sold too early", value: -600 },
  { label: "OLX Autos", value: -600 },
  { label: "VK", value: -700 },
  { label: "Just Eat Takeaway.com", value: -1100 },
  { label: "Stack Overflow", value: -1300 },
  { label: "Delivery Hero, last 6.5% bought", value: -1400 },
  { label: "Meituan, held", value: -1900 },
];

const PROGRESS = [
  ["OLX and other classifieds", "56", "172", "273", "427", "494"],
  ["iFood", "(65)", "96", "226", "358", "192"],
  ["All operating businesses", "(413)", "38", "487", "913", "765"],
  ["Head office", "(173)", "(156)", "(308)", "(294)", "(289)"],
  ["Group", "(586)", "(118)", "179", "619", "476"],
];

const PROGRESS_MOVES = [
  { label: "All other businesses", value: 532 },
  { label: "iFood", value: 423 },
  { label: "OLX and other classifieds", value: 371 },
  { label: "Head office", value: -121 },
];

const SCENARIOS = [
  ["HK$250", "44.8", "33.6", "26.9", "22.4"],
  ["HK$300", "50.7", "38.0", "30.4", "25.3"],
  ["HK$352.80 (now)", "57.0", "42.7", "34.2", "28.5"],
  ["HK$450", "68.5", "51.4", "41.1", "34.2"],
  ["HK$550", "80.4", "60.3", "48.2", "40.2"],
];

const QUESTIONS = [
  {
    q: "Is 7x earnings real?",
    why: "No. Trailing net profit of $10,109m puts the shares on 7.4x, but $2,156m of that is gains on selling stakes in associates, almost all of it Tencent. Headline earnings, which remove those gains, give 10.6x. Adjusted earnings give 8.7x, but they add back share-based pay, and nearly all of that is Tencent's. I would use 10.6x, and remember that it is a multiple of Tencent's profit, of which Prosus receives only the dividend in cash.",
  },
  {
    q: "Why does the discount exist?",
    why: "Because the owner of a Prosus share cannot reach the assets. Naspers holds 43% of the economics and 75.78% of the votes. Between the shareholder and Tencent sit $7.1bn of net debt, head office costs of about $206m a year, and a management team that spent $8.0bn on acquisitions in one year. The published net asset value deducts the debt. It does not deduct head office. Tax is not the reason. Prosus is Dutch, and its accounts treat gains on selling subsidiaries and associates as non-taxable: in the year to March 2026 it booked a $4.7bn gain on Tencent shares, and its whole tax charge was $117m.",
  },
  {
    q: "Is management paid to close it?",
    why: "The CEO's one-off award has a face value of $100m and pays only if the combined value of Prosus and Naspers doubles from $84bn in July 2024 to $168bn by June 2028 and holds for a year, with returns ahead of peers. On the award's own free-float formula I get no more than about $73bn today, so it is below where it started. An award this far from paying gives little reason for patience, and that is worth watching.",
  },
  {
    q: "What are insiders doing?",
    why: "A family trust linked to the chairman, Koos Bekker, sold about 2.8m shares between 17 and 21 December 2026 at around €32, to fund building work at hospitality venues. It kept 80% of its holding. I would read little into the reason and note the price.",
  },
  {
    q: "Why not just buy Tencent?",
    why: "It is the right comparison. One Prosus share carries 0.99 of a Tencent share, worth €41.87. Take off €3.24 of debt and €0.94 for head office and €37.69 is left, against a price of €34.05. So Prosus is Tencent about 10% cheaper with the other businesses thrown in. In exchange you give up control over what happens to the dividend and the sale proceeds. If you do not want Tencent at HK$352.80, nothing else here is large enough to change the answer.",
  },
];

const BASE = "https://www.prosus.com/~/media/Files/P/prosus-corp-v2/results-reports-and-events-archive";

const SOURCES = [
  {
    label: "Prosus, Condensed consolidated interim financial statements, 30 September 2026",
    url: `${BASE}/latest-results/hy2027/hy2027-consolidated-financial-statements.pdf`,
  },
  {
    label: "Prosus, Summary from the annual report, 31 March 2026",
    url: `${BASE}/annual-report/2026/prosus-financial-results-fy26-booklet.pdf`,
  },
  {
    label: "Prosus, Annual report 2026, note 19 for tax on disposals",
    url: "https://www.prosus.com/~/media/Files/P/prosus-corp-v2/results-reports-and-events-archive/annual-report/2026/fy2026-annual-report.pdf",
  },
  {
    label: "Prosus, Annual report 2025, for the buyback and Tencent sales",
    url: `${BASE}/annual-report/2025/fy2025-annual-report.pdf`,
  },
  {
    label: "Prosus, Annual report 2024, for Stack Overflow and BYJU'S",
    url: "https://www.prosus.com/~/media/Files/P/prosus-corp-v2/AR2024/2resultsarchive/01annualreport/fy2024annualreport.pdf",
  },
  {
    label: "Prosus, Annual report 2023, for the 2021 and 2022 acquisitions",
    url: "https://www.prosus.com/~/media/Files/P/Prosus-CORP/menu-footer-pdf/prosus-annual-report2023.pdf",
  },
  {
    label: "Prosus, Sale of 4.5% of Delivery Hero to Uber, April 2026",
    url: "https://www.prosus.com/news-insights/2026/prosus-sells-4-point-5-percent-stake-in-delivery-hero-to-uber",
  },
  {
    label: "Borsa Italiana, Sale of 5% of Delivery Hero to Aspex, May 2026",
    url: "https://www.borsaitaliana.it/borsa/notizie/radiocor/finance/dettaglio/prosus-sells-5-delivero-hero-stake-at-22-eurshare-gross-proceeds-335-mln-eur-nRC_11052026_0802_58139950.html?lang=en",
  },
  {
    label: "Uber, Offer for Delivery Hero, July 2026",
    url: "https://www.sec.gov/Archives/edgar/data/0001543151/000155278126000382/e26302_ex99-1.htm",
  },
  {
    label: "Yahoo Finance, on the April 2021 Tencent sale",
    url: "https://ca.finance.yahoo.com/news/prosus-raises-14-7-billion-093559150.html",
  },
  {
    label: "MarketScreener, on the VK write-off, March 2022",
    url: "https://www.marketscreener.com/quote/stock/PROSUS-N-V-66148584/news/Prosus-to-write-off-700-mln-stake-in-Russia-s-VK-Group-39685038/",
  },
  {
    label: "Business Standard, on the total put into Swiggy",
    url: "https://www.business-standard.com/companies/start-ups/global-investment-group-prosus-eyes-five-india-listings-in-12-18-months-124120200917_1.html",
  },
  {
    label: "Bloomberg, on the March 2018 Tencent sale",
    url: "https://www.bloomberg.com/news/articles/2018-03-23/naspers-still-has-a-massive-stake-in-tencent",
  },
  {
    label: "South China Morning Post, on the 2001 Tencent investment",
    url: "https://www.scmp.com/news/china-insider/article/1432550/south-african-publishing-group-struck-gold-taking-chance-tencent",
  },
  { label: "Prosus, Net asset value", url: "https://www.prosus.com/investors/investing-in-prosus/net-asset-value" },
  { label: "Prosus, Shares in issue", url: "https://www.prosus.com/investors/share-information/shares-in-issue" },
  {
    label: "Prosus, Remuneration report 2025, for the CEO award",
    url: "https://www.prosus.com/~/media/Files/P/prosus-corp-v2/investors/agm/fy2025/fy2025-remuneration-report.pdf",
  },
  {
    label: "Prosus, Changes to directors' interests, 22 December 2026",
    url: "https://www.prosus.com/news-insights/2026/changes-to-directors-interests-22-12-2026",
  },
  {
    label: "Naspers, Annual financial statements 2026, for voting control",
    url: "https://www.naspers.com/~/media/Files/N/Naspers-Corp-V2/results-reports-and-events-archive/latest-results/fy-2026/naspers-annual-financial-statements-2026.pdf",
  },
  {
    label: "Tencent, Third quarter 2026 results, 18 November 2026",
    url: "https://www.tencent.com/wp-content/uploads/2026/11/Tencent-Announces-2026-Third-Quarter-Results.pdf",
  },
  {
    label: "Tencent, 2025 annual and fourth quarter results",
    url: "https://static.www.tencent.com/uploads/2026/03/18/e6a646796d0d869acc76271c9ee1a6a5.pdf",
  },
  {
    label: "Caixin, on Meituan's launch of Keeta in Brazil, October 2025",
    url: "https://www.caixinglobal.com/2025-10-31/meituans-expansion-into-brazil-sets-up-showdown-with-local-food-delivery-services-102377974.html",
  },
  {
    label: "RetailDetail, on the Delivery Hero condition attached to the Just Eat Takeaway.com deal",
    url: "https://www.retaildetail.eu/news/food/acquisition-of-just-eat-takeaway-completed-the-hard-work-is-just-beginning/",
  },
];

export default function Page() {
  return (
    <main className="mx-auto max-w-4xl px-4 py-10 text-sm leading-6 text-muted-foreground">
      <nav className="text-xs text-muted-foreground">
        <Link href="/" className="hover:text-foreground">
          Home
        </Link>
        <span className="px-2">/</span>
        <Link href="/screener" className="hover:text-foreground">
          Watchlist
        </Link>
        <span className="px-2">/</span>
        <span className="text-foreground">Prosus</span>
      </nav>

      <h1 className="mt-4 text-3xl font-bold tracking-tight">
        Prosus: Tencent for less than Tencent, and what comes with it
      </h1>
      <p className="mt-3 text-muted-foreground">
        A value read of Prosus (AMS:PRX) on its own filings. At €34.05 the company is worth $74.5bn. Its Tencent stake
        alone is worth $91.6bn, or $84.5bn after all the net debt. Everything else, from OLX to iFood to Just Eat
        Takeaway.com, is priced at about minus $10bn. The published discount to net asset value is 40%. The discount is
        real, but so is the reason for it: outside Tencent, the group&apos;s adjusted earnings over the last twelve
        months were minus $32m.
      </p>
      <p className="mt-2 text-xs text-muted-foreground">{AS_AT}</p>

      <div className="mt-6 flex flex-wrap gap-3 text-sm">
        <Link href="/screener" className="rounded-md border border-border px-3 py-1.5 hover:bg-muted/40">
          Where it sits on the watchlist
        </Link>
        <Link href="/berkshire/analysis" className="rounded-md border border-border px-3 py-1.5 hover:bg-muted/40">
          A holding company without the discount
        </Link>
      </div>

      <Section id="nav" title="What you own, and what you pay">
        <Waterfall
          rows={NAV_WATERFALL}
          unit="US$ m"
          caption="From the assets to the share price, 30 December 2026 (US$ m)"
          foot="Asset values and net debt are from Prosus's own net asset value table. Listed stakes are at market prices. Unlisted ones are averages of 18 analysts' estimates or recent funding rounds, which Prosus publishes without endorsing. The grouping, the market capitalisation and the discount are mine, on 2,058.5m net shares at 11 December."
        />
        <p>
          Tencent is 70% of the assets. In 2026 Prosus fell 36% and Tencent, measured in euros, fell 35%. All the
          acquisitions, the AI announcements and the operating results between them moved the shares by about a point
          relative to the stake. Whatever else it says, this is a Tencent holding first.
        </p>
        <p>The unlisted values are opinions, so here is the same sum with progressively less trust in them.</p>
        <Table
          head={["What you count", "Net asset value $bn", "Per share EUR", "Discount at €34.05"]}
          rows={HAIRCUTS}
          foot="My arithmetic on Prosus's table. Head office is taken at ten times its trailing cost of $206m, a deduction the published figure does not make."
        />
        <p>
          The last row is the useful one. Give no value at all to OLX, iFood, Meituan, Delivery Hero and the rest, and
          the shares are still 10% below what is left. Tencent would have to fall a further 9%, to about HK$322, before
          that stopped being true.
        </p>
      </Section>

      <Section id="earnings" title="Take Tencent out and there are no earnings">
        <Table
          head={["US$ millions", "H1 FY26", "FY26", "H1 FY27", "Trailing twelve months"]}
          rows={EARNINGS}
          foot="Financial years end on 31 March, so H1 FY27 is the six months to 30 September 2026. Period figures are Prosus's own; the everything else row and the trailing column are my subtraction. Adjusted earnings were called core headline earnings until April 2026. Prosus reports Tencent with a three month lag."
        />
        <p>
          The annual results presentation in June said the company had gone from &quot;Tencent minus&quot; to
          &quot;Prosus plus&quot;, because earnings outside Tencent had more than doubled to $223m. Six months later that
          figure was minus $98m.
        </p>
        <Movements
          rows={UNITS}
          unit="US$ m"
          caption="Operating profit by business before acquisition amortisation, six months to 30 September 2026 (US$ m)"
          foot="Prosus's adjusted EBIT, which deducts depreciation, leases and share awards but not amortisation of acquired intangibles. The bars sum to the reported $107m. On the statutory measure the group lost $133m."
        />
        <p>
          <span className="font-medium text-foreground">OLX is the business.</span> It earned $272m, more than the whole
          group. Nothing else on the list covers head office.
        </p>
        <p>
          <span className="font-medium text-foreground">iFood is in a price war.</span> It was the crown jewel, with
          $184m of adjusted EBITDA a year ago. It made $28m this time, and $79m of tax credits relating to 2022 and 2023
          are inside that number, so the underlying result was a $51m loss. Food delivery revenue fell 7% in local
          currency even though orders in September were up 11%, because discounts come off revenue. The attackers are
          99Food and Keeta. Keeta belongs to Meituan, in which Prosus still holds $1.6bn. Prosus expects more than $100m
          of adjusted EBITDA from iFood for the full year, against $400m last year.
        </p>
        <p>
          <span className="font-medium text-foreground">Just Eat Takeaway.com is a turnaround.</span> Prosus paid $4.9bn
          in October 2025 and analysts now carry it at $3.8bn. Orders returned to growth in September for the first time
          in 55 months, which is a real sign and a very short one.
        </p>
      </Section>

      <Section id="values" title="Are the unlisted values believable?">
        <Table
          head={["", "Carried at $bn", "Adjusted EBITDA $m", "Multiple", "Note"]}
          rows={VALUES}
          foot="Values are from Prosus's net asset value table. Adjusted EBITDA is trailing twelve months, except Just Eat Takeaway.com, which is company guidance for the year to March 2027. Multiples are mine and ignore each unit's own debt and minorities. Adjusted EBITDA is before share awards."
        />
        <p>
          OLX at 16x EBITDA is a reasonable price for a growing classifieds business, and I would accept it. The others
          are priced on what they might become. That is why the haircut table halves them, and why it still leaves OLX
          alone.
        </p>
      </Section>

      <Section id="cash" title="The cash does not cover the buyback">
        <Table
          head={["US$ millions", "H1 FY26", "FY26", "H1 FY27", "Trailing twelve months"]}
          rows={CASH}
          foot="The first three rows and the Tencent dividend are Prosus's own. The two after-interest rows and the trailing column are mine."
        />
        <p>
          Prosus&apos;s definition of free cash flow leaves interest out. That was harmless when it had more cash than
          it needed, and it is not now: in the latest half it paid $385m of interest and received $199m. After
          interest, trailing free cash flow is $1,058m, a 1.4% yield, and the Tencent dividend is more than all of it.
          Without that dividend the group used $342m.
        </p>
        <p>
          Against that, it plans $5bn of buybacks this year. The difference has to come from selling things. In the
          first half $1.3bn came from Tencent shares and $1.2bn from other stakes, chiefly Delivery Hero, Remitly and
          Meituan. The supply of other stakes is finite.
        </p>
      </Section>

      <Section id="buyback" title="Is the buyback creating value?">
        <Table
          head={["", "Shares", "Average price", "Price now"]}
          rows={BUYBACK}
          foot="Share counts and dollar totals are Prosus's own; the averages are my division. Prices now are at 30 and 31 December 2026, converted at the rates in Prosus's net asset value table."
        />
        <p>
          In principle, yes. Buying at a 40% discount gets $1.67 of assets for each dollar. At today&apos;s prices a $5bn
          year adds about 3% to net asset value per share, by my arithmetic. Prosus puts the total since June 2022 at
          17%, compared with doing nothing, and it has retired about a third of the free float.
        </p>
        <p>
          Two qualifications. The average price paid since 2022 is $35.36 and the shares are at $36.20, so the buyback
          has not yet been rewarded in the market. And the company&apos;s claim of $49bn returned counts $13.8bn of
          Naspers buying its own shares with money from selling Prosus shares, which returns nothing to a Prosus holder.
        </p>
      </Section>

      <Section id="management" title="Management, decision by decision">
        <Table
          head={["Decision", "When", "Paid or received", "Worth now", "Verdict"]}
          rows={DECISIONS}
          foot="Amounts paid, received and written off are from Prosus's filings, except the 2021 Tencent price, the VK write-off and the total put into Swiggy, which are from press reports. Values now are market prices, Uber's offer, or the analyst averages Prosus publishes. The comparisons and verdicts are mine."
        />
        <Movements
          rows={DECISION_MOVES}
          unit="US$ m"
          caption="What each decision has gained or cost so far (US$ m, rounded)"
          foot="My arithmetic, and not all on one basis: value now against cost where I have both, and otherwise the gain, write-off or trading loss Prosus reported. La Centrale has no separate value. Ignores dividends and share distributions given up on the Tencent sold, which would trim the first two bars, and what each purchase earned or lost while held."
        />
        <p>
          <span className="font-medium text-foreground">The pattern is hard to miss.</span> Selling Tencent and
          buying Prosus gained about $8.5bn. Everything else nets to a loss of about $4.9bn: $3.3bn of gains against $8.2bn of
          losses. The gains came from early stakes and well-timed sales. The losses came from large purchases at full prices and
          from holding on too long. Management is a good seller and a poor buyer, and it keeps choosing to buy.
        </p>
        <p>
          <span className="font-medium text-foreground">2021 was the worst year and the best.</span>{" "}
          Prosus sold Tencent
          near its peak, then spent heavily near the same peak. Stack Overflow cost $1.7bn in August 2021. It was
          impaired by $560m, then $372m, then $334m including its brand, and none of the goodwill is left. The last 4%
          of the March 2021 Delivery Hero purchase and the 2.5% added that autumn cost $2.3bn together. The same share of the
          company is worth less than $1bn even at Uber&apos;s offer.
        </p>
        <p>
          <span className="font-medium text-foreground">Delivery Hero was then sold far too cheaply.</span> Buying Just Eat
          Takeaway.com required a cut in that stake. In April 2026 Prosus sold 13.6m shares to Uber at €20.00, and in May
          15.2m to Aspex at €22.00. In July Uber offered €41.50 for the whole company. The same buyer offered twice
          the price three months later. Both sales were at a premium of about 22% to the recent average, so they looked fair
          on the day. They still cost holders about $560m, which takes the true bill for Just Eat Takeaway.com to about $5.5bn for something
          analysts carry at $3.8bn. The remaining 51.1m shares are pledged to Uber at €41.50, which rescues
          the rest if the deal completes.
        </p>
        <p>
          <span className="font-medium text-foreground">The buyback slowed when it should have sped up.</span> Prosus sold
          161m Tencent shares in the year to March 2025 at about $53, then only 96m the next year at about $68, a slowdown
          it calls deliberate. Tencent is now $45. That is hindsight, but the filings show where the money went instead:
          $8.0bn on acquisitions, in the year its Tencent sales
          fetched the most.
        </p>
        <p>
          <span className="font-medium text-foreground">It is still buying.</span> Since June it has agreed to pay $458m for
          12% of Alan, about $220m for Caju and $100m for 9% of Navi. That is $778m for a health insurer, an
          employee benefits firm and an Indian lender, from a group that used $342m of cash over the last year before
          its Tencent dividend, while its own shares trade 40% below stated value. I cannot see the case for any of
          them ahead of the buyback.
        </p>
        <p>
          <span className="font-medium text-foreground">Who owns which mistake.</span>{" "}
          Stack Overflow, BYJU&apos;S, OLX
          Autos and the Delivery Hero purchases belong to Bob van Dijk, who left in September 2023. Fabricio Bloisi took over in July
          2024. The $8.0bn of deals and the Delivery Hero sale are his, and I put them about $1.8bn behind so far. It is early, and
          Just Eat Takeaway.com&apos;s orders have only just stopped falling. But the first two years look more like the old regime than a
          break from it.
        </p>
        <p>
          <span className="font-medium text-foreground">Pay does not punish it.</span>{" "}
          Reducing the discount was worth only
          10% of the chief executive&apos;s annual bonus. He missed it, scored nothing on that line, and still collected
          79% of the maximum. In his favour, the bonus itself was small at $653,000, and in July 2025 he
          bought about 415,000 shares with his own money at around €48. They are down about 29%, so he has lost alongside everyone else.
        </p>
      </Section>

      <Section id="right" title="What it gets right">
        <p>
          Quite a lot, and the last section would be unfair without it. The best evidence is in the businesses it already
          owned.
        </p>
        <Table
          head={["Operating profit, US$ m", "FY23", "FY24", "FY25", "FY26", "Trailing twelve months"]}
          rows={PROGRESS}
          foot="Prosus's trading profit to FY24 and adjusted EBIT from FY25, before amortisation of acquired intangibles. The FY24 figures are the same under both names. FY25 is as restated for costs moved to head office. FY26 includes about $108m from acquisitions. The trailing column is mine. Financial years end on 31 March."
        />
        <Movements
          rows={PROGRESS_MOVES}
          unit="US$ m"
          caption="How a $586m loss became a $619m profit, FY23 to FY26 (US$ m)"
          foot="My subtraction from the table above. Head office rose partly because about $55m of cost was moved into it."
        />
        <p>
          <span className="font-medium text-foreground">It fixed the losses.</span> In three years the operating
          businesses went from losing $413m to earning $913m. Acquisitions explain only about $108m of that. This is the
          strongest thing management has done outside Tencent, and it is easy to miss because interest,
          associates and minorities still take the total outside Tencent to about nil.
        </p>
        <p>
          <span className="font-medium text-foreground">OLX is excellent.</span> Operating profit has gone from $56m to
          $494m, and it now keeps 51% of revenue as adjusted EBITDA. Management closed the car trading business that
          was dragging on it, kept the listings business and widened its margins. At $8.6bn it is worth more
          than twice Just Eat Takeaway.com.
        </p>
        <p>
          <span className="font-medium text-foreground">iFood was a success before it was a fight.</span> It went from a
          $65m loss to a $358m profit. Its finance arm made $51m in the latest half, when the group as
          a whole made $107m. The price war has since wiped out the profit on delivery, so this one is a win under
          review.
        </p>
        <p>
          <span className="font-medium text-foreground">It sells well when it chooses to.</span> Tencent at HK$595.
          Avito for $2.4bn in cash, months after the invasion of Ukraine, when VK went to nothing. Trip.com for $1.5bn and
          Remitly for $730m. Delivery Hero is the exception, and there it was a forced seller.
        </p>
        <p>
          <span className="font-medium text-foreground">The buyback is real.</span>{" "}
          The free float is down 34% since June
          2022 and the discount has narrowed by 14 points. Few holding companies sell their best asset to
          retire their own shares, because it shrinks the empire. Prosus did, and on Tencent&apos;s price and its own the swap is about
          $2.4bn ahead before dividends given up.
        </p>
        <p>
          <span className="font-medium text-foreground">It borrowed at the right time.</span> Prosus has $15.8bn of bonds,
          all at fixed rates averaging about 3.2%, most of them sold in 2020 to 2022 and running as far as 2052. Its newest ten-year
          euro bond, from July 2025, cost 4.34%. It also removed the circular shareholding with Naspers in 2023, which
          made the group easier to value.
        </p>
        <p>
          <span className="font-medium text-foreground">And then there is Tencent.</span> Naspers paid $32m for 46.5% of it
          in 2001 and sold nothing for 17 years. Counting $9.8bn sold in 2018, $14.7bn in 2021, about $34bn since 2022 and the
          $91.6bn left, that is roughly $150bn before dividends. It is one of the best investments
          ever made. It is also 25 years old. Koos Bekker, who led it, is still chairman, but nothing since has come close.
        </p>
        <p>
          So the fair description is a good owner, a good seller and a poor buyer. If it stopped making large
          acquisitions, ran OLX and iFood, and kept retiring shares, I would use a smaller discount.
        </p>
      </Section>

      <Section id="tencent" title="So the question is Tencent">
        <p>
          Tencent trades on about 10x its own non-IFRS earnings of the last four quarters, which leave out share-based
          pay, and owns stakes in other
          companies equal to roughly a third of its market value. That is cheap for the business. The market is worried
          about what the profits are being spent on, and the third quarter shows why.
        </p>
        <Table
          head={["RMB billions", "Q3 2025", "Q3 2026"]}
          rows={[
            ["Revenue", "192.9", "207.3"],
            ["Non-IFRS operating profit", "72.6", "68.1"],
            ["Non-IFRS profit, shareholders", "70.6", "66.5"],
            ["Capital expenditure", "13.0", "81.4"],
            ["Free cash flow", "", "(69.1)"],
            ["Net cash (debt) at period end", "102.4", "(13.7)"],
          ]}
          foot="Tencent's own figures. Capital expenditure is the amount incurred; the amount paid in the quarter was RMB65.1bn. Excluding prepayments for computing capacity, Tencent says free cash flow would have been positive RMB16.9bn."
        />
        <p>
          Capital spending rose sixfold in a year and RMB116bn of net cash has gone. Outside its new AI products,
          operating profit still grew 8%, so the core is intact and the spending is a choice. If it earns a return, 10x
          is a gift. If it is the price of standing still, those earnings are overstated. Because Prosus reports three
          months behind, the 6% fall in Tencent&apos;s third quarter profit is not yet in the numbers above.
        </p>
        <Table
          head={["Tencent share price", "Prosus net asset value EUR", "At 25% discount", "At 40% discount", "At 50% discount"]}
          rows={SCENARIOS}
          foot="Prosus share values in euros. My arithmetic, holding every other asset, the debt, the share count and the exchange rates at today's published values. The current row differs from Prosus's €56.9 by rounding."
        />
        <p>
          The discount is not a floor. Prosus says the combined discount on it and Naspers has narrowed by 14 points since
          the buyback began in June 2022, so it has been wider before. Tencent at HK$300 with the discount unchanged is about €30.
        </p>
      </Section>

      <Section id="questions" title="Five questions worth asking">
        <ol className="ml-5 list-decimal space-y-4">
          {QUESTIONS.map((q) => (
            <li key={q.q}>
              <span className="font-medium text-foreground">{q.q}</span>
              <p className="mt-1">{q.why}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Section id="verdict" title="Where this lands">
        <p>
          Prosus is a cheap way to own Tencent, attached to a group of businesses that have not yet earned their keep. The
          assets are worth more than the price on every version of the sum above, including the one that counts only Tencent. That is a
          genuine margin of safety against bad food delivery, though not against a bad Tencent.
        </p>
        <p>
          I would not underwrite the full 40%. On my marks net asset value is about €50. A company that is controlled by
          someone else, earns nothing outside one stake and keeps buying delivery businesses deserves some discount. At
          25% that is about €38, or 11% above the price. With no tax to blame, management&apos;s deal record is the main reason I do
          not use a smaller discount. The rest of the return has to come from Tencent, from OLX, and
          from about 3% a year of buyback accretion.
        </p>
        <p>
          What would improve the case: earnings outside Tencent turning positive again, iFood&apos;s discounts easing,
          and no more large acquisitions. What would break it: another multi-billion deal while the shares trade at 60
          cents on the dollar, or Tencent&apos;s spending failing to show up in profit. Full-year results in June are the
          test.
        </p>
      </Section>

      <Section id="sources" title="Sources">
        <SourceList sources={SOURCES} />
        <p className="mt-4">
          The trailing twelve month figures, everything described as outside Tencent, free cash flow after interest, the
          haircut table, all multiples and yields, average buyback and sale prices, the scenario table and the 25%
          discount are my arithmetic or judgement. Prices are Yahoo quotes and Prosus&apos;s own table. No
          tax is deducted on the Tencent stake, in line with how Prosus&apos;s accounts have treated its sales so far.
        </p>
        <p className="mt-4 text-xs">Analysis for my own reference, not investment advice.</p>
      </Section>
    </main>
  );
}
