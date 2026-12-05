import { notFound, redirect } from "next/navigation";
import { ExternalLink } from "lucide-react";
import { getSessionSuperadmin } from "@/lib/auth";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";
import AppHeader from "@/components/AppHeader";
import BackToDashboard from "@/app/dashboard/BackToDashboard";
import { fetchPaymentFee } from "@/lib/billing/razorpay";
import { rupees, type SaleState } from "@/lib/creators/commission";
import { CREATOR_PASS_VIDEOS, CREATOR_PLATFORM_LABELS, creatorProfileUrl } from "@/lib/creators/apply";
import { loadCreatorDetail, type CreatorDetail } from "@/lib/creators/dashboardQuery";
import { whatsappHref } from "@/lib/profile/mobile";
import { EndCreatorButton, PassButton, PayoutForm, VideoButtons } from "../CreatorActions";

export const dynamic = "force-dynamic";

const istDate = (iso: string) =>
  new Date(iso).toLocaleDateString("en-IN", { timeZone: "Asia/Kolkata", day: "numeric", month: "short", year: "numeric" });

const STATE_LABEL: Record<SaleState, string> = {
  cleared: "Cleared",
  held: "Waiting 15 days",
  refunded: "Refunded",
  outside: "Outside their dates",
  check: "Fee not read yet",
};

const VIDEO_LABEL = { pending: "Waiting", ok: "Checked", invalid: "Not valid" } as const;

