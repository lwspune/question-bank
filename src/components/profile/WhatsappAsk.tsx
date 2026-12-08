"use client";

import { useState } from "react";
import Link from "next/link";
import { toast } from "sonner";
import { MessageCircle, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { isValidIndianMobile } from "@/lib/profile/mobile";
import { WHATSAPP_ASK, type WhatsappSource } from "@/lib/profile/whatsapp";
import { cn } from "@/lib/utils";

/**
 * The WhatsApp ask (2026-12-08, owner): one component for every place it is
 * made, so the wording and the consent record cannot drift. Capture only:
 * nothing is sent on WhatsApp yet.
 *
 * - `card`: the mock result page and /me (a bordered card).
 * - `plain`: inside the mobile box, after the number saved (the sheet is the frame).
 * - `needsNumber`: no mobile on file (/me only), so the number and the yes go
 *   in one tap, through POST /api/profile/mobile.
 *
 * Yes and No both record the answer, when and where (whatsapp_source, 0338),
 * so each student is asked once.
 */
export default function WhatsappAsk({
  source,
  variant = "card",
  needsNumber = false,
  onDone,
}: {
  source: WhatsappSource;
  variant?: "card" | "plain";
  needsNumber?: boolean;
  /** Called after either answer saved (true = yes). */
  onDone?: (optedIn: boolean) => void;
}) {
  const [done, setDone] = useState(false);
  const [saving, setSaving] = useState(false);
  const [mobile, setMobile] = useState("");
  const mobileOk = isValidIndianMobile(mobile);

  async function decide(optIn: boolean) {
    setSaving(true);
    try {
      const res =
        optIn && needsNumber
          ? await fetch("/api/profile/mobile", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({ mobile, consent: true, whatsapp: true, whatsappSource: source }),
            })
          : await fetch("/api/profile", {
              method: "PATCH",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({ whatsappOptIn: optIn, whatsappSource: source }),
            });
      const data = (await res.json().catch(() => ({}))) as { ok?: boolean; error?: string };
      if (!res.ok || !data.ok) throw new Error(data.error ?? "Could not save. Please try again.");
      if (optIn) toast.success(WHATSAPP_ASK.saved);
      setDone(true);
      onDone?.(optIn);
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Could not save. Please try again.");
      setSaving(false);
    }
  }

  if (done) return null;

  const [consentLead, consentTail] = WHATSAPP_ASK.consent.split("privacy policy");

  return (
    <section
      aria-labelledby={`wa-ask-${source}`}
      className={cn(variant === "card" && "rounded-xl border border-brand-accent/30 bg-brand-accent/5 p-5")}
    >
      <div className="flex items-start gap-3">
        <MessageCircle className="mt-0.5 h-5 w-5 shrink-0 text-brand-accent" aria-hidden />
        <div className="min-w-0 flex-1">
          <h2 id={`wa-ask-${source}`} className="text-sm font-semibold">
            {WHATSAPP_ASK.title}
          </h2>
          <p className="mt-1 text-sm text-muted-foreground">{WHATSAPP_ASK.body}</p>

          {needsNumber && (
            <div className="mt-3">
              <label htmlFor={`wa-mobile-${source}`} className="sr-only">
                Your WhatsApp number
              </label>
              <Input
                id={`wa-mobile-${source}`}
                type="tel"
                inputMode="numeric"
                autoComplete="tel"
                placeholder="10-digit WhatsApp number"
                value={mobile}
                onChange={(e) => setMobile(e.target.value)}
                disabled={saving}
                aria-invalid={mobile.length > 0 && !mobileOk}
                className="max-w-xs"
              />
            </div>
          )}

          <p className="mt-3 text-xs text-muted-foreground">
            {consentLead}
            <Link href="/privacy" className="underline underline-offset-2 hover:text-foreground" target="_blank">
              privacy policy
            </Link>
            {consentTail}
          </p>

          <div className="mt-3 flex flex-wrap items-center gap-2">
            <Button
              type="button"
              variant="brand"
              size="sm"
              onClick={() => decide(true)}
              disabled={saving || (needsNumber && !mobileOk)}
            >
              {WHATSAPP_ASK.yes}
            </Button>
            <Button
              type="button"
              variant="ghost"
              size="sm"
              onClick={() => decide(false)}
              disabled={saving}
              className="text-muted-foreground"
            >
              <X className="h-3.5 w-3.5" aria-hidden />
              {WHATSAPP_ASK.no}
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
