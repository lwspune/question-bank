"use client";

import { useViewerSession } from "./useViewerSession";

/** Whether V is V+ for this student (0406). False until the header's answer arrives, and for everyone signed out. */
export function useVPlus(): boolean {
  return useViewerSession().session?.plus === true;
}
