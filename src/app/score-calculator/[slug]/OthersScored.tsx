"use client";

/**
 * "How others scored" under a calculator score (migration 0302, owner
 * 2026-11-29). Shared by every calculator's result.
 *
 * Signed out: a card asking the student to sign in to compare (only signed-in
 * students count, each once). Signed in: under 50 students, how many so far;
 * from 50, the share of students in each band of marks with the student's own
 * band marked, and the share they scored more than (lib/scoreCalc/standing.ts).
 * A failed read shows nothing.
 */
import { BarChart3 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { standingView, type Standing } from "@/lib/scoreCalc/standing";

export default function OthersScored({
  signedIn,
  standing,
  total,
  max,
  onSignIn,
}: {
  signedIn: boolean;
  standing: Standing | null;
  total: number;
  max: number;
  onSignIn: () => void;
}) {
  if (!signedIn) {
    return (
      <div className="rounded-xl border-2 border-brand bg-card p-4 sm:p-6">
        <h2 className="flex items-center gap-2 text-base font-semibold">
          <BarChart3 className="h-5 w-5 text-brand-accent" aria-hidden />
          How did others score?
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
          See where your {total} sits among other students who checked. Your answers stay saved, so it takes one tap
          after you sign in.
        </p>
        <Button size="lg" className="mt-3 w-full" onClick={onSignIn}>
          Sign in to compare with how others scored
        </Button>
      </div>
    );
  }
  if (!standing) return null;

  const v = standingView(standing, total, max);
  if (v.kind === "wait") {
    return (
      <div className="rounded-xl border border-dashed bg-card p-4 sm:p-6">
        <h2 className="text-base font-semibold">How others scored</h2>
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
          Your score is counted. The comparison appears once {v.min} students have checked: {v.students} so far. Come
          back in a day or two.
        </p>
      </div>
    );
  }

  const top = Math.max(1, ...v.bands.map((b) => b.pct));
  const own = v.bands.find((b) => b.you);
  const most = v.bands.reduce((a, b) => (b.pct > a.pct ? b : a));
  return (
    <div className="rounded-xl border bg-card p-4 sm:p-6">
      <h2 className="text-base font-semibold">How others scored</h2>
      <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{v.line}</p>
      <div
        role="img"
        aria-label={`Share of students in each band of marks. Most, ${most.pct}%, scored ${most.label}. Your band, ${own?.label}, has ${own?.pct}%.`}
        className="mt-4"
      >
        <div className="flex h-40 items-end gap-1 border-b" aria-hidden>
          {v.bands.map((b) => (
            <div key={b.label} className="flex h-full flex-1 flex-col items-center justify-end gap-0.5">
              {b.you && <span className="text-[11px] font-bold text-brand-accent">You</span>}
              <span className="text-[10px] text-muted-foreground">{b.pct}%</span>
              <div
                className={`w-full rounded-t ${b.you ? "bg-brand" : "bg-brand/25"}`}
                style={{ height: `${Math.max(2, Math.round((b.pct / top) * 110))}px` }}
              />
            </div>
          ))}
        </div>
        <div className="mt-1 flex gap-1" aria-hidden>
          {v.bands.map((b) => (
            <span key={b.label} className="flex-1 text-center text-[9px] text-muted-foreground sm:text-[10px]">
              {b.label}
            </span>
          ))}
        </div>
        <p className="mt-1 text-center text-[11px] text-muted-foreground" aria-hidden>
          Marks out of {max} · share of students in each band
        </p>
      </div>
      <p className="mt-3 rounded-lg bg-muted p-3 text-xs leading-relaxed text-muted-foreground">
        This will change as more students add their score. Only signed-in students who checked here are counted, each
        once (their latest check).
      </p>
    </div>
  );
}
