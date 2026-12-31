import { notFound, redirect } from "next/navigation";
import AppHeader from "@/components/AppHeader";
import BackToDashboard from "@/app/dashboard/BackToDashboard";
import { getSessionSuperadmin } from "@/lib/auth";
import type { IdeaState } from "@/lib/plus/ideas";
import { worth } from "@/lib/plus/pick";
import { loadEvents, loadLastLessons, loadMember, todayOf, type IdeaRow } from "@/lib/plus/query";
import { nameOf } from "@/lib/plus/names";
import { getBelief } from "@/lib/plus/service";
import { REASONS, lessonEnd } from "@/lib/plus/session";
import { STATE_LABEL, weekly } from "@/lib/plus/words";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";

export const dynamic = "force-dynamic";
export const metadata = { title: "What V+ believes" };

const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const STATES: IdeaState[] = ["knows", "fading", "shaky", "guessed", "missing"];
const when = (at: string) => new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "short", hour: "numeric", minute: "2-digit", hour12: true, timeZone: "Asia/Kolkata" }).format(new Date(at));
const TH = "py-2 pr-3 text-left font-medium text-muted-foreground";
const TD = "py-2 pr-3 align-top";

/** What V+ believes about one student and why (0402). Superadmin only: read with the service role. */
export default async function PlusBeliefPage(props: { params: Promise<{ userId: string }> }) {
  if (!(await getSessionSuperadmin())) redirect("/dashboard");
  const { userId } = await props.params;
  if (!UUID_RE.test(userId)) notFound();
  const admin = createSupabaseAdminClient();
  const member = await loadMember(admin, userId);
  if (!member) notFound();
  const now = new Date();
  const [rows, lessons, user] = await Promise.all([getBelief(member, now), loadLastLessons(admin, userId, 10), admin.auth.admin.getUserById(userId)]);
  const events = await loadEvents(admin, lessons.map((l) => l.id));
  const met = rows.filter((r) => r.reading.state !== "unseen");
  // A lesson can teach an idea outside the exam's own list, so its ideas are named too.
  const named = new Set([...met.map((r) => r.idea), ...lessons.flatMap((l) => [l.idea, ...(l.gap ? [l.gap] : []), ...l.checks.map((c) => c.idea)])]);
  const names = new Map(await Promise.all([...named].map(async (idea) => [idea, await nameOf(rows.find((r) => r.idea === idea) ?? { idea, name: null })] as const)));
  const label = (idea: string) => names.get(idea) ?? idea;
  const today = todayOf(rows, now);
  const next = [...rows].sort((a, b) => worth(b.card) - worth(a.card)).slice(0, 10);
  const nextNames = await Promise.all(next.map((r) => nameOf(r)));
  const chapters = new Map<string, IdeaRow[]>();
  for (const r of met) chapters.set(`${r.subject} · ${r.chapter}`, [...(chapters.get(`${r.subject} · ${r.chapter}`) ?? []), r]);
  const u = user.data.user;

  return (
    <>
      <AppHeader />
      <main className="mx-auto max-w-5xl space-y-8 p-8">
        <div>
          <BackToDashboard />
          <h1 className="text-xl font-semibold">What V+ believes: {(u?.user_metadata?.full_name as string | undefined) ?? u?.email ?? userId}</h1>
          <p className="text-sm text-muted-foreground">
            {member.subjects.join(", ")}. {STATES.map((s) => `${STATE_LABEL[s]} ${met.filter((r) => r.reading.state === s).length}`).join(" · ")} · Not tried {rows.length - met.length}
          </p>
        </div>

        <section className="space-y-2">
          <h2 className="text-base font-semibold">Is it working?</h2>
          <p className="text-sm text-muted-foreground">
            New questions right first time should go up, and answers found by trying options one after another should go down. Both count everything they answer on the site, not only V+.
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm tabular-nums">
              <thead>
                <tr className="border-b">
                  <th className={TH}>Week from</th>
                  <th className={TH}>Right first time</th>
                  <th className={TH}>Share</th>
                  <th className={TH}>Right only after a wrong try</th>
                </tr>
              </thead>
              <tbody className="divide-y">
                {weekly(rows.map((r) => r.evidence)).slice(-8).map((w) => (
                  <tr key={w.week}>
                    <td className={TD}>{w.week}</td>
                    <td className={TD}>
                      {w.right} of {w.total}
                    </td>
                    <td className={TD}>{w.total > 0 ? `${Math.round((100 * w.right) / w.total)}%` : ""}</td>
                    <td className={TD}>{w.retries}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className="space-y-2">
          <h2 className="text-base font-semibold">What it would take up next</h2>
          <p className="text-sm text-muted-foreground">
            Marks in a paper, times the chance of losing them, times the chance one lesson fixes it, for each minute it takes. Today: {today.idea ? await nameOf(today.idea) : "nothing"}.
          </p>
          <ol className="divide-y rounded-2xl border bg-card px-4 text-sm">
            {next.map((r, i) => (
              <li key={r.idea} className="py-2.5">
                <span className="font-medium">{nextNames[i]}</span>{" "}
                <span className="text-muted-foreground">
                  {r.subject}, {r.chapter}. {STATE_LABEL[r.reading.state]}. {r.card.marks.toFixed(2)} marks a paper, {r.card.freshLeft} new questions left. {r.reading.why}
                </span>
              </li>
            ))}
          </ol>
        </section>

        <section className="space-y-2">
          <h2 className="text-base font-semibold">Last lessons</h2>
          {lessons.length === 0 && <p className="text-sm text-muted-foreground">None finished yet.</p>}
          {lessons.map((l) => {
            const taps = events.get(l.id) ?? [];
            const r = lessonEnd(l, taps);
            return (
              <details key={l.id} className="rounded-2xl border bg-card px-4 py-3 text-sm">
                <summary className="cursor-pointer font-medium">
                  {when(l.startedAt)}: {label(l.gap ?? l.idea)}, {r.right} of {r.total} right first time
                </summary>
                <ol className="mt-2 space-y-1 text-muted-foreground">
                  {taps.map((e, i) => (
                    <li key={i}>
                      {when(e.at)}:{" "}
                      {e.kind === "how"
                        ? `"${REASONS[e.reason!]}"${e.note ? `, in their words: ${e.note}` : ""}`
                        : `${e.kind === "check" ? `quick question on ${label(l.checks.find((c) => c.checkId === e.ref)?.idea ?? "")}` : `question, picked ${e.label}`}: ${e.correct === null ? "skipped" : e.correct ? "right" : "wrong"}${e.seconds !== null ? ` in ${e.seconds} s` : ""}`}
                    </li>
                  ))}
                </ol>
              </details>
            );
          })}
        </section>

        <section className="space-y-2">
          <h2 className="text-base font-semibold">Every idea it has seen them answer</h2>
          {[...chapters].map(([chapter, list]) => (
            <details key={chapter} className="rounded-2xl border bg-card px-4 py-3 text-sm">
              <summary className="cursor-pointer font-medium">
                {chapter} ({list.length})
              </summary>
              <ul className="mt-2 divide-y">
                {list.map((r) => (
                  <li key={r.idea} className="py-2">
                    <span className="font-medium">{label(r.idea)}</span>: {STATE_LABEL[r.reading.state]}. <span className="text-muted-foreground">{r.reading.why}</span>
                  </li>
                ))}
              </ul>
            </details>
          ))}
        </section>
      </main>
    </>
  );
}
