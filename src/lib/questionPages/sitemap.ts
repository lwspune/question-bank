/**
 * The question pages' sitemap files (QUESTION_PAGES_SPEC.md section 9). Pure.
 * Spec: tests/question-pages.test.ts.
 *
 * /questions-sitemap.xml is an index of one file per live exam,
 * /questions-sitemap/<exam>.xml. One file can hold 50,000 URLs and the full
 * rollout is ~110,000; one per exam also keeps each cached list small. The
 * index keeps the address Bing already has, so nothing needs re-submitting.
 */

const DIR = "/questions-sitemap";

export function questionSitemapPath(examSlug: string): string {
  return `${DIR}/${examSlug}.xml`;
}

/** "cbse-12.xml" -> "cbse-12"; anything that is not a plain exam slug -> null. */
export function parseQuestionSitemapFile(file: string): string | null {
  const m = /^([a-z0-9]+(?:-[a-z0-9]+)*)\.xml$/.exec(file);
  return m ? m[1] : null;
}

function escapeXml(s: string): string {
  return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&apos;");
}

export function sitemapIndexXml(urls: readonly string[]): string {
  const items = urls.map((u) => `<sitemap>\n<loc>${escapeXml(u)}</loc>\n</sitemap>`);
  return `<?xml version="1.0" encoding="UTF-8"?>\n<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${items.join("\n")}\n</sitemapindex>\n`;
}
