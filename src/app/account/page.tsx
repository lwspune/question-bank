import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { ShieldCheck, Clock, Sparkles, BookOpen, FileText } from "lucide-react";
import ReportDownload from "./ReportDownload";
import AppHeader from "@/components/AppHeader";
import { getSessionMember, getSessionUser } from "@/lib/auth";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { loadEntitlements } from "@/lib/entitlements/query";
import { activePassesByScope } from "@/lib/billing/checkoutReturn";
import BatchesCard from "./BatchesCard";
import {
  listPendingInvitesForEmail,
  listMyBatches,
} from "@/lib/batches/invitesAdmin";
import { getOwnProfile } from "@/lib/profile/service";
import { readFreeMockLimit } from "@/lib/billing/plansQuery";
import ProfileForm from "./ProfileForm";
import PushCard from "./PushCard";
import RoomsButtonCard from "./RoomsButtonCard";
import PaperHeaderCard from "./PaperHeaderCard";
import { readInstituteProfile } from "@/lib/institute/paperHeader";
import MeHeader from "@/components/me/MeHeader";
import { loadMeHeader } from "@/lib/me/header";
import { getExamIdMap } from "@/lib/exam/examIdMap";
import { loadExamCalendar } from "@/lib/exam/calendarQuery";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Your account",
  robots: { index: false },
};

/** What an active grant is called on this page, and where it leads. */
const PASS_VIEW: Record<string, { title: string; href: string; cta: string }> = {
  mocks: { title: "Premium Pass active", href: "/mock", cta: "Go to mock tests →" },
  practice: { title: "Practice Pass active", href: "/mock", cta: "Go to mock tests →" },
  // The retired ₹499 pass (2026-10-01). No grant holds it; kept so one would still read right.
  teacher: { title: "Teacher Pass active", href: "/browse", cta: "Download a paper →" },
  // Downloads only (2026-11-30, lib/billing/downloadPass): never "Premium", never mocks.
  download_pass: { title: "Download Pass active", href: "/browse", cta: "Download a paper →" },
};
const DEFAULT_VIEW = { title: "Premium active", href: "/mock", cta: "Go to mock tests →" };

function formatDate(iso: string | null): string {
  if (!iso) return "no expiry";
  const d = new Date(iso);
  return Number.isNaN(d.getTime())
    ? "—"
    : d.toLocaleDateString(undefined, { year: "numeric", month: "long", day: "numeric" });
}

/** A to-one embed arrives as an object but may be typed as an array. */
function ebookTitle(embed: unknown, slug: string): string {
  const row = Array.isArray(embed) ? embed[0] : embed;
  const title = (row as { title?: unknown } | null)?.title;
  return typeof title === "string" ? title : slug;
}

