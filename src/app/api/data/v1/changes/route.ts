import { handleChanges } from "@/lib/dataApi/handlers";
import { dataApiContext } from "@/lib/dataApi/context";

export const dynamic = "force-dynamic";

/** Data API: an exam's changes since a cursor (lib/dataApi/handlers.ts). */
export function GET(request: Request) {
  return handleChanges(request, dataApiContext());
}
