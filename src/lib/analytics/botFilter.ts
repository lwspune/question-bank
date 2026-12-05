/**
 * Is this browser a bot? Used only to keep bots out of the visitor counter
 * (site_events, migration 0318; before 2026-12-04, Vercel Web Analytics, where
 * bots inflated visitors 1.7-2x against Clarity). Checked in the browser before
 * sending and again on the server. It never refuses a page: AI search bots
 * must keep reaching every page.
 *
 * Two signals:
 * - `navigator.webdriver`: true in automated browsers (headless Chrome,
 *   Puppeteer, Playwright, Selenium), whatever user agent they send.
 * - A crawler name in the user agent. Matched as `<name>bot/` (Googlebot/2.1,
 *   OAI-SearchBot/1.0) rather than a bare "bot", which would catch real phones
 *   such as the Cubot.
 *
 * A bot that runs a normal browser and hides both signals is still counted;
 * nothing client-side can tell it apart.
 */
const CRAWLER_UA =
  /bot\/|crawler|spider|headless|lightpanda|chatgpt-user|externalhit|externalagent|lighthouse|inspectiontool|slurp|python-requests|curl\/|wget\//i;

export function isLikelyBot(userAgent: string | null | undefined, webdriver: boolean | undefined): boolean {
  if (webdriver === true) return true;
  return CRAWLER_UA.test(userAgent ?? "");
}
