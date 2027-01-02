"use client";

import { Button } from "@/components/ui/button";
import { APP_HOME, APP_JOIN_SKIP_COOKIE } from "@/lib/institute/appStart";

/** Skip joining and go Home; the app does not ask again on this phone. */
export default function NotNow() {
  function skip() {
    document.cookie = `${APP_JOIN_SKIP_COOKIE}=1; path=/app/open; max-age=31536000; samesite=lax; secure`;
    window.location.assign(APP_HOME);
  }
  return (
    <Button variant="outline" className="h-11 w-full sm:w-auto" onClick={skip}>
      Not now
    </Button>
  );
}
