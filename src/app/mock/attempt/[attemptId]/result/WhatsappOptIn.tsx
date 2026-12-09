"use client";

import WhatsappAsk from "@/components/profile/WhatsappAsk";

/**
 * The WhatsApp ask on the mock result page (Phase 3), offered once when a
 * mobile is already on file. Since 2026-12-08 it is the shared WhatsappAsk, so
 * its wording matches /me and the mobile box and it records where the answer
 * was given (mock_result). Capture only: nothing is sent yet.
 */
export default function WhatsappOptIn() {
  return (
    <div className="mt-4">
      <WhatsappAsk source="mock_result" />
    </div>
  );
}
