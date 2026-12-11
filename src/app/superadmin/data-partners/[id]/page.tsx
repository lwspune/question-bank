import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { ChevronLeft } from "lucide-react";
import { getSessionSuperadmin } from "@/lib/auth";
import AppHeader from "@/components/AppHeader";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";
import { listExamOptions, loadPartnerDetail } from "@/lib/dataApi/partnerAdmin";
import { partnerStatusLabel } from "@/lib/dataApi/partnerAdminRules";
import { PORTAL_MAX_ACTIVE_KEYS, istToday } from "@/lib/dataApi/portal";
import { formatIstDateTime } from "@/app/data/_components/format";
import { DetailsSection, ExamsSection, KeysSection, LanguagesSection, LoginsSection } from "./PartnerDetailClient";

export const dynamic = "force-dynamic";

const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

export default async function DataPartnerPage({ params }: { params: Promise<{ id: string }> }) {
  if (!(await getSessionSuperadmin())) redirect("/browse");
  const { id } = await params;
  if (!UUID_RE.test(id)) notFound();

  const admin = createSupabaseAdminClient();
  const now = new Date();
  const [detail, examOptions] = await Promise.all([loadPartnerDetail(admin, id, now), listExamOptions(admin)]);
  if (!detail) notFound();
  const { partner } = detail;

  return (
    <>
      <AppHeader />
      <main className="mx-auto max-w-4xl space-y-8 px-6 py-8">
        <header>
          <Link
            href="/superadmin/data-partners"
            className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground"
          >
            <ChevronLeft className="h-3.5 w-3.5" aria-hidden />
            Data partners
          </Link>
          <h1 className="mt-2 text-2xl font-semibold tracking-tight">{partner.name}</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            {partnerStatusLabel(partner.status)} ·{" "}
            {detail.lastCallAt ? `last API call ${formatIstDateTime(detail.lastCallAt)}` : "no API calls yet"}
          </p>
          <p className="mt-1 text-sm text-muted-foreground">
            Today: {detail.usage.map((u) => `${u.used} of ${u.cap} ${u.label.toLowerCase()}`).join(" · ")}
          </p>
        </header>

        <DetailsSection partner={partner} />
        <LoginsSection partnerId={partner.id} logins={detail.logins} />
        <ExamsSection partnerId={partner.id} grants={detail.grants} examOptions={examOptions} today={istToday(now)} />
        <LanguagesSection partnerId={partner.id} languages={partner.languages} />
        <KeysSection partnerId={partner.id} keys={detail.keys} max={PORTAL_MAX_ACTIVE_KEYS} />
      </main>
    </>
  );
}
