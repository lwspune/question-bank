import Link from "next/link";
import { redirect } from "next/navigation";
import { ExternalLink } from "lucide-react";
import { getSessionSuperadmin } from "@/lib/auth";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";
import AppHeader from "@/components/AppHeader";
import BackToDashboard from "@/app/dashboard/BackToDashboard";
import { fetchPaymentFee } from "@/lib/billing/razorpay";
import { rupees } from "@/lib/creators/commission";
import { CREATOR_PLATFORM_LABELS, creatorProfileUrl } from "@/lib/creators/apply";
import { whatsappHref } from "@/lib/profile/mobile";
import { loadCreatorsOverview, type CreatorsOverview } from "@/lib/creators/dashboardQuery";
import { ApplicationButtons } from "./CreatorActions";

export const dynamic = "force-dynamic";

const istDate = (iso: string) =>
  new Date(iso).toLocaleDateString("en-IN", { timeZone: "Asia/Kolkata", day: "numeric", month: "short" });

/** Whole rupees for the tiles and table; the detail page shows paise. */
const wholeRupees = (paise: number) => rupees(Math.round(paise / 100) * 100).replace(/\.00$/, "");

export default async function CreatorsPage() {
  if (!(await getSessionSuperadmin())) redirect("/browse");

  let data: CreatorsOverview | null = null;
  try {
    data = await loadCreatorsOverview(createSupabaseAdminClient(), new Date(), fetchPaymentFee);
  } catch (err) {
    console.error("creators dashboard read failed", err instanceof Error ? err.message : err);
  }

  return (
    <>
      <AppHeader />
      <main className="mx-auto max-w-6xl space-y-6 px-4 py-8 sm:px-6">
        <BackToDashboard />
        <header>
          <h1 className="text-2xl font-semibold tracking-tight">Creators</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Student creators who make videos about PYQ Vault: who applied, who joined through each one, what they
            bought and what we owe. Days are Indian time.
          </p>
        </header>

        {!data ? (
          <p role="alert" className="rounded-lg border border-destructive/40 p-4 text-sm text-destructive">
            Could not load the creators. Reload the page; if it keeps failing, the server log says why.
          </p>
        ) : (
          <>
            <section aria-label="Seats" className="rounded-lg border bg-card p-4">
              <p className="text-sm font-medium">
                {data.seats.used} of {data.seats.cap} seats used
              </p>
              <div
                className="mt-2 h-2 overflow-hidden rounded-full bg-muted"
                role="meter"
                aria-valuemin={0}
                aria-valuemax={data.seats.cap}
                aria-valuenow={data.seats.used}
                aria-label="Creator seats used"
              >
                <div
                  className="h-full rounded-full bg-brand"
                  style={{ width: `${data.seats.cap > 0 ? Math.min(100, (data.seats.used / data.seats.cap) * 100) : 0}%` }}
                />
              </div>
            </section>

            <section aria-label="Totals" className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {[
                { label: "Students joined through creators", value: String(data.totals.students) },
                { label: "Of them bought", value: String(data.totals.buyers) },
                { label: "Their purchases", value: wholeRupees(data.totals.salesPaise) },
                { label: "Owed to creators now", value: wholeRupees(data.totals.owedPaise) },
              ].map((t) => (
                <div key={t.label} className="rounded-lg border bg-card p-4">
                  <p className="text-xs font-medium text-muted-foreground">{t.label}</p>
                  <p className="mt-1 text-2xl font-semibold tabular-nums">{t.value}</p>
                </div>
              ))}
            </section>

            <section aria-labelledby="apps-h" className="space-y-3">
              <h2 id="apps-h" className="text-lg font-semibold">
                Applications waiting ({data.pending.length})
              </h2>
              {data.pending.length === 0 ? (
                <p className="text-sm text-muted-foreground">No applications waiting.</p>
              ) : (
                <div className="overflow-x-auto rounded-lg border bg-card">
                  <table className="w-full text-sm">
                    <thead className="border-b text-left text-xs text-muted-foreground">
                      <tr>
                        <th className="p-3 font-medium">Name</th>
                        <th className="p-3 font-medium">Mobile</th>
                        <th className="p-3 font-medium">Posts on</th>
                        <th className="p-3 font-medium">Handle</th>
                        <th className="p-3 text-right font-medium">Followers</th>
                        <th className="p-3 font-medium">Profile</th>
                        <th className="p-3 font-medium">Applied</th>
                        <th className="p-3 font-medium">
                          <span className="sr-only">Decide</span>
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {data.pending.map((a) => {
                        const profile = creatorProfileUrl(a.platform, a.channel);
                        const wa = whatsappHref(a.mobile);
                        return (
                          <tr key={a.id} className="border-b last:border-0 align-top">
                            <td className="p-3">
                              <p className="font-medium">{a.name}</p>
                              <p className="text-xs text-muted-foreground">said: graduate, 18+</p>
                              <p className="text-xs text-muted-foreground">{a.profile}</p>
                            </td>
                            <td className="p-3 tabular-nums">
                              {wa ? (
                                <a
                                  className="text-brand-accent underline-offset-2 hover:underline"
                                  href={wa}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                >
                                  {a.mobile}
                                </a>
                              ) : (
                                a.mobile
                              )}
                            </td>
                            <td className="p-3">{CREATOR_PLATFORM_LABELS[a.platform]}</td>
                            <td className="p-3 break-all">{a.channel}</td>
                            <td className="p-3 text-right tabular-nums">
                              {a.followers.toLocaleString("en-IN")}
                              <p className="text-xs text-muted-foreground">they said</p>
                            </td>
                            <td className="p-3">
                              {profile ? (
                                <a
                                  className="inline-flex items-center gap-1 text-brand-accent underline-offset-2 hover:underline"
                                  href={profile}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                >
                                  Open <ExternalLink className="h-3.5 w-3.5" aria-hidden />
                                </a>
                              ) : (
                                "–"
                              )}
                            </td>
                            <td className="p-3 whitespace-nowrap">{istDate(a.createdAt)}</td>
                            <td className="p-3">
                              <ApplicationButtons id={a.id} name={a.name} />
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              )}
            </section>

            <section aria-labelledby="creators-h" className="space-y-3">
              <h2 id="creators-h" className="text-lg font-semibold">
                Creators ({data.creators.length})
              </h2>
              {data.creators.length === 0 ? (
                <p className="text-sm text-muted-foreground">No creators yet. Approve an application to add one.</p>
              ) : (
                <div className="overflow-x-auto rounded-lg border bg-card">
                  <table className="w-full text-sm">
                    <thead className="border-b text-left text-xs text-muted-foreground">
                      <tr>
                        <th className="p-3 font-medium">Creator</th>
                        <th className="p-3 font-medium">Since</th>
                        <th className="p-3 font-medium">Videos</th>
                        <th className="p-3 font-medium">Pass</th>
                        <th className="p-3 text-right font-medium">Sign-ups 7 d</th>
                        <th className="p-3 text-right font-medium">Sign-ups all</th>
                        <th className="p-3 text-right font-medium">Buyers</th>
                        <th className="p-3 text-right font-medium">Purchases</th>
                        <th className="p-3 text-right font-medium">Their sales</th>
                        <th className="p-3 text-right font-medium">Owed now</th>
                        <th className="p-3 text-right font-medium">Paid</th>
                      </tr>
                    </thead>
                    <tbody>
                      {data.creators.map((c) => (
                        <tr key={c.userId} className="border-b last:border-0">
                          <td className="p-3">
                            <Link
                              href={`/dashboard/creators/${encodeURIComponent(c.handle)}`}
                              className="font-medium text-brand-accent underline-offset-2 hover:underline"
                            >
                              {c.handle}
                            </Link>
                            {c.platform && <p className="text-xs text-muted-foreground">{CREATOR_PLATFORM_LABELS[c.platform]}</p>}
                            {c.endedAt && <p className="text-xs text-muted-foreground">Ended {istDate(c.endedAt)}</p>}
                          </td>
                          <td className="p-3 whitespace-nowrap">{istDate(c.startedAt)}</td>
                          <td className="p-3 whitespace-nowrap">
                            {c.videosChecked} checked
                            {c.videosWaiting > 0 && <p className="text-xs font-medium text-brand-accent">{c.videosWaiting} waiting</p>}
                          </td>
                          <td className="p-3">{c.passActive ? "On" : "–"}</td>
                          <td className="p-3 text-right tabular-nums">{c.signups7}</td>
                          <td className="p-3 text-right tabular-nums">{c.signupsAll}</td>
                          <td className="p-3 text-right tabular-nums">{c.buyers}</td>
                          <td className="p-3 text-right tabular-nums">{c.purchases}</td>
                          <td className="p-3 text-right tabular-nums">{wholeRupees(c.salesPaise)}</td>
                          <td className="p-3 text-right tabular-nums font-medium">{wholeRupees(c.owedPaise)}</td>
                          <td className="p-3 text-right tabular-nums">{wholeRupees(c.paidPaise)}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </section>

            {data.decided.length > 0 && (
              <section aria-labelledby="decided-h" className="space-y-3">
                <h2 id="decided-h" className="text-lg font-semibold">
                  Decided applications
                </h2>
                <ul className="divide-y rounded-lg border bg-card text-sm">
                  {data.decided.map((a) => (
                    <li key={a.id} className="flex flex-wrap items-baseline justify-between gap-2 p-3">
                      <span>
                        <span className="font-medium">{a.name}</span>{" "}
                        <span className="text-muted-foreground">
                          {a.channel}, {a.followers.toLocaleString("en-IN")} followers
                        </span>
                      </span>
                      <span className="text-muted-foreground">
                        {a.status === "approved" ? "Approved" : "Rejected"}
                        {a.decidedAt ? ` ${istDate(a.decidedAt)}` : ""}
                        {a.rejectReason ? `: ${a.rejectReason}` : ""}
                      </span>
                    </li>
                  ))}
                </ul>
              </section>
            )}
          </>
        )}
      </main>
    </>
  );
}
