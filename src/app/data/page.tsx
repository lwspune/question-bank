import Link from "next/link";
import { Download } from "lucide-react";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";
import { loadOverview } from "@/lib/dataApi/portalService";
import { languageName } from "@/lib/dataApi/languages";
import type { AccessStatus } from "@/lib/dataApi/portal";
import PortalShell, { NoAccess } from "./_components/PortalShell";
import { requirePortalAccount } from "./_components/session";
import { formatBytes, formatDay, formatIstDateTime } from "./_components/format";

export const metadata = { title: { absolute: "Overview · PYQ Vault Data" } };

const STATUS: Record<AccessStatus, { label: string; className: string }> = {
  active: { label: "Active", className: "bg-emerald-100 text-emerald-900 dark:bg-emerald-900/40 dark:text-emerald-100" },
  not_started: { label: "Not started", className: "bg-muted text-foreground" },
  ended: { label: "Ended: delete its data", className: "bg-red-100 text-red-900 dark:bg-red-900/40 dark:text-red-100" },
  paused: { label: "Paused", className: "bg-amber-100 text-amber-900 dark:bg-amber-900/40 dark:text-amber-100" },
};

export default async function DataOverviewPage() {
  const { account, client } = await requirePortalAccount();
  if (account.kind === "no-access") {
    return (
      <PortalShell active={null} signedIn member={false}>
        <NoAccess email={account.email} />
      </PortalShell>
    );
  }
  const overview = await loadOverview(client, createSupabaseAdminClient(), account.partner, new Date());
  const { partner } = account;

  return (
    <PortalShell active="overview" signedIn member>
      <h1 className="text-2xl font-semibold tracking-tight">{partner.name}</h1>
      <p className="mt-1 text-sm text-muted-foreground">
        Your licensed exams, today&apos;s use of the API and your last sync.
      </p>

      {partner.status === "suspended" ? (
        <p role="status" className="mt-4 rounded-md border border-amber-300 bg-amber-50 p-3 text-sm text-amber-900 dark:bg-amber-950 dark:text-amber-100">
          Access is paused. Keep your data and write to hello@pyqvault.com.
        </p>
      ) : null}
      {partner.status === "ended" ? (
        <p role="status" className="mt-4 rounded-md border border-red-300 bg-red-50 p-3 text-sm text-red-900 dark:bg-red-950 dark:text-red-100">
          Your licence has ended. Delete the data, as your contract asks.
        </p>
      ) : null}

      <section aria-labelledby="exams" className="mt-8">
        <h2 id="exams" className="text-lg font-semibold">Licensed exams</h2>
        {partner.languages.length ? (
          <p className="mt-1 text-sm text-muted-foreground">
            Languages: English, {partner.languages.map(languageName).join(", ")}. Each language has its own full copy.
          </p>
        ) : null}
        {overview.exams.length === 0 ? (
          <p className="mt-2 text-sm text-muted-foreground">No exams are switched on yet. We switch them on once your contract is signed.</p>
        ) : (
          <div className="mt-3 overflow-x-auto rounded-lg border bg-card">
            <table className="w-full min-w-[44rem] text-sm">
              <thead className="border-b text-left text-xs uppercase tracking-wide text-muted-foreground">
                <tr>
                  <th scope="col" className="px-4 py-3">Exam</th>
                  <th scope="col" className="px-4 py-3 text-right">Questions</th>
                  <th scope="col" className="px-4 py-3">Access until</th>
                  <th scope="col" className="px-4 py-3">Status</th>
                  <th scope="col" className="px-4 py-3">Full copy</th>
                </tr>
              </thead>
              <tbody>
                {overview.exams.map((e) => (
                  <tr key={e.examId} className="border-b last:border-0 align-top">
                    <td className="px-4 py-3">
                      <div className="font-medium">{e.name}</div>
                      <div className="text-xs text-muted-foreground">
                        <code>{e.slug}</code>
                        {e.subjects.length ? <> · {e.subjects.join(", ")}</> : null}
                      </div>
                    </td>
                    <td className="px-4 py-3 text-right tabular-nums">{e.questionCount.toLocaleString("en-IN")}</td>
                    <td className="px-4 py-3 whitespace-nowrap">{formatDay(e.endsOn)}</td>
                    <td className="px-4 py-3">
                      <span className={`inline-block rounded-full px-2 py-0.5 text-xs font-medium ${STATUS[e.status].className}`}>
                        {STATUS[e.status].label}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      {e.latestFile ? (
                        <>
                          <div className="text-xs text-muted-foreground">
                            Built {formatIstDateTime(e.latestFile.builtAt)} · {e.latestFile.questionCount.toLocaleString("en-IN")} questions · {formatBytes(e.latestFile.bytes)}
                          </div>
                          {e.status === "active" ? (
                            // A plain link: the route answers with a redirect to the file.
                            <a
                              href={`/download/${e.slug}`}
                              className="mt-1 inline-flex items-center gap-1 text-sm font-medium text-brand-accent hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                              aria-label={`Download the full copy of ${e.name}`}
                            >
                              <Download className="h-3.5 w-3.5" aria-hidden />
                              Download
                            </a>
                          ) : null}
                        </>
                      ) : (
                        <span className="text-xs text-muted-foreground">First copy is built tonight at about 00:30 IST.</span>
                      )}
                      {e.languages.some((l) => l.questionCount > 0) ? (
                        <ul className="mt-3 space-y-2 border-t pt-2">
                          {/* A language the exam has nothing in has no file (0393), so no row. */}
                          {e.languages.filter((l) => l.questionCount > 0).map((l) => (
                            <li key={l.code}>
                              <div className="text-xs">
                                <span className="font-medium">{l.name}</span>
                                <span className="text-muted-foreground">
                                  {" "}· {l.questionCount.toLocaleString("en-IN")} {l.questionCount === 1 ? "question" : "questions"}
                                  {l.latestFile
                                    ? ` · built ${formatIstDateTime(l.latestFile.builtAt)} · ${formatBytes(l.latestFile.bytes)}`
                                    : " · first copy is built tonight at about 00:30 IST"}
                                </span>
                              </div>
                              {l.latestFile && e.status === "active" ? (
                                <a
                                  href={`/download/${e.slug}/${l.code}`}
                                  className="mt-0.5 inline-flex items-center gap-1 text-sm font-medium text-brand-accent hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                                  aria-label={`Download the ${l.name} copy of ${e.name}`}
                                >
                                  <Download className="h-3.5 w-3.5" aria-hidden />
                                  Download {l.name}
                                </a>
                              ) : null}
                            </li>
                          ))}
                        </ul>
                      ) : null}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>

      <section aria-labelledby="usage" className="mt-10">
        <h2 id="usage" className="text-lg font-semibold">Today&apos;s use</h2>
        <p className="mt-1 text-sm text-muted-foreground">Answered calls against your daily limits. They reset at 00:00 IST. Downloading a file does not count.</p>
        <ul className="mt-3 grid gap-3 sm:grid-cols-3">
          {overview.usage.map((u) => {
            const pct = Math.min(100, Math.round((u.used / u.cap) * 100));
            return (
              <li key={u.id} className="rounded-lg border bg-card p-4">
                <div className="text-sm text-muted-foreground">{u.label}</div>
                <div className="mt-1 text-xl font-semibold tabular-nums">
                  {u.used} <span className="text-sm font-normal text-muted-foreground">of {u.cap}</span>
                </div>
                <div className="mt-2 h-1.5 rounded-full bg-muted" aria-hidden>
                  <div className="h-1.5 rounded-full bg-brand" style={{ width: `${pct}%` }} />
                </div>
              </li>
            );
          })}
        </ul>
        <p className="mt-4 text-sm">
          <span className="text-muted-foreground">Last sync: </span>
          {overview.lastSync ? formatIstDateTime(overview.lastSync) : "none yet"}
          <span className="text-muted-foreground"> (the last answered call to the changes feed)</span>
        </p>
      </section>

      <p className="mt-10 text-sm text-muted-foreground">
        New here? <Link className="text-brand-accent underline" href="/keys">Make a key</Link>, then follow the{" "}
        <Link className="text-brand-accent underline" href="/docs">guide</Link>.
      </p>
    </PortalShell>
  );
}
