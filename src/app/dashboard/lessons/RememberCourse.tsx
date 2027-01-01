"use client";

import { useEffect } from "react";

/** Keeps the subject on screen, so the page opens there next time. */
export default function RememberCourse({ cookie, slug }: { cookie: string; slug: string }) {
  useEffect(() => {
    document.cookie = `${cookie}=${slug}; Max-Age=${180 * 86400}; Path=/dashboard/lessons; SameSite=Lax`;
  }, [cookie, slug]);
  return null;
}
