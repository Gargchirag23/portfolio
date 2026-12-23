import { skills } from "@/data/site";

/**
 * The four accent colours (defined in globals.css).
 * Skill groups take them in order; a technology tag uses the colour of the
 * skill group it appears in, so "Python" looks the same everywhere.
 */
export const PALETTE = ["var(--accent)", "var(--accent-2)", "var(--accent-3)", "var(--accent-4)"];

export const groupColor = (index: number) => PALETTE[index % PALETTE.length];

const byTech = new Map<string, string>();
skills.forEach((group, i) =>
  group.items.forEach((item) => {
    const key = item.toLowerCase();
    if (!byTech.has(key)) byTech.set(key, groupColor(i));
  }),
);

export function techColor(tech: string) {
  const key = tech.toLowerCase();
  const known = byTech.get(key);
  if (known) return known;
  let hash = 0;
  for (const ch of key) hash = (hash * 31 + ch.charCodeAt(0)) >>> 0;
  return PALETTE[hash % PALETTE.length];
}
