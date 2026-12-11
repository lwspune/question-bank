"use client";

/**
 * Every data partner, each row opening its own page, plus the New partner
 * form. Logins, exams and keys live on the partner's page.
 */
import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ChevronRight, Database, Plus } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { formatIstDateTime } from "@/app/data/_components/format";
import { partnerStatusLabel } from "@/lib/dataApi/partnerAdminRules";
import type { PartnerListRow } from "@/lib/dataApi/partnerAdmin";
import { createPartnerAction } from "./actions";
import PartnerFields, { EMPTY_PARTNER_FORM, type PartnerFormState } from "./PartnerFields";

function plural(n: number, word: string) {
  return `${n.toLocaleString()} ${word}${n === 1 ? "" : "s"}`;
}

export default function PartnersListClient({ partners }: { partners: PartnerListRow[] }) {
  const router = useRouter();
  const [open, setOpen] = useState(partners.length === 0);
  const [form, setForm] = useState<PartnerFormState>(EMPTY_PARTNER_FORM);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function onCreate(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setError(null);
    const r = await createPartnerAction(form);
    setBusy(false);
    if (!r.ok) {
      setError(r.error);
      toast.error(r.error);
      return;
    }
    toast.success("Partner created. Add its login and exams next.");
    router.push(`/superadmin/data-partners/${r.id}`);
  }

  return (
    <div className="space-y-4">
      {open ? (
        <form onSubmit={onCreate} className="space-y-4 rounded-lg border bg-card p-6" aria-labelledby="new-partner-title">
          <h2 id="new-partner-title" className="text-lg font-semibold">New partner</h2>
          <PartnerFields idPrefix="new" value={form} onChange={setForm} />
          {error ? <p role="alert" className="text-sm text-destructive">{error}</p> : null}
          <div className="flex gap-2">
            <Button type="submit" variant="brand" disabled={busy}>
              {busy ? "Creating..." : "Create partner"}
            </Button>
            {partners.length > 0 ? (
              <Button type="button" variant="ghost" onClick={() => setOpen(false)} disabled={busy}>
                Close
              </Button>
            ) : null}
          </div>
        </form>
      ) : (
        <div className="flex justify-end">
          <Button variant="brand" onClick={() => setOpen(true)}>
            <Plus className="h-4 w-4" aria-hidden />
            New partner
          </Button>
        </div>
      )}

      {partners.length === 0 ? (
        <p className="text-sm text-muted-foreground">No partners yet.</p>
      ) : (
        <ul className="divide-y rounded-lg border bg-card">
          {partners.map((p) => (
            <li key={p.id}>
              <Link
                href={`/superadmin/data-partners/${p.id}`}
                prefetch={false}
                className="flex items-center gap-3 p-4 transition-colors hover:bg-accent focus-visible:bg-accent focus-visible:outline-none"
              >
                <Database className="h-5 w-5 shrink-0 text-muted-foreground" aria-hidden />
                <span className="min-w-0 flex-1">
                  <span className="flex flex-wrap items-center gap-2">
                    <span className="truncate font-medium">{p.name}</span>
                    {p.status !== "active" ? (
                      <Badge variant="outline" className="text-[10px] text-amber-700 dark:text-amber-400">
                        {partnerStatusLabel(p.status)}
                      </Badge>
                    ) : null}
                    {p.loginCount === 0 ? (
                      <Badge variant="outline" className="text-[10px] text-amber-700 dark:text-amber-400">
                        No login
                      </Badge>
                    ) : null}
                  </span>
                  <span className="mt-0.5 block text-sm text-muted-foreground">
                    {plural(p.examCount, "exam")} · {plural(p.workingKeys, "working key")} · {plural(p.loginCount, "login")} ·{" "}
                    {p.lastCallAt ? `last call ${formatIstDateTime(p.lastCallAt)}` : "no calls yet"}
                  </span>
                </span>
                <ChevronRight className="h-4 w-4 text-muted-foreground" aria-hidden />
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
