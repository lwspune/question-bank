import { handleExams } from "@/lib/dataApi/handlers";
import { dataApiContext } from "@/lib/dataApi/context";

export const dynamic = "force-dynamic";

/** Data API: the partner's licensed exams (lib/dataApi/handlers.ts). */
export function GET(request: Request) {
  return handleExams(request, dataApiContext());
}