export default async function CreatorDetailPage(props: { params: Promise<{ handle: string }> }) {
  if (!(await getSessionSuperadmin())) redirect("/browse");
  const { handle } = await props.params;
  const h = decodeURIComponent(handle);
  if (!/^[a-z0-9._]{2,40}$/.test(h)) notFound();

  let d: CreatorDetail | null = null;
  let failed = false;
  try {
    d = await loadCreatorDetail(createSupabaseAdminClient(), h, new Date(), fetchPaymentFee);
  } catch (err) {
    failed = true;
    console.error("creator detail read failed", err instanceof Error ? err.message : err);
  }
  if (!failed && !d) notFound();

  const peak = d ? Math.max(1, ...d.days.map((x) => x.n)) : 1;
  const checked = d ? d.videos.filter((v) => v.status === "ok").length : 0;
  const profile = d?.application ? creatorProfileUrl(d.application.platform, d.application.channel) : null;
  const wa = d?.application ? whatsappHref(d.application.mobile) : null;

  return (
    <>
      <AppHeader />
      <main className="mx-auto max-w-5xl space-y-6 px-4 py-8 sm:px-6">
        <BackToDashboard />
        {!d ? (
          <p role="alert" className="rounded-lg border border-destructive/40 p-4 text-sm text-destructive">
            Could not load this creator. Reload the page; if it keeps failing, the server log says why.
          </p>
        ) : (
          <>
            <header className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <h1 className="text-2xl font-semibold tracking-tight">{d.creator.handle}</h1>
                <p className="mt-1 text-sm text-muted-foreground">
                  {d.application ? `${d.application.name}, ` : ""}
                  {d.creator.pct}% commission, since {istDate(d.creator.startedAt)}
                  {d.creator.endedAt ? `, ended ${istDate(d.creator.endedAt)}` : ""}
                </p>
                {d.application && (
                  <p className="mt-1 flex flex-wrap gap-x-3 text-sm">
                    {wa ? (
                      <a
                        className="text-brand-accent underline-offset-2 hover:underline"
                        href={wa}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        WhatsApp {d.application.mobile}
                      </a>
                    ) : (
                      <span>{d.application.mobile}</span>
                    )}
                    <span className="text-muted-foreground">
                      {CREATOR_PLATFORM_LABELS[d.application.platform]}, {d.application.followers.toLocaleString("en-IN")} followers
                    </span>
                    {profile && (
                      <a
                        className="inline-flex items-center gap-1 text-brand-accent underline-offset-2 hover:underline"
                        href={profile}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        Profile <ExternalLink className="h-3.5 w-3.5" aria-hidden />
                      </a>
                    )}
                  </p>
                )}
              </div>
              {!d.creator.endedAt && <EndCreatorButton userId={d.creator.userId} handle={d.creator.handle} />}
            </header>

            <section aria-labelledby="signups-h" className="rounded-lg border bg-card p-4">
              <h2 id="signups-h" className="text-sm font-semibold">
                Sign-ups, last 30 days
              </h2>
              <p className="mt-1 text-sm text-muted-foreground">
                {d.joinedAll} joined in all. {d.studiedThisWeek} of them studied this week.
              </p>
              <div className="mt-3 flex h-24 items-end gap-0.5" role="img" aria-label={`Sign-ups by day: ${d.days.map((x) => x.n).join(", ")}`}>
                {d.days.map((x) => (
                  <div
                    key={x.day}
                    title={`${x.day}: ${x.n}`}
                    className="flex-1 rounded-t bg-brand"
                    style={{ height: `${x.n === 0 ? 2 : Math.max(6, (x.n / peak) * 100)}%`, opacity: x.n === 0 ? 0.25 : 1 }}
                  />
                ))}
              </div>
            </section>

            <section aria-label="Money" className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {[
                { label: "Cleared commission", value: d.statement.clearedPaise },
                { label: "Waiting 15 days", value: d.statement.heldPaise },
                { label: "Paid", value: d.statement.paidPaise },
                { label: "Owed now", value: d.statement.owedPaise },
              ].map((t) => (
                <div key={t.label} className="rounded-lg border bg-card p-4">
                  <p className="text-xs font-medium text-muted-foreground">{t.label}</p>
                  <p className="mt-1 text-2xl font-semibold tabular-nums">{rupees(t.value)}</p>
                </div>
              ))}
            </section>

            <section aria-labelledby="payout-h" className="space-y-3 rounded-lg border bg-card p-4">
              <h2 id="payout-h" className="text-sm font-semibold">
                Record a payout
              </h2>
              <p className="text-sm text-muted-foreground">
                Send the money by UPI first, then record it here with the UPI reference. A reference can be used once.
              </p>
              <PayoutForm userId={d.creator.userId} />
            </section>

            <section aria-labelledby="videos-h" className="space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h2 id="videos-h" className="text-lg font-semibold">
                  Videos posted ({checked} of {CREATOR_PASS_VIDEOS} checked)
                </h2>
                {d.passActive ? (
                  <span className="text-sm font-medium">Practice Pass is on</span>
                ) : (
                  !d.creator.endedAt && <PassButton userId={d.creator.userId} ready={checked >= CREATOR_PASS_VIDEOS} />
                )}
              </div>
              {d.videos.length === 0 ? (
                <p className="text-sm text-muted-foreground">No videos added yet.</p>
              ) : (
                <ul className="divide-y rounded-lg border bg-card text-sm">
                  {d.videos.map((v) => (
                    <li key={v.id} className="flex flex-wrap items-center justify-between gap-3 p-3">
                      <span className="min-w-0">
                        <a
                          className="inline-flex items-center gap-1 break-all text-brand-accent underline-offset-2 hover:underline"
                          href={v.url}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          {v.url} <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden />
                        </a>
                        <span className="block text-xs text-muted-foreground">
                          Added {istDate(v.createdAt)}. {VIDEO_LABEL[v.status]}
                          {v.invalidReason ? `: ${v.invalidReason}` : ""}
                        </span>
                      </span>
                      {v.status === "pending" && <VideoButtons id={v.id} />}
                    </li>
                  ))}
                </ul>
              )}
            </section>

            <section aria-labelledby="sales-h" className="space-y-3">
              <h2 id="sales-h" className="text-lg font-semibold">
                Purchases ({d.counts.purchases} by {d.counts.buyers} {d.counts.buyers === 1 ? "student" : "students"})
              </h2>
              {d.statement.lines.length === 0 ? (
                <p className="text-sm text-muted-foreground">No purchases yet.</p>
              ) : (
                <div className="overflow-x-auto rounded-lg border bg-card">
                  <table className="w-full text-sm">
                    <thead className="border-b text-left text-xs text-muted-foreground">
                      <tr>
                        <th className="p-3 font-medium">Date</th>
                        <th className="p-3 font-medium">What</th>
                        <th className="p-3 text-right font-medium">Paid</th>
                        <th className="p-3 text-right font-medium">Razorpay fee</th>
                        <th className="p-3 text-right font-medium">Commission</th>
                        <th className="p-3 font-medium">State</th>
                      </tr>
                    </thead>
                    <tbody>
                      {d.statement.lines.map((l) => (
                        <tr key={l.paymentId} className="border-b last:border-0">
                          <td className="p-3 whitespace-nowrap">{istDate(l.paidAt)}</td>
                          <td className="p-3">{l.kind === "pass" ? "Pass" : "Ebook"}</td>
                          <td className="p-3 text-right tabular-nums">{l.amountPaise === null ? "–" : rupees(l.amountPaise)}</td>
                          <td className="p-3 text-right tabular-nums">{l.feePaise === null ? "–" : rupees(l.feePaise)}</td>
                          <td className="p-3 text-right tabular-nums">{rupees(l.commissionPaise)}</td>
                          <td className="p-3">{STATE_LABEL[l.state]}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </section>

            <section aria-labelledby="payouts-h" className="space-y-3">
              <h2 id="payouts-h" className="text-lg font-semibold">
                Payouts
              </h2>
              {d.payouts.length === 0 ? (
                <p className="text-sm text-muted-foreground">Nothing paid yet.</p>
              ) : (
                <ul className="divide-y rounded-lg border bg-card text-sm">
                  {d.payouts.map((p) => (
                    <li key={p.reference} className="flex flex-wrap justify-between gap-2 p-3">
                      <span>
                        {istDate(p.paidAt)}, UPI {p.reference}
                      </span>
                      <span className="tabular-nums font-medium">{rupees(p.amountPaise)}</span>
                    </li>
                  ))}
                </ul>
              )}
            </section>
          </>
        )}
      </main>
    </>
  );
}
