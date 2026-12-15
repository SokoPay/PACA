/**
 * Training partners that are temporarily hidden from the whole site: logos,
 * footer, home page, courses, partner pages, navigation and the sitemap.
 *
 * Their data (logos, descriptions, course lists) stays in lib/brand.ts and
 * lib/catalog.ts. To show a partner again, remove its slug from this set.
 *
 * - "scrum-alliance": hidden until the partnership agreement is completed (Dec 2026).
 */
export const HIDDEN_PARTNERS: ReadonlySet<string> = new Set(["scrum-alliance"]);

export const isPartnerVisible = (slug: string): boolean => !HIDDEN_PARTNERS.has(slug);

/** "Scrum.org", "Scrum.org and ProKanban.org", "Scrum.org, ProKanban.org and Scrum Alliance". */
export function joinNames(names: string[]): string {
  if (names.length <= 1) return names.join("");
  return `${names.slice(0, -1).join(", ")} and ${names.at(-1)}`;
}
