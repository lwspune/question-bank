"use client";

import WhatsappAsk from "@/components/profile/WhatsappAsk";
import type { MeWhatsappAsk as Ask } from "@/lib/profile/whatsapp";

/**
 * The one-time WhatsApp ask on Home (2026-12-08, owner). One tap with a
 * mobile on file; the number and the yes together without one. It takes the
 * place of the push reminder row until answered (homeRowAsk), so Home never
 * carries two asks. Capture only: nothing is sent yet.
 */
export default function MeWhatsappAsk({ ask }: { ask: Exclude<Ask, "none"> }) {
  return <WhatsappAsk source="me" needsNumber={ask === "with_number"} />;
}
