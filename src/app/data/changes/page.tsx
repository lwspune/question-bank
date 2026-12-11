import Link from "next/link";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";
import { loadRecentChanges } from "@/lib/dataApi/portalService";
import { CHANGE_REASONS, CHANGES_DAYS, parseChangesQuery, reasonLabel, type ChangeReason } from "@/lib/dataApi/portal";
import { cn } from "@/lib/utils";
import PortalShell, { NoAccess } from "../_components/PortalShell";
import { requirePortalAccount } from "../_components/session";
import { formatIstDateTime } from "../_components/format";

export const metadata = { title: "Changes" };

function href(reason: ChangeReason | null, page: number): string {
  const q = new URLSearchParams();
  if (reason) q.set("reason", reason);
  if (page > 1) q.set("page", String(page));
  const s = q.toString();
  return s ? `/changes?${s}` : "/changes";
}

const LINK = "rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";

export default async function DataChangesPage({
  searchParams,
}: {
  searchParams: Promise<{ reason?: string | string[]; page?: string | string[] }>;
}) {
  const { account, client } = await requirePortalAccount();
  if (account.kind === "no-access") {
    return (
      <PortalShell active={null} signedIn member={false}>
        <NoAccess email={account.email} />
      </PortalShell>
    );
  }
  const { reason, page } = parseChangesQuery(await searchParams);
  const { data: grants, error } = await client
    .from("data_partner_grants")
    .select("exam_id")
    .eq("partner_id", account.partner.id)
    .returns<{ exam_id: string }[]>();
  if (error) throw new Error(`grants: ${error.message}`);
  const examIds = (grants ?? []).map((g) => g.exam_id);
  const admin = createSupabaseAdminClient();
  const [changes, exams] = await Promise.all([
    loadRecentChanges(admin, { examIds, reason, page, now: new Date() }),
    examIds.length
      ? admin.from("exams").select("id, name").in("id", examIds).returns<{ id: string; name: string }[]>()
      : Promise.resolve({ data: [] as { id: string; name: string }[], error: null }),
  ]);
  if (exams.error) throw new Error(`exams: ${exams.error.message}`);
  const examName = new Map((exams.data ?? []).map((e) => [e.id, e.name]));

  return (
    <PortalShell active="changes" signedIn member>
      <h1 className="text-2xl font-semibold tracking-tight">Changes</h1>
      <p className="mt-1 max-w-2xl text-sm text-muted-foreground">
        Every change to your licensed exams in the last {CHANGES_DAYS} days, newest first: what your nightly job
        receives from <code>/v1/changes</code>. Use it to check a sync or answer an editor&apos;s question.
      </p>

      {/* prefetch off: each filter is a full server render of this page. */}
      <nav aria-label="Filter by reason" className="mt-6 flex flex-wrap gap-2 text-sm">
        {[null, ...(Object.keys(CHANGE_REASONS) as ChangeReason[])].map((r) => (
          <Link
            key={r ?? "all"}
            href={href(r, 1)}
            prefetch={false}
            aria-current={reason === r ? "page" : undefined}
            className={cn(
              LINK,
              "border px-2.5 py-1",
              reason === r ? "border-brand bg-brand/10 font-medium text-brand-accent" : "bg-card text-muted-foreground hover:text-foreground"
            )}
          >
            {r ? reasonLabel(r) : "All"}
          </Link>
        ))}
      </nav>

      {changes.rows.length === 0 ? (
        <p className="mt-6 text-sm text-muted-foreground">
          {page > 1 ? "No more changes." : "No changes in the last 14 days."}
        </p>
      ) : (
        <div className="mt-4 overflow-x-auto rounded-lg border bg-card">
          <table className="w-full min-w-[44rem] text-sm">
            <thead className="border-b text-left text-xs uppercase tracking-wide text-muted-foreground">
              <tr>
                <th scope="col" className="px-4 py-3">When</th>
                <th scope="col" className="px-4 py-3">Exam</th>
                <th scope="col" className="px-4 py-3">Question id</th>
                <th scope="col" className="px-4 py-3">Action</th>
                <th scope="col" className="px-4 py-3">Why</th>
              </tr>
            </thead>
            <tbody>
              {changes.rows.map((c) => (
                <tr key={c.id} className="border-b last:border-0 align-top">
                  <td className="whitespace-nowrap px-4 py-2.5">{formatIstDateTime(c.changedAt)}</td>
                  <td className="px-4 py-2.5">{examName.get(c.examId) ?? ""}</td>
                  <td className="px-4 py-2.5"><code className="text-xs">{c.questionId}</code></td>
                  <td className="px-4 py-2.5"><code>{c.action}</code></td>
                  <td className="px-4 py-2.5">{c.reasons.map(reasonLabel).join(", ")}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <nav aria-label="Pages" className="mt-4 flex items-center gap-4 text-sm">
        {page > 1 ? (
          <Link href={href(reason, page - 1)} prefetch={false} className={cn(LINK, "text-brand-accent hover:underline")}>
            Newer
          </Link>
        ) : null}
        <span className="text-muted-foreground">Page {page}</span>
        {changes.hasMore ? (
          <Link href={href(reason, page + 1)} prefetch={false} className={cn(LINK, "text-brand-accent hover:underline")}>
            Older
          </Link>
        ) : null}
      </nav>
    </PortalShell>
  );
}