export default async function AccountPage() {
  const [member, user] = await Promise.all([getSessionMember(), getSessionUser()]);
  if (!user) redirect("/login?next=/account");

  const db = createSupabaseServerClient();
  // One batch of reads (2026-11-08: the free-mock limit used to be read first, on its own).
  const [freeMocks, rows, profile, invites, myBatches, { data: books }, header, calendar, { data: reports }, paperHeader] = await Promise.all([
    readFreeMockLimit(db),
    loadEntitlements(db, user.id),
    getOwnProfile(db, user.id),
    // Resolved by VERIFIED email on read — there is no binding step at signup,
    // so an invite sent before this account existed shows up here too.
    user.email ? listPendingInvitesForEmail(user.email) : Promise.resolve([]),
    listMyBatches(user.id),
    // Bought ebooks (migration 0172): own rows only, by RLS.
    db.from("ebook_purchases").select("ebook_slug, created_at, ebook:ebooks(title)").eq("user_id", user.id).eq("status", "active").order("created_at"),
    // The header above Home · Performance · Account (2026-11-08).
    getExamIdMap().then((ids) => loadMeHeader(db, user, ids)),
    // The profile form's "leave blank to use the expected date" hint (0281). Never throws.
    loadExamCalendar(),
    // Bought score reports (migration 0325): own rows only, by RLS.
    db.from("score_report_purchases").select("id, calculator, sitting, created_at, report_made_at").eq("user_id", user.id).eq("status", "active").order("created_at"),
    // Institute staff: the name and logo on their papers (0394). null = could not be read.
    member
      ? readInstituteProfile(db, member.orgId).catch((e) => {
          console.error("account: paper header read failed", e instanceof Error ? e.message : e);
          return null;
        })
      : null,
  ]);
  const now = Date.now();
  // One line per pass held — a teacher who also bought the Mock Pass sees both.
  const passes = activePassesByScope(rows, now);
  const hasAccess = Boolean(member) || passes.length > 0;

  return (
    <>
      <AppHeader />
      <main className="mx-auto max-w-4xl px-4 py-6 sm:px-6 sm:py-8">
        {/* No tab strip: Account lives in the avatar menu since 2026-11-08. */}
        <MeHeader data={header} readOnly={false} />
        {/* Settings keep their narrow column under the wider header; the email stays. */}
        <div className="max-w-2xl">
          <p className="mb-6 mt-6 text-sm text-muted-foreground">Signed in as {user.email}</p>

          <div className="mb-6">
            <ProfileForm profile={profile} calendar={calendar} />
          </div>

          {member && paperHeader && <PaperHeaderCard member={member} profile={paperHeader} />}

          {/* The public key only: nothing on Vercel sends, so the private key never lives there. */}
          <PushCard vapidKey={process.env.VAPID_PUBLIC_KEY ?? ""} />

          {/* Show or hide the exam rooms button (0290). */}
          <RoomsButtonCard />

          <div className="mb-6">
            <BatchesCard
              invites={invites.map((i) => ({
                id: i.id,
                batchName: i.batchName,
                orgName: i.orgName,
              }))}
              batches={myBatches.map((b) => ({
                batchId: b.batchId,
                batchName: b.batchName,
                orgName: b.orgName,
              }))}
            />
          </div>

          <div className="rounded-xl border bg-card p-6">
            {hasAccess ? (
              <div className="flex items-start gap-3">
                <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                  <ShieldCheck className="h-5 w-5" aria-hidden />
                </span>
                {member ? (
                  <div>
                    <p className="font-semibold">Premium active</p>
                    <p className="mt-1 text-sm text-muted-foreground">
                      Included with your {member.orgName} staff account.
                    </p>
                    <Link
                      href={DEFAULT_VIEW.href}
                      className="mt-3 inline-block text-sm font-medium text-primary hover:underline"
                    >
                      {DEFAULT_VIEW.cta}
                    </Link>
                  </div>
                ) : (
                  <ul className="space-y-4">
                    {passes.map((pass) => {
                      const view = PASS_VIEW[pass.scope] ?? DEFAULT_VIEW;
                      return (
                        <li key={pass.scope}>
                          <p className="font-semibold">{view.title}</p>
                          <p className="mt-1 flex items-center gap-1.5 text-sm text-muted-foreground">
                            <Clock className="h-3.5 w-3.5" aria-hidden />
                            {pass.expiresAt
                              ? `Active until ${formatDate(pass.expiresAt)}`
                              : "Lifetime access"}
                            {pass.source === "comp" && " · complimentary"}
                            {pass.source === "referral" && " · includes free days from your invites"}
                            {pass.source === "trial" && " · 7-day pass"}
                          </p>
                          <Link
                            href={view.href}
                            className="mt-2 inline-block text-sm font-medium text-primary hover:underline"
                          >
                            {view.cta}
                          </Link>
                        </li>
                      );
                    })}
                  </ul>
                )}
              </div>
            ) : (
              <div className="flex items-start gap-3">
                <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-muted text-muted-foreground">
                  <Sparkles className="h-5 w-5" aria-hidden />
                </span>
                <div>
                  <p className="font-semibold">No pass yet</p>
                  <p className="mt-1 text-sm text-muted-foreground">
                    The question bank, guides and notes are always free
                    {freeMocks === null ? ", and so are mock tests" : `, and so are your first ${freeMocks} mock tests`}.
                    A one-time pass unlocks unlimited mocks and PDF paper downloads.
                  </p>
                  <Link
                    href="/pricing"
                    className="mt-3 inline-flex h-9 items-center justify-center rounded-md bg-primary px-4 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
                  >
                    See passes
                  </Link>
                </div>
              </div>
            )}
          </div>

          {books && books.length > 0 ? (
            <section className="mt-6 rounded-xl border bg-card p-6" aria-labelledby="your-books">
              <h2 id="your-books" className="flex items-center gap-2 font-semibold">
                <BookOpen className="h-4 w-4 text-brand-accent" aria-hidden /> Your books
              </h2>
              <ul className="mt-3 space-y-2">
                {books.map((b) => (
                  <li key={b.ebook_slug as string} className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1 text-sm">
                    <span>
                      <span className="font-medium">{ebookTitle(b.ebook, b.ebook_slug as string)}</span>
                      <span className="text-muted-foreground"> · bought {formatDate(b.created_at as string)}</span>
                    </span>
                    <Link href={`/store/${b.ebook_slug as string}`} className="font-medium text-primary hover:underline">
                      Open and download →
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          ) : null}

          {reports && reports.length > 0 ? (
            <section className="mt-6 rounded-xl border bg-card p-6" aria-labelledby="your-reports">
              <h2 id="your-reports" className="flex items-center gap-2 font-semibold">
                <FileText className="h-4 w-4 text-brand-accent" aria-hidden /> Your score reports
              </h2>
              <ul className="mt-3 space-y-2">
                {reports.map((r) => (
                  <li key={r.id as string} className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1 text-sm">
                    <span>
                      <span className="font-medium">{r.calculator === "rimc" ? "RIMC December 2026 report" : "Score report"}</span>
                      <span className="text-muted-foreground"> · bought {formatDate(r.created_at as string)}</span>
                    </span>
                    {r.report_made_at ? (
                      <ReportDownload endpoint={`/api/score/${r.calculator as string}/report`} filename="RIMC-December-2026-report.pdf" />
                    ) : (
                      <Link href={`/score-calculator/${r.calculator as string}`} className="font-medium text-primary hover:underline">
                        Make it from your answers →
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            </section>
          ) : null}
        </div>
      </main>
    </>
  );
}
