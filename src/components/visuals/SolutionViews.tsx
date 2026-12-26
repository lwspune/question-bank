"use client";

/**
 * Animated or Still (owner, 2026-10-25). Where a question has a visual that
 * passed its self-check, the solution opens Animated and a switch offers
 * Still, which is the solution exactly as it was. The switch moves this
 * solution only; the device remembers it as the starting view of solutions
 * opened later. With no visual this renders header + lead + still unchanged, so
 * every other question looks exactly as before.
 *
 * With `track`, what the student does is recorded (lib/visuals/usage, signed-in
 * only): the player's shown / reached / finished / replayed, a tap on the switch, and a
 * solution that opened in Still because the device remembered Still, counted
 * when its switch comes on screen (a closed mock-review solution is mounted but
 * never seen).
 *
 * `visual` must already have been through usableVisual() on the server.
 *
 * Step by step (owner 2026-12-23, migration 0374): with `steps` (the caller
 * knows the question's exam and subject can have them, lib/steps
 * stepsEligible) and `track`, the solution asks for its stored steps once on
 * screen and, where they exist, opens on them (lib/steps/view), with the switch
 * offering Animated (if any) and Still. No steps: exactly as before.
 */
import dynamic from "next/dynamic";
import { useEffect, useRef, useState, type ReactNode, type Ref } from "react";
import { readSolutionView, readStepsChoice, rememberStepsChoice, useSolutionView } from "@/lib/visuals/viewPref";
import { solutionViewFor, viewOptions, type StepsChoice } from "@/lib/steps/view";
import { useQuestionSteps } from "@/components/steps/useQuestionSteps";
import StepByStep from "@/components/steps/StepByStep";
import { trackFunnel, trackFunnelOnce } from "@/lib/analytics/trackFunnel";
import { sceneOf, type VisualAction, type VisualDetail } from "@/lib/visuals/usage";
import { reportVisual, type VisualTrack } from "@/lib/visuals/usageBeacon";
import { cn } from "@/lib/utils";
import PreviewSpot, { focusIn } from "@/components/featurePreview/PreviewSpot";

const AnimatedSolution = dynamic(() => import("./AnimatedSolution"), {
  loading: () => <div className="h-56 animate-pulse rounded-lg bg-muted" aria-hidden />,
});

interface Props {
  visual: unknown | null | undefined;
  solution: string | null;
  /** The solution box's title row. */
  header: ReactNode;
  /** Shown in both views, under the title (a numeric answer). */
  lead?: ReactNode;
  /** The solution as it renders today. */
  still: ReactNode;
  /** The question and surface, to record use of the visual. */
  track?: VisualTrack;
  /** This question's exam and subject can have Step by step (lib/steps stepsEligible); needs `track`. */
  steps?: boolean;
}

export default function SolutionViews({ visual, solution, header, lead, still, track, steps }: Props) {
  const [view, setView] = useSolutionView();
  const switchRef = useRef<HTMLDivElement>(null);
  // Step by step's preview (lib/featurePreview): Got it hands focus to the first check.
  const stepsRef = useRef<HTMLDivElement>(null);
  const sentinel = useRef<HTMLSpanElement>(null);
  const eligible = !!steps && !!track;
  const stepsLoad = useQuestionSteps(eligible ? track!.questionId : null, sentinel);
  const [choice, setChoice] = useState<StepsChoice>("steps");
  useEffect(() => setChoice(readStepsChoice()), []);
  const scene = sceneOf(visual);
  const report = (action: VisualAction, detail?: VisualDetail) => {
    if (track) reportVisual(track, scene, action, detail);
  };
  const reportRef = useRef(report);
  reportRef.current = report;

  // Opened in Still from the device's memory: recorded once the switch is seen.
  // Not where Step by step may open first: that memory no longer decides the view.
  const hasVisual = !!visual;
  useEffect(() => {
    const el = switchRef.current;
    if (!hasVisual || eligible || !el || readSolutionView() !== "still") return;
    if (typeof IntersectionObserver === "undefined") {
      reportRef.current("opened_still");
      return;
    }
    const seen = new IntersectionObserver((entries) => {
      if (entries.some((e) => e.isIntersecting)) {
        seen.disconnect();
        reportRef.current("opened_still");
      }
    });
    seen.observe(el);
    return () => seen.disconnect();
  }, [hasVisual, eligible]);

  const shown = solutionViewFor({ steps: stepsLoad.state, hasVisual, choice, legacy: view });
  const options = viewOptions({ steps: stepsLoad.state, hasVisual });
  const stepsOffered = options.includes("steps");

  useEffect(() => {
    if (shown === "steps" && track) trackFunnelOnce("step_by_step_shown", track.questionId, { surface: track.surface });
  }, [shown, track]);

  const mark = eligible ? <span ref={sentinel} aria-hidden /> : null;

  if (options.length === 0) {
    return (
      <>
        {mark}
        {header}
        {lead}
        {shown === "loading" ? <StepsLoading /> : still}
      </>
    );
  }
  const choose = (v: StepsChoice) => {
    if (stepsOffered) {
      if (v !== shown && v !== "steps" && track) trackFunnel("step_by_step_switch_click", { to: v, surface: track.surface });
      setChoice(v);
      rememberStepsChoice(v);
    }
    if (v !== "steps" && hasVisual) {
      if (v !== shown) report(v === "still" ? "chose_still" : "chose_animated");
      setView(v);
    }
  };
  return (
    <>
      {mark}
      <div className="flex flex-wrap items-center justify-between gap-2">
        {header}
        <ViewSwitch groupRef={switchRef} options={options} view={shown} onChange={choose} />
      </div>
      <PreviewSpot
        feature="step_by_step"
        anchorRef={switchRef}
        available={shown === "steps" && !!stepsLoad.set && !!track}
        done={shown !== "steps"}
        pointer="up-right"
        onGotIt={() => focusIn(stepsRef.current, "button")}
      />
      {lead}
      {shown === "steps" && stepsLoad.set && track ? (
        <div ref={stepsRef}>
          <StepByStep set={stepsLoad.set} questionId={track.questionId} surface={track.surface} />
        </div>
      ) : shown === "animated" && visual ? (
        <div className="mt-2">
          <AnimatedSolution visual={visual} solution={solution} onEvent={track ? report : undefined} />
        </div>
      ) : shown === "loading" ? (
        <StepsLoading />
      ) : (
        still
      )}
    </>
  );
}

function StepsLoading() {
  return <div className="mt-2 h-24 animate-pulse rounded-lg bg-muted" aria-hidden />;
}

const VIEW_LABEL: Record<StepsChoice, string> = { steps: "Step by step", animated: "Animated", still: "Still" };

function ViewSwitch({
  groupRef,
  options,
  view,
  onChange,
}: {
  groupRef: Ref<HTMLDivElement>;
  options: StepsChoice[];
  view: StepsChoice | "loading";
  onChange: (v: StepsChoice) => void;
}) {
  const option = (v: StepsChoice, label: string) => (
    <button
      type="button"
      aria-pressed={view === v}
      onClick={() => onChange(v)}
      className={cn(
        "rounded px-2.5 py-1 font-sans text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
        view === v ? "bg-brand text-brand-foreground" : "text-muted-foreground hover:text-foreground",
      )}
    >
      {label}
    </button>
  );
  return (
    <div ref={groupRef} role="group" aria-label="Solution view" className="inline-flex rounded-md border bg-card p-0.5">
      {options.map((v) => (
        <span key={v} className="contents">
          {option(v, VIEW_LABEL[v])}
        </span>
      ))}
    </div>
  );
}
