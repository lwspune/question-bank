import { handleSnapshotCron } from "@/lib/dataApi/handlers";
import { dataApiContext } from "@/lib/dataApi/context";

export const dynamic = "force-dynamic";
export const maxDuration = 60;

/**
 * The nightly data API snapshot build: one exam per call (lib/dataApi/handlers.ts
 * handleSnapshotCron). The AWS stack calls it at 00:30 IST until none remain
 * (scripts/aws/prod-template.mjs, DataSnapshotRule). Bearer CRON_SECRET.
 */
export async function GET(request: Request) {
  return handleSnapshotCron(request, { ...dataApiContext(), secret: process.env.CRON_SECRET });
}
