import Link from "next/link";
import { redirect } from "next/navigation";
import { ChevronLeft } from "lucide-react";
import { getSessionSuperadmin } from "@/lib/auth";
import AppHeader from "@/components/AppHeader";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";
import { listOpenReports, listRecentReports } from "@/lib/dataApi/reportsService";
import ReportsQueueClient from "./ReportsQueueClient";

export const dynamic = "force-dynamic";

export default async function DataPartnerReportsPage() {
  // Platform staff only: every partner's reports, read with the service role.
  if (!(await getSessionSuperadmin())) redirect("/browse");
  const admin = createSupabaseAdminClient();
  const [open, recent] = await Promise.all([listOpenReports(admin), listRecentReports(admin)]);

  return (
    <>
      <AppHeader />
      <main className="mx-auto max-w-4xl space-y-6 px-6 py-8">
        <header>
          <Link
            href="/superadmin/data-partners"
            className="inline-flex items-center gap-1 rounded-md text-sm text-muted-foreground hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <ChevronLeft className="h-3.5 w-3.5" aria-hidden />
            Data partners
          </Link>
          <h1 className="mt-2 text-2xl font-semibold tracking-tight">Partner reports</h1>
          <p className="mt-1 max-w-2xl text-sm text-muted-foreground">
            Questions a partner company says are wrong, sent through the data API. Fix the question in its
            editor (the fix reaches every partner through the changes feed), then close the report here.
            Your note is what the partner reads.
          </p>
        </header>
        <ReportsQueueClient open={open} recent={recent} />
      </main>
    </>
  );
}
