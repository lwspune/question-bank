"use client";

import { useState } from "react";
import CartPill from "@/app/browse/CartPill";
import { EMPTY_FILTERS } from "@/lib/questions/filters";
import { useCart } from "@/lib/cart/CartProvider";
import { useIsStaff } from "@/lib/viewer/useViewerSession";
import type { ExportViewerAccess } from "@/lib/export/viewerAccess";

/**
 * The site-wide cart pill's body (2026-12-04), loaded by SiteCartPill only
 * once the cart has a question: the pill, its list and the download box (from
 * /browse's CartPill), which a visitor with an empty cart never downloads.
 *
 * It asks /api/export/access who is looking when Download is tapped, and again
 * after a sign-in, a payment or the free download (the page may be cached).
 * Tagged box "cart", so its offers read apart from /browse's and the PYQs pages'.
 */
export default function SiteCartPillInner() {
  const cart = useCart();
  const { isStaff } = useIsStaff();
  const [access, setAccess] = useState<ExportViewerAccess | null>(null);

  async function readAccess(): Promise<void> {
    const res = await fetch("/api/export/access", { cache: "no-store" });
    if (!res.ok) throw new Error(String(res.status));
    setAccess((await res.json()) as ExportViewerAccess);
  }

  return (
    <CartPill
      isOrgMember={isStaff}
      beforeDownload={readAccess}
      download={
        access && {
          filters: EMPTY_FILTERS,
          totalCount: cart.count,
          isSignedIn: access.signedIn,
          isStaff: access.isStaff,
          hasDownloadPass: access.hasDownloadPass,
          freeDownloadLeft: access.freeDownloadLeft,
          downloadPass: access.pass,
          box: "cart",
          onRecheck: () => {
            readAccess().catch((e) => console.error("cart download: access re-check failed", e instanceof Error ? e.message : e));
          },
        }
      }
    />
  );
}
