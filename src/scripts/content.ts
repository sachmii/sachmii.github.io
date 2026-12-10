// Small helpers shared by pages: date formatting and "what is visible".
import { getCollection } from 'astro:content';

const isProd = import.meta.env.PROD;

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

/** "Mar 2027" (written out by hand so every browser/Node version prints the same). */
export const fmtMonth = (d: Date) => `${MONTHS[d.getUTCMonth()]} ${d.getUTCFullYear()}`;

/** Projects in display order; drafts only appear locally. */
export async function getProjects() {
  const all = await getCollection('projects', (p) => !(isProd && p.data.draft));
  return all.sort((a, b) => a.data.order - b.data.order);
}

/** News, newest first. Drafts and entries dated in the future stay hidden on the live site. */
export async function getNews() {
  const today = new Date();
  const all = await getCollection('news', (n) => !(isProd && (n.data.draft || n.data.date > today)));
  return all.sort((a, b) => b.data.date.getTime() - a.data.date.getTime());
}

export async function getPublications() {
  const all = await getCollection('publications', (p) => !p.data.draft);
  return all.sort((a, b) => b.data.year - a.data.year);
}

export async function getTimeline() {
  const all = await getCollection('timeline', (t) => !(isProd && t.data.draft));
  return all.sort((a, b) => b.data.start.getTime() - a.data.start.getTime());
}

/** "Mar 2027 – Sep 2027 · upcoming", "Apr 2026 – present", "Apr 2026 – Sep 2028 (expected)" */
export function period(start: Date, end?: Date, expected = false) {
  const now = new Date();
  const from = fmtMonth(start);
  if (start > now) return { text: `${from} – ${end ? fmtMonth(end) : ''}`, upcoming: true };
  if (!end) return { text: `${from} – present`, upcoming: false };
  if (expected && end > now) return { text: `${from} – ${fmtMonth(end)} (expected)`, upcoming: false };
  return { text: `${from} – ${fmtMonth(end)}`, upcoming: false };
}
