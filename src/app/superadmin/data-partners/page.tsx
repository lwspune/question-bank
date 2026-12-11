import Link from "next/link";
import { redirect } from "next/navigation";
import { ChevronLeft, ChevronRight, MessageSquareWarning } from "lucide-react";
import { getSessionSuperadmin } from "@/lib/auth";
import AppHeader from "@/components/AppHeader";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";
import { listPartners } from "@/lib/dataApi/partnerAdmin";
import { countOpenReports } from "@/lib/dataApi/reportsService";
import PartnersListClient from "./PartnersListClient";

export const dynamic = "force-dynamic";

export default async function DataPartnersPage() {
  // Platform staff only: this lists every partner and hands out their logins.
  if (!(await getSessionSuperadmin())) redirect("/browse");
  const admin = createSupabaseAdminClient();
  const [partners, openReports] = await Promise.all([listPartners(admin), countOpenReports(admin)]);

  return (
    <>
      <AppHeader />
      <main className="mx-auto max-w-4xl space-y-6 px-6 py-8">
        <header>
          <Link
            href="/superadmin"
            className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground"
          >
            <ChevronLeft className="h-3.5 w-3.5" aria-hidden />
            Superadmin
          </Link>
          <h1 className="mt-2 text-2xl font-semibold tracking-tight">Data partners</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Companies that take the question bank through the data API at data.pyqvault.com. Open one to
            hand out its logins, switch its exams on and manage its keys.
          </p>
        </header>
        <Link
          href="/superadmin/data-partners/reports"
          className="flex items-center gap-3 rounded-lg border bg-card p-4 transition-colors hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          <MessageSquareWarning className="h-5 w-5 text-brand-accent" aria-hidden />
          <span className="min-w-0 flex-1">
            <span className="block font-medium">Reports</span>
            <span className="block text-sm text-muted-foreground">
              {openReports === 0
                ? "No report from a partner is waiting."
                : `${openReports} ${openReports === 1 ? "report waits" : "reports wait"} for an answer.`}
            </span>
          </span>
          <ChevronRight className="h-4 w-4 text-muted-foreground" aria-hidden />
        </Link>
        <PartnersListClient partners={partners} />
      </main>
    </>
  );
}
