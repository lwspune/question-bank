import { handleQuestion } from "@/lib/dataApi/handlers";
import { dataApiContext } from "@/lib/dataApi/context";

export const dynamic = "force-dynamic";

/** Data API: one question, latest version (lib/dataApi/handlers.ts). */
export async function GET(request: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return handleQuestion(request, id, dataApiContext());
}
