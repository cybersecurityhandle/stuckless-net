import { unstable_cache } from "next/cache";

export interface KevEntry {
  cveID: string;
  vendorProject: string;
  product: string;
  vulnerabilityName: string;
  dateAdded: string;
  shortDescription: string;
  dueDate: string;
  knownRansomwareCampaignUse: "Known" | "Unknown";
}

export interface KevCatalog {
  catalogVersion: string;
  dateReleased: string;
  count: number;
  vulnerabilities: KevEntry[];
}

const KEV_URL = "https://www.cisa.gov/sites/default/files/feeds/known_exploited_vulnerabilities.json";
const TTL_SECONDS = 3600;

/**
 * CISA ships twelve fields per entry; we read eight. Dropping requiredAction,
 * forensicTriage, notes and cwes cuts the payload by about 44%.
 *
 * That matters because of a size limit. The raw feed is ~1.95 MiB, but Next's
 * data-cache entry for the HTTP response came to ~2.6 MiB, over the 2 MiB
 * ceiling, so the response could never be cached: every revalidation of /intel
 * re-downloaded the whole catalog. Caching the trimmed value instead of the
 * response body keeps the entry at roughly 0.9 MiB, well inside the limit.
 */
function trim(raw: KevCatalog): KevCatalog {
  return {
    catalogVersion: raw.catalogVersion,
    dateReleased: raw.dateReleased,
    count: raw.count,
    vulnerabilities: raw.vulnerabilities.map((v) => ({
      cveID: v.cveID,
      vendorProject: v.vendorProject,
      product: v.product,
      vulnerabilityName: v.vulnerabilityName,
      dateAdded: v.dateAdded,
      shortDescription: v.shortDescription,
      dueDate: v.dueDate,
      knownRansomwareCampaignUse: v.knownRansomwareCampaignUse,
    })),
  };
}

/**
 * The fetch itself is uncached: letting Next try to cache an oversized body is
 * what produced the build warning. unstable_cache persists the trimmed return
 * value instead, which also keeps /intel statically prerendered, since an
 * uncached fetch discovered during render would force the route dynamic.
 *
 * unstable_cache is superseded by the "use cache" directive in Next 16, but
 * that requires cacheComponents, which changes rendering for the whole app.
 */
const loadKev = unstable_cache(
  async (): Promise<KevCatalog> => {
    const res = await fetch(KEV_URL, { cache: "no-store" });
    if (!res.ok) throw new Error(`CISA KEV error: ${res.status}`);
    return trim((await res.json()) as KevCatalog);
  },
  ["cisa-kev-catalog"],
  { revalidate: TTL_SECONDS, tags: ["cisa-kev"] }
);

// Second layer, so repeat calls within one render pass skip the cache lookup.
let memo: { at: number; data: KevCatalog } | null = null;

export async function fetchKev(): Promise<KevCatalog> {
  if (memo && Date.now() - memo.at < TTL_SECONDS * 1000) return memo.data;
  const data = await loadKev();
  memo = { at: Date.now(), data };
  return data;
}

export function newestKev(catalog: KevCatalog, count: number): KevEntry[] {
  return [...catalog.vulnerabilities]
    .sort((a, b) => b.dateAdded.localeCompare(a.dateAdded) || b.cveID.localeCompare(a.cveID))
    .slice(0, count);
}

export function kevStats(catalog: KevCatalog, days = 30) {
  const cutoff = new Date(Date.now() - days * 86_400_000).toISOString().slice(0, 10);
  const recent = catalog.vulnerabilities.filter((v) => v.dateAdded >= cutoff);
  return {
    total: catalog.count,
    added: recent.length,
    ransomwareAdded: recent.filter((v) => v.knownRansomwareCampaignUse === "Known").length,
    ransomwareTotal: catalog.vulnerabilities.filter((v) => v.knownRansomwareCampaignUse === "Known").length,
  };
}
