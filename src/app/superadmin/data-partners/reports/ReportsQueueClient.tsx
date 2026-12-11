"use client";

/**
 * The partner-report queue: open reports oldest first, each with a form to
 * close it with a status and a note the partner reads, then the most
 * recently closed ones (which can be closed again to change the answer).
 */
import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ExternalLink } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { formatIstDateTime } from "@/app/data/_components/format";
import { REPORT_NOTE_MAX, REPORT_STATUSES, categoryLabel, statusLabel, type ClosingStatus } from "@/lib/dataApi/reports";
import type { AdminReport } from "@/lib/dataApi/reportsService";
import { resolveReportAction } from "../actions";

const CLOSING = (Object.keys(REPORT_STATUSES) as (keyof typeof REPORT_STATUSES)[]).filter(
  (s): s is ClosingStatus => s !== "open",
);

const FIELD =
  "w-full rounded-md border bg-background px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";

function ReportCard({ report }: { report: AdminReport }) {
  const router = useRouter();
  const [status, setStatus] = useState<ClosingStatus>(report.status === "open" ? "fixed" : (report.status as ClosingStatus));
  const [note, setNote] = useState(report.note ?? "");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const id = report.id.slice(0, 8);

  async function onSave(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setError(null);
    const r = await resolveReportAction(report.id, status, note);
    setBusy(false);
    if (!r.ok) {
      setError(r.error);
      toast.error(r.error);
      return;
    }
    toast.success(`Report closed as ${statusLabel(status)}.`);
    router.refresh();
  }

  return (
    <li className="rounded-lg border bg-card p-4">
      <div className="flex flex-wrap items-center gap-2 text-sm">
        <span className="font-medium">{report.partnerName}</span>
        <Badge variant="secondary">{categoryLabel(report.category)}</Badge>
        {report.status !== "open" ? <Badge variant="outline">{statusLabel(report.status)}</Badge> : null}
        <span className="text-muted-foreground">{report.examName}</span>
        <span className="ml-auto text-xs text-muted-foreground">{formatIstDateTime(report.createdAt)}</span>
      </div>
      <p className="mt-3 whitespace-pre-wrap text-sm">{report.details}</p>
      {report.reference ? (
        <p className="mt-1 text-xs text-muted-foreground">
          Their reference: <code>{report.reference}</code>
        </p>
      ) : null}
      <div className="mt-3 rounded-md bg-muted/50 p-3 text-sm">
        <p className="font-serif">{report.questionText ?? "This question no longer exists."}</p>
        {report.questionText ? (
          <Link
            href={`/dashboard/questions/${report.questionId}/edit`}
            prefetch={false}
            target="_blank"
            className="mt-2 inline-flex items-center gap-1 rounded-md text-brand-accent hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            Edit the question
            <ExternalLink className="h-3.5 w-3.5" aria-hidden />
          </Link>
        ) : null}
      </div>

      <form onSubmit={onSave} className="mt-4 space-y-3">
        <fieldset>
          <legend className="text-sm font-medium">Answer</legend>
          <div className="mt-2 flex flex-wrap gap-3">
            {CLOSING.map((s) => (
              <label key={s} className="inline-flex items-center gap-2 text-sm">
                <input
                  type="radio"
                  name={`status-${report.id}`}
                  value={s}
                  checked={status === s}
                  onChange={() => setStatus(s)}
                  className="h-4 w-4 accent-[hsl(var(--brand))] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                />
                {REPORT_STATUSES[s]}
              </label>
            ))}
          </div>
        </fieldset>
        <div>
          <label htmlFor={`note-${id}`} className="text-sm font-medium">
            Note to the partner (optional)
          </label>
          <textarea
            id={`note-${id}`}
            value={note}
            onChange={(e) => setNote(e.target.value)}
            maxLength={REPORT_NOTE_MAX}
            rows={2}
            className={`mt-1 ${FIELD}`}
            placeholder="What we changed, or why the question stays as it is."
          />
        </div>
        {error ? (
          <p role="alert" className="text-sm text-destructive">
            {error}
          </p>
        ) : null}
        <Button type="submit" size="sm" disabled={busy}>
          {busy ? "Saving…" : report.status === "open" ? "Close the report" : "Change the answer"}
        </Button>
      </form>
    </li>
  );
}

export default function ReportsQueueClient({ open, recent }: { open: AdminReport[]; recent: AdminReport[] }) {
  return (
    <div className="space-y-8">
      <section aria-labelledby="open-reports">
        <h2 id="open-reports" className="section-title text-lg font-semibold">
          Open ({open.length})
        </h2>
        {open.length === 0 ? (
          <p className="mt-2 text-sm text-muted-foreground">No report is waiting.</p>
        ) : (
          <ul className="mt-3 space-y-4">
            {open.map((r) => (
              <ReportCard key={r.id} report={r} />
            ))}
          </ul>
        )}
      </section>
      {recent.length > 0 ? (
        <section aria-labelledby="closed-reports">
          <h2 id="closed-reports" className="section-title text-lg font-semibold">
            Recently closed
          </h2>
          <ul className="mt-3 space-y-4">
            {recent.map((r) => (
              <ReportCard key={r.id} report={r} />
            ))}
          </ul>
        </section>
      ) : null}
    </div>
  );
}
