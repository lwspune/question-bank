import { teacherHostRobots } from "@/lib/teacher/landing";

// createquestionpaper.pyqvault.com/robots.txt (the middleware rewrites it here). Closed until the
// site is live (TEACHER_SITE_LIVE), then open except the private pages (lib/teacher/landing).
export const dynamic = "force-static";

export function GET() {
  return new Response(teacherHostRobots(), { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
