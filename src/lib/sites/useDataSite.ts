"use client";

import { useSyncExternalStore } from "react";
import { usePathname, useSelectedLayoutSegments } from "next/navigation";
import { isDataHost, isDataPagePath, isDataRoute } from "@/lib/sites/data";

const noSubscribe = () => () => {};

/**
 * Whether this page is the partner portal (data.pyqvault.com). The browser's
 * path there is "/keys", not "/data/keys", and usePathname gives that browser
 * path on the server too. So the route Next rendered decides first (the
 * "data" segment, the same on the server and in the browser, so V never
 * reaches the portal's first HTML); the path and then the host cover the rest.
 * Same job as useTeacherSite.
 */
export function useDataSite(): boolean {
  const segments = useSelectedLayoutSegments();
  const pathname = usePathname() ?? "/";
  const onDataHost = useSyncExternalStore(
    noSubscribe,
    () => isDataHost(window.location.host),
    () => false,
  );
  return isDataRoute(segments) || isDataPagePath(pathname) || onDataHost;
}
