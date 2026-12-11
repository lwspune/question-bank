import { handleNotFound } from "@/lib/dataApi/handlers";

export const dynamic = "force-dynamic";

/** Every path on data.pyqvault.com that is not a /v1 call (lib/sites/data.ts). */
export function GET() {
  return handleNotFound();
}
