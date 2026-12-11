import { handleSnapshot } from "@/lib/dataApi/handlers";
import { dataApiContext } from "@/lib/dataApi/context";

export const dynamic = "force-dynamic";

/** Data API: a 24-hour link to an exam's newest snapshot file (lib/dataApi/handlers.ts). */
export async function GET(request: Request, { params }: { params: Promise<{ exam: string }> }) {
  const { exam } = await params;
  return handleSnapshot(request, exam, dataApiContext());
}
