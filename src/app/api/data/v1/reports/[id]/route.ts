import { handleReport } from "@/lib/dataApi/handlers";
import { dataApiContext } from "@/lib/dataApi/context";

export const dynamic = "force-dynamic";

/** Data API: one of the company's reports (lib/dataApi/handlers.ts). */
export async function GET(request: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return handleReport(request, id, dataApiContext());
}
