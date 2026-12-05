// createquestionpaper.pyqvault.com/robots.txt (the middleware rewrites it here).
// Closed to crawlers until the paper builder ships (TEACHER_SITE_SPEC.md Phase 2):
// a search visitor should land on a site that does what it says.
export const dynamic = "force-static";

export function GET() {
  return new Response("User-agent: *\nDisallow: /\n", { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
