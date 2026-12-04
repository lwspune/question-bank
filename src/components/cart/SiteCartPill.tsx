"use client";

import dynamic from "next/dynamic";
import { usePathname } from "next/navigation";
import { siteCartPillShown } from "@/lib/chat/placement";
import { useCart } from "@/lib/cart/CartProvider";

// The pill, its list and the download box: loaded only when there is a cart.
const SiteCartPillInner = dynamic(() => import("./SiteCartPillInner"), { ssr: false });

/**
 * The download cart on every page (owner, 2026-12-04): the questions added
 * with + on the PYQs chapters, Most Asked, /board, Review and /formula, in one
 * pill, downloadable from anywhere (box: "cart", SiteCartPillInner). /browse
 * keeps its own pill (renderBrowse), which knows the page's filters; where
 * this one shows is lib/chat/placement siteCartPillShown.
 *
 * Mounted once in the root layout, so it is kept tiny: nothing renders, and
 * nothing more is downloaded, until the cart (localStorage) has a question.
 */
export default function SiteCartPill() {
  const pathname = usePathname() ?? "/";
  const cart = useCart();
  if (!siteCartPillShown(pathname) || !cart.hydrated || cart.count === 0) return null;
  return <SiteCartPillInner />;
}
