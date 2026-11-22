import clsx, { type ClassValue } from "clsx";

export const cn = (...inputs: ClassValue[]) => clsx(inputs);

export function hashString(input: string): number {
  let h = 2166136261;
  for (let i = 0; i < input.length; i++) {
    h ^= input.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

/** Deterministically picks a variant so sibling programmatic pages read differently but stay stable across builds. */
export function pick<T>(seed: string, options: readonly T[]): T {
  return options[hashString(seed) % options.length];
}

export function pickMany<T>(seed: string, options: readonly T[], count: number): T[] {
  const arr = [...options];
  let h = hashString(seed);
  for (let i = arr.length - 1; i > 0; i--) {
    h = Math.imul(h ^ (h >>> 15), 2246822507) >>> 0;
    const j = h % (i + 1);
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr.slice(0, count);
}

export function fill(template: string, vars: Record<string, string>): string {
  return template.replace(/\{(\w+)\}/g, (_, k) => vars[k] ?? `{${k}}`);
}

export const slugify = (s: string) =>
  s
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[^\w\s-]/g, "")
    .trim()
    .replace(/[\s_]+/g, "-")
    .replace(/-+/g, "-");

/** Lowercases a phrase for use mid-sentence while keeping acronyms such as GFC, PRP, FUE and QR678 intact. */
export const lower = (s: string) =>
  s
    .split(" ")
    .map((w) => (/^[A-Z0-9][A-Z0-9-]+$/.test(w) ? w : w.toLowerCase()))
    .join(" ");

/** Search-result limits: titles are cut off past ~60 characters and descriptions past ~160. */
export const TITLE_MAX = 60;
export const DESC_MAX = 160;
export const charLen = (s: string) => [...s].length;

/** The first option that fits within `max` characters, or the shortest option if none do. */
export function fit(max: number, ...options: string[]): string {
  return options.find((o) => charLen(o) <= max) ?? options.reduce((a, b) => (charLen(b) < charLen(a) ? b : a));
}

/** Safety net for titles: drop or shorten the brand suffix before letting a title run past TITLE_MAX. */
export function fitTitle(title: string): string {
  const bare = title.replace(/\s*[|–]\s*Madhaav( Aesthetic)?$/, "");
  return fit(TITLE_MAX, title, title.replace(/Madhaav Aesthetic$/, "Madhaav"), bare);
}

/** Safety net for descriptions: cut back to the last whole sentence or "·" segment that fits, else the last whole word. */
export function fitDescription(d: string): string {
  const s = d.replace(/\.\.+/g, ".").replace(/\s+/g, " ").trim();
  if (charLen(s) <= DESC_MAX) return s;
  const head = [...s].slice(0, DESC_MAX + 1).join("");
  let cut = -1;
  for (const m of head.matchAll(/(?<!\b(?:Dr|Mr|Ms|No|St|Rd))[.!?](?=\s)|\s·(?=\s)/g)) if (m.index! >= 90) cut = m.index! + (m[0].trim() === "·" ? 0 : 1);
  if (cut > 0) return head.slice(0, cut).trim();
  return head.slice(0, head.lastIndexOf(" ")).replace(/[\s,;:–-]+$/, "") + "…";
}
