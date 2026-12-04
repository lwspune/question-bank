"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { arrivalFromLocation, sendSiteEvent } from "@/lib/analytics/siteBeacon";
import { PAGE_VIEW } from "@/lib/analytics/siteEvents";

/**
 * Counts one page view per page, including moves inside the app (migration
 * 0318, which replaced Vercel Web Analytics when the site left Vercel).
 *
 * A CLIENT ISLAND that reads nothing on the server: no cookies, no headers and
 * no useSearchParams(), any of which would make every page dynamic and cost the
 * site its cached HTML. The address bar is read in the effect, after hydration.
 *
 * Where the visitor came from is sent with the FIRST page view of a page load
 * only: later moves inside the app keep the same document.referrer, so sending
 * it again would count one arrival many times.
 */
export default function SiteCounter() {
  const pathname = usePathname();
  const first = useRef(true);

  useEffect(() => {
    const arrival = first.current ? arrivalFromLocation() : null;
    first.current = false;
    sendSiteEvent(PAGE_VIEW, null, arrival);
  }, [pathname]);

  return null;
}
