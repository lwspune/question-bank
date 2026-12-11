import { handleFileReport, handleReports } from "@/lib/dataApi/handlers";
import { dataApiContext } from "@/lib/dataApi/context";

export const dynamic = "force-dynamic";

/** Data API: the company's reports (lib/dataApi/handlers.ts). */
export async function GET(request: Request) {
  return handleReports(request, dataApiContext());
}

/** Data API: report a wrong question (lib/dataApi/handlers.ts). */
export async function POST(request: Request) {
  return handleFileReport(request, dataApiContext());
}
