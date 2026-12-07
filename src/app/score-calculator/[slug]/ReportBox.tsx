"use client";

/**
 * "Your full RIMC report" under the score (migration 0325, Phase 3). Signed out:
 * sign in to buy. Signed in: whether this student already has it (their own
 * row, read through RLS), then pay once (useCheckout, priced by the server) and
 * the PDF is made from the answers on this phone and downloaded; the first one
 * is also emailed.
 */
import { useEffect, useState } from "react";
import Link from "next/link";
import { toast } from "sonner";
import { Download, FileText, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useSignedIn } from "@/components/auth/useSignedIn";
import { useCheckout, type CheckoutOutcome } from "@/components/billing/useCheckout";
import { createSupabaseBrowserClient } from "@/lib/supabase/client";
import { trackFunnel } from "@/lib/analytics/trackFunnel";
import { RIMC_SITTING } from "@/lib/scoreCalc/rimc";

type Answers = { code: string; gk: string; maths: string; english: string };

export default function ReportBox({ pricePaise, answers, page }: { pricePaise: number; answers: Answers; page: string }) {
  const { signedIn, loading } = useSignedIn();
  const [owned, setOwned] = useState<boolean | null>(null);
  const [making, setMaking] = useState(false);

  useEffect(() => {
    if (!signedIn) return;
    let live = true;
    createSupabaseBrowserClient()
      .from("score_report_purchases")
      .select("id")
      .eq("calculator", "rimc")
      .eq("sitting", RIMC_SITTING.sitting)
      .eq("status", "active")
      .maybeSingle()
      .then(({ data }) => {
        if (live) setOwned(!!data);
      });
    return () => {
      live = false;
    };
  }, [signedIn]);

  async function download() {
    setMaking(true);
    try {
      const res = await fetch("/api/score/rimc/report", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(answers),
      });
      if (!res.ok) {
        const data = await res.json().catch(() => null);
        throw new Error(data?.error ?? "Could not make your report. Try again.");
      }
      const blob = await res.blob();
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "RIMC-December-2026-report.pdf";
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 10_000);
      toast.success("Your report is downloading. A copy is on its way to your email.");
      trackFunnel("score_calc_report", { calc: "rimc", outcome: "downloaded" });
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "Could not make your report. Try again.");
    } finally {
      setMaking(false);
    }
  }

  const checkout = useCheckout({
    scoreReport: "rimc",
    surface: "score_report",
    onDone: (outcome: CheckoutOutcome) => {
      setOwned(true);
      if (outcome === "paid") void download();
      else toast.message("Payment received. Your report will be ready in a few minutes: tap Download your report then.");
    },
  });

  const rupees = Math.round(pricePaise / 100);
  return (
    <div className="rounded-xl border border-brand/40 bg-brand/5 p-4 sm:p-6">
      <h2 className="flex items-center gap-2 text-base font-semibold">
        <FileText className="h-5 w-5 text-brand-accent" aria-hidden />
        Your full RIMC report
      </h2>
      <ul className="mt-2 list-disc space-y-1 pl-5 text-sm leading-relaxed">
        <li>Every question you lost marks on, with the full solution</li>
        <li>Where your marks went, topic by topic</li>
        <li>How your score compares with other students</li>
        <li>What to prepare for the viva-voce</li>
      </ul>
      <div className="mt-3">
        {loading ? null : !signedIn ? (
          <Button asChild size="lg" className="w-full">
            <Link href={`/login?next=${encodeURIComponent(page)}`}>Sign in to get the report</Link>
          </Button>
        ) : owned ? (
          <Button size="lg" className="w-full" onClick={() => void download()} disabled={making}>
            {making ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden /> : <Download className="h-4 w-4" aria-hidden />}
            {making ? "Making your report" : "Download your report"}
          </Button>
        ) : (
          <Button size="lg" className="w-full" onClick={() => void checkout.start()} disabled={checkout.busy || owned === null}>
            {checkout.busy && <Loader2 className="h-4 w-4 animate-spin" aria-hidden />}
            Get the PDF report for ₹{rupees}
          </Button>
        )}
        <p className="mt-2 text-center text-xs text-muted-foreground">One-time payment. Made from the answers on this phone; yours to keep.</p>
      </div>
    </div>
  );
}
