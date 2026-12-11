import Link from "next/link";
import { redirect } from "next/navigation";
import { ChevronLeft } from "lucide-react";
import { getSessionSuperadmin } from "@/lib/auth";
import AppHeader from "@/components/AppHeader";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";
import { listPartners } from "@/lib/dataApi/partnerAdmin";
import PartnersListClient from "./PartnersListClient";

export const dynamic = "force-dynamic";

export default async function DataPartnersPage() {
  // Platform staff only: this lists every partner and hands out their logins.
  if (!(await getSessionSuperadmin())) redirect("/browse");
  const partners = await listPartners(createSupabaseAdminClient());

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
        <PartnersListClient partners={partners} />
      </main>
    </>
  );
}
