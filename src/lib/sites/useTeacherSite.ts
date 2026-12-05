"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { isTeacherHost, isTeacherPagePath } from "@/lib/sites/teacher";

/**
 * Whether this page is shown as the teacher site (createquestionpaper.pyqvault.com).
 * Its own pages (/teacher) know it from the path, so they render the teacher
 * look on the server too. A page every host shares (/login, /signup, /account)
 * only learns it from the browser's host after mount: reading the host on the
 * server would make every page dynamic (see useIntlSite).
 */
export function useTeacherSite(): boolean {
  const pathname = usePathname() ?? "/";
  const [onTeacherHost, setOnTeacherHost] = useState(false);
  useEffect(() => {
    setOnTeacherHost(isTeacherHost(window.location.host));
  }, []);
  return isTeacherPagePath(pathname) || onTeacherHost;
}
