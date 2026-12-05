import { TEACHER_ORIGIN } from "@/lib/sites/teacher";

// createquestionpaper.pyqvault.com/sitemap.xml (the middleware rewrites it here).
// The home alone for now; the builder's pages join in Phase 4 (TEACHER_SITE_SPEC.md).
export const dynamic = "force-static";

export function GET() {
  const xml =
    '<?xml version="1.0" encoding="UTF-8"?>\n' +
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
    `  <url><loc>${TEACHER_ORIGIN}/</loc></url>\n` +
    "</urlset>\n";
  return new Response(xml, { headers: { "Content-Type": "application/xml; charset=utf-8" } });
}
