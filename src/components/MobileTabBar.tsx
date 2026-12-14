"use client";

import Link from "next/link";
import QuietLink from "@/components/QuietLink";
import { usePublicPathname } from "@/lib/nav/usePublicPathname";
import { Compass, Flame, Library, NotebookPen, Target, Timer } from "lucide-react";
import { getActiveTab } from "@/lib/exam/examContext";
import {
  isMobileTabActive,
  resolveMobileTabs,
  type MobileTabId,
} from "@/lib/nav/mobileTabs";
import type { ExamNav } from "@/lib/exam/examNav";
import type { FifthTab } from "@/lib/nav/fifthTab";

/**
 * The phone navigation — five labelled tabs pinned to the bottom of the
 * viewport, below `sm` only. See `lib/nav/mobileTabs.ts` for why it is five and
 * why it never changes shape by role.
 *
 * ONE NAV AT EVERY WIDTH is the rule that keeps this from becoming two
 * competing menus: this is `sm:hidden` and PrimaryNav is `hidden sm:flex`, so
 * exactly one of them is ever displayed. Both are in the DOM, but the hidden
 * one is `display: none` and therefore out of the accessibility tree too, which
 * is why they can share the "Primary" label without ambiguity.
 *
 * Z-INDEX 40 is deliberate and matches the header. Radix overlays (Sheet,
 * Dialog) are z-50, so the browse filter sheet, the download dialog and the
 * cart sheet all cover this correctly with no change on their side.
 *
 * Rendered from HeaderBar rather than mounted separately, so the exam cookie
 * and session are resolved once for both navs — a second mount would repeat
 * HeaderBar's `/api/me/header` fetch on every page load.
 *
 * Being a child of AppHeader also means it is absent exactly where it should
 * be: the mock runner, the print pages, /login, /signup and /welcome render no
 * AppHeader at all, so none of them needs a special case here.
 */
const ICONS: Record<MobileTabId, typeof Compass> = {
  bank: Compass,
  notes: NotebookPen,
  mock: Timer,
  board: Library,
  fix: Target,
  homework: Flame,
};

export default function MobileTabBar({ nav, fifth, onBankTap }: { nav: ExamNav; fifth: FifthTab; onBankTap?: () => void }) {
  const pathname = usePublicPathname();
  const active = getActiveTab(pathname);
  const tabs = resolveMobileTabs(nav, fifth);

  return (
    <nav
      id="mobile-tab-bar"
      aria-label="Primary"
      // The inset keeps the tabs clear of the iOS home indicator; the bar's
      // own background extends underneath it so the strip isn't transparent.
      style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
      className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-5 border-t bg-background sm:hidden"
    >
      {tabs.map(({ id, label, href }) => {
        const Icon = ICONS[id];
        const isActive = isMobileTabActive(id, active);
        // Every tab but Fix is fetched on touch: PYQs since 2026-11-28 (a live
        // /browse render), the rest since 2026-12-14 (owner), because on AWS a
        // prefetch of even a cached tab page reaches the server, ~97K calls a
        // day against ~16K page views (tests/browse-quiet-links). Fix never
        // prefetches at all.
        const TabLink = id === "fix" ? Link : QuietLink;
        return (
          <TabLink
            key={id}
            href={href}
            // /drill is built fresh per student: never preload it from every page.
            prefetch={id === "fix" ? false : undefined}
            aria-current={isActive ? "page" : undefined}
            onClick={id === "bank" ? onBankTap : undefined}
            className={
              // 56px tall — comfortably past the 44px minimum touch target,
              // and at 360px each tab gets 72px of width.
              "relative flex h-14 flex-col items-center justify-center gap-0.5 text-[10px] leading-none transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring " +
              (isActive
                ? "font-bold text-brand-accent"
                : "font-medium text-muted-foreground active:bg-accent")
            }
          >
            {/* The selected tab carries three marks, not just a colour: a bar
                on the top edge, a pill behind the icon and a bold label.
                Colour alone was too hard to read (owner, 2026-10-15). */}
            {isActive && (
              <span
                aria-hidden
                className="absolute inset-x-3 top-0 h-[3px] rounded-b-full bg-brand-accent"
              />
            )}
            <span
              className={
                "flex h-7 w-12 items-center justify-center rounded-full " +
                (isActive ? "bg-brand-accent/15" : "")
              }
            >
              <Icon className="h-5 w-5 shrink-0" aria-hidden />
            </span>
            <span>{label}</span>
          </TabLink>
        );
      })}
    </nav>
  );
}
