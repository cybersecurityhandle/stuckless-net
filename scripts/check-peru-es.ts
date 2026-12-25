/**
 * Keeps /peru's two languages in step.
 *
 * The Spanish in lib/peru-es.ts is keyed by the English it replaces, which
 * makes the components readable but means a key and its call site can drift
 * apart silently: change a word in the JSX and the page quietly serves English
 * to a Spanish reader, with no error anywhere. This fails instead.
 *
 * It checks three things:
 *
 *   1. Every `t("…")` literal in the Peru components has a Spanish entry.
 *   2. Every string that reaches `t()` through a variable has one too. Those
 *      live in the constant tables (column labels and hints, liquidity bands,
 *      the basis and range switches), in TEMPLATE_NAMES and in the ScreenBlock
 *      union, so they are collected from the source rather than hardcoded.
 *   3. No entry in the dictionary is dead: its English has to appear in the
 *      page's source somewhere.
 *
 *   npm run check-peru-es
 */

import { readFileSync, readdirSync } from "fs";
import { join } from "path";
import { TEMPLATE_NAMES } from "../lib/peru";

const ROOT = process.cwd();
const read = (p: string) => readFileSync(join(ROOT, p), "utf8");

const COMPONENTS = readdirSync(join(ROOT, "components"))
  .filter((f) => f.startsWith("peru-") && f.endsWith(".tsx"))
  .map((f) => `components/${f}`);

/** The dictionary's keys, quoted or bare, as the object literal spells them. */
function dictionaryKeys() {
  const src = read("lib/peru-es.ts");
  const start = src.indexOf("const ES:");
  const body = src.slice(start, src.indexOf("\n};", start));
  const keys = new Set<string>();
  for (const m of body.matchAll(/^ {2}(?:"((?:[^"\\]|\\.)*)"|([A-Za-z_$][\w$]*)):/gm)) {
    keys.add(m[1] === undefined ? m[2]! : unescapeJs(m[1]));
  }
  return keys;
}

/** What a JS string literal's body means once the parser has had it. */
function unescapeJs(body: string) {
  return body.replace(/\\(.)/g, (_, c: string) => (c === "n" ? "\n" : c === "t" ? "\t" : c));
}

/** Every string handed straight to t(), in either quote style. */
function literalCalls() {
  const out = new Map<string, string>();
  for (const file of COMPONENTS) {
    const src = read(file);
    for (const m of src.matchAll(/\bt\(\s*\n?\s*"((?:[^"\\]|\\.)*)"/g)) out.set(unescapeJs(m[1]), file);
    for (const m of src.matchAll(/\bt\(\s*\n?\s*'((?:[^'\\]|\\.)*)'/g)) out.set(unescapeJs(m[1]), file);
  }
  return out;
}

/** Strings that reach t() through a variable, collected from where they live. */
function indirectStrings() {
  const between = (src: string, from: string, to: string) =>
    src.slice(src.indexOf(from), src.indexOf(to));
  const field = (src: string, name: string) =>
    [...src.matchAll(new RegExp(`${name}: "([^"]+)"`, "g"))].map((m) => m[1]);

  const board = read("components/peru-board.tsx");
  const screen = read("components/peru-screen.tsx");
  const company = read("components/peru-company.tsx");
  const peru = read("lib/peru.ts");

  const boardColumns = between(board, "const COLUMNS", "/* ── Component");
  const bands = between(screen, "const BANDS", "type BandId");
  const screenColumns = between(screen, "const COLUMNS", "function Num");
  const ranges = between(company, "const RANGES", "type RangeId");
  const bases = between(company, "const BASES", "function Stat");
  const blocks = between(peru, "export type ScreenBlock", "export interface ScreenRow");

  return [
    ...field(boardColumns, "label"),
    ...field(bands, "label"),
    ...field(screenColumns, "label"),
    ...field(screenColumns, "hint"),
    ...field(ranges, "label"),
    ...field(bases, "label"),
    ...field(bases, "hint"),
    ...Object.values(TEMPLATE_NAMES),
    ...[...blocks.matchAll(/\| "([^"]+)"/g)].map((m) => m[1]),
    // Ternaries and lookups the regexes above cannot see
    "Filer",
    "Common",
    "Investment",
    "votes",
    "no vote",
    "not listed",
    "group",
    "parent",
    "parent company",
    "dollars",
    "soles",
    "US dollars",
    "Company value",
    "Market cap",
    "Net interest income",
    "Revenue",
    "Main (RV1)",
    "Thin (RV2)",
    // Everything shareCount() stamps on a count, and the page's own preference
    "bulletin",
    "capital",
    "capital, par assumed",
    "capital accounts",
  ];
}

function main() {
  const keys = dictionaryKeys();
  const literals = literalCalls();
  const indirect = [...new Set(indirectStrings())];
  const problems: string[] = [];

  for (const [text, file] of literals) {
    if (!keys.has(text)) problems.push(`no Spanish for ${file}: ${JSON.stringify(text)}`);
  }
  for (const text of indirect) {
    if (!keys.has(text)) problems.push(`no Spanish for ${JSON.stringify(text)}`);
  }

  // A key whose English appears nowhere is a rename nobody finished
  const haystack = [...COMPONENTS, "lib/peru.ts"].map(read).join("\n");
  for (const key of keys) {
    const inSource = haystack.includes(key) || haystack.includes(key.replace(/'/g, "\\'"));
    if (!inSource) problems.push(`dead entry, English not in the page: ${JSON.stringify(key)}`);
  }

  console.log(
    `${keys.size} Spanish entries · ${literals.size} literal calls · ${indirect.length} reached through a variable`,
  );
  if (!problems.length) {
    console.log("English and Spanish are in step");
    return;
  }
  for (const p of problems) console.error(`  ${p}`);
  console.error(`\n${problems.length} problem${problems.length === 1 ? "" : "s"}. Edit lib/peru-es.ts.`);
  process.exitCode = 1;
}

main();
