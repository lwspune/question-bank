"use client";

/**
 * The Teacher Plan's buy button: the site's usual Razorpay checkout
 * (useCheckout), so the order, the grant on payment and the return check are
 * www's own. The order route sells the plan by its id (resolveOrderPlan).
 */
import { useRouter } from "next/navigation";
import { Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useCheckout } from "@/components/billing/useCheckout";

export default function BuyTeacherPlan({ planId, price }: { planId: string; price: string }) {
  const router = useRouter();
  const { start, busy } = useCheckout({
    planId,
    surface: "pricing",
    onDone: () => router.refresh(),
  });
  return (
    <Button size="lg" onClick={() => void start()} disabled={busy}>
      {busy && <Loader2 className="h-4 w-4 animate-spin" aria-hidden />}
      Buy the Teacher Plan, {price}
    </Button>
  );
}
