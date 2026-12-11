import Link from "next/link";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";
import { listPortalReports } from "@/lib/dataApi/reportsService";
import { REPORTS_LIST_DAYS, categoryLabel, statusLabel } from "@/lib/dataApi/reports";
import { cn } from "@/lib/utils";
import PortalShell, { NoAccess } from "../_components/PortalShell";
import { requirePortalAccount } from "../_components/session";
import { formatIstDateTime } from "../_components/format";

export const metadata = { title: "Reports" };

const STATUS_STYLE: Record<string, string> = {
  open: "bg-muted text-foreground",
  fixed: "bg-brand/10 text-brand-accent",
  no_change: "bg-muted text-muted-foreground",
  duplicate: "bg-muted text-muted-foreground",
};

export default async function DataReportsPage() {
  const { account, client } = await requirePortalAccount();
  if (account.kind === "no-access") {
    return (
      <PortalShell active={null} signedIn member={false}>
        <NoAccess email={account.email} />
      </PortalShell>
    );
  }
  // Read with the login's own client: RLS keeps a company to its own reports.
  const reports = await listPortalReports(client, account.partner.id, new Date());
  const examIds = [...new Set(reports.map((r) => r.examId))];
  const exams = examIds.length
    ? await createSupabaseAdminClient().from("exams").select("id, name").in("id", examIds).returns<{ id: string; name: string }[]>()
    : { data: [] as { id: string; name: string }[], error: null };
  if (exams.error) throw new Error(`exams: ${exams.error.message}`);
  const examName = new Map((exams.data ?? []).map((e) => [e.id, e.name]));
  const open = reports.filter((r) => r.status === "open").length;

  return (
    <PortalShell active="reports" signedIn member>
      <h1 className="text-2xl font-semibold tracking-tight">Reports</h1>
      <p className="mt-1 max-w-2xl text-sm text-muted-foreground">
        Questions your team told us are wrong in the last {REPORTS_LIST_DAYS} days, newest first, with what we did.
        Send a report with <code>POST /v1/reports</code> (see the{" "}
        <Link href="/docs" className="rounded-md text-brand-accent hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
          docs
        </Link>
        ). When we fix a question, the new version reaches you through the changes feed.
      </p>

      {reports.length === 0 ? (
        <p className="mt-6 text-sm text-muted-foreground">No reports in the last {REPORTS_LIST_DAYS} days.</p>
      ) : (
        <>
          <p className="mt-4 text-sm">
            {open === 0 ? "None waiting for us." : `${open} waiting for us.`}
          </p>
          <div className="mt-3 overflow-x-auto rounded-lg border bg-card">
            <table className="w-full min-w-[48rem] text-sm">
              <thead className="border-b text-left text-xs uppercase tracking-wide text-muted-foreground">
                <tr>
                  <th scope="col" className="px-4 py-3">Sent</th>
                  <th scope="col" className="px-4 py-3">Question</th>
                  <th scope="col" className="px-4 py-3">What is wrong</th>
                  <th scope="col" className="px-4 py-3">Status</th>
                  <th scope="col" className="px-4 py-3">Our note</th>
                </tr>
              </thead>
              <tbody>
                {reports.map((r) => (
                  <tr key={r.id} className="border-b align-top last:border-0">
                    <td className="whitespace-nowrap px-4 py-2.5">
                      {formatIstDateTime(r.createdAt)}
                      {r.reference ? <span className="block text-xs text-muted-foreground">Ref {r.reference}</span> : null}
                    </td>
                    <td className="px-4 py-2.5">
                      <span className="block">{examName.get(r.examId) ?? ""}</span>
                      <code className="text-xs">{r.questionId}</code>
                    </td>
                    <td className="max-w-xs px-4 py-2.5">
                      <span className="block font-medium">{categoryLabel(r.category)}</span>
                      <span className="block whitespace-pre-wrap text-muted-foreground">{r.details}</span>
                    </td>
                    <td className="whitespace-nowrap px-4 py-2.5">
                      <span className={cn("rounded-full px-2 py-0.5 text-xs font-medium", STATUS_STYLE[r.status] ?? STATUS_STYLE.open)}>
                        {statusLabel(r.status)}
                      </span>
                      {r.resolvedAt ? <span className="mt-1 block text-xs text-muted-foreground">{formatIstDateTime(r.resolvedAt)}</span> : null}
                    </td>
                    <td className="max-w-xs whitespace-pre-wrap px-4 py-2.5">{r.note ?? ""}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      )}
    </PortalShell>
  );
}
