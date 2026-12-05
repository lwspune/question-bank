import { teacherHostSitemapXml } from "@/lib/teacher/landing";

// createquestionpaper.pyqvault.com/sitemap.xml (the middleware rewrites it here): the home, and the
// pricing page once live. The builder and private pages stay noindex (lib/teacher/landing).
export const dynamic = "force-static";

export function GET() {
  return new Response(teacherHostSitemapXml(), { headers: { "Content-Type": "application/xml; charset=utf-8" } });
}
