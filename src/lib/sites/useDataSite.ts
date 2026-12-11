"use client";

import { useSyncExternalStore } from "react";
import { usePathname } from "next/navigation";
import { isDataHost, isDataPagePath } from "@/lib/sites/data";

const noSubscribe = () => () => {};

/**
 * Whether this page is the partner portal (data.pyqvault.com). The browser's
 * path there is "/keys", not "/data/keys", so the host decides in the browser
 * (false on the server, where the /data path covers the render). Same job as
 * useTeacherSite.
 */
export function useDataSite(): boolean {
  const pathname = usePathname() ?? "/";
  const onDataHost = useSyncExternalStore(
    noSubscribe,
    () => isDataHost(window.location.host),
    () => false,
  );
  return isDataPagePath(pathname) || onDataHost;
}
