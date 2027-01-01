"use client";

/**
 * The exam rooms bubble, bottom LEFT (owner, 2026-11-25; V keeps the right).
 * Signed-in visitors only. The button is all every page carries: the window is
 * its own chunk, loaded on the first touch. The unread count and whether the
 * button is hidden come from one GET /api/rooms a visit, shared through
 * lib/rooms/store with the account menu's Exam rooms entry and the Account card.
 *
 * Circles not joined (owner, 2026-11-27): the badge also counts each circle of
 * the student's exams not joined that has today's question, until the bubble
 * is opened that day (lib/rooms/alert bubbleCount).
 *
 * Hidden for focused study (migration 0290): the button stays away until the
 * time on the account passes (it comes back by itself on an open page) or the
 * student turns it back on; the account menu still opens the rooms meanwhile.
 */
import { Suspense, lazy, useEffect, useState } from "react";
import { MessagesSquare } from "lucide-react";
import { toast } from "sonner";
import { usePublicPathname } from "@/lib/nav/usePublicPathname";
import { useCart } from "@/lib/cart/CartProvider";
import { vPlacement } from "@/lib/chat/placement";
import { hasAuthCookie } from "@/lib/viewer/useViewerSession";
import { badgeCacheFresh } from "@/lib/rooms/poll";
import { badgeText } from "@/lib/rooms/list";
import { bubbleCount } from "@/lib/rooms/alert";
import { buttonHidden, hiddenToast, hideUntilFor, msUntilShown, type HideMode } from "@/lib/rooms/button";
import { fetchRooms, setRoomsButton } from "@/lib/rooms/client";
import { OPEN_ROOMS_EVENT, markCirclesSeen, readRoomsState, saveRoomsState, useRoomsState } from "@/lib/rooms/store";
import { useLauncherTucked } from "@/components/chat/useLauncherTucked";

const loadWindow = () => import("./RoomsWindow");
const IST_DAY = new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Kolkata" });
const istToday = () => IST_DAY.format(new Date());
const RoomsWindow = lazy(loadWindow);

export default function RoomsLauncher() {
  const pathname = usePublicPathname();
  const placement = vPlacement(pathname, useCart());
  const state = useRoomsState();
  const [signedIn, setSignedIn] = useState(false);
  const [open, setOpen] = useState(false);
  const [, setTick] = useState(0);
  const [tucked] = useLauncherTucked(open);

  useEffect(() => {
    if (!hasAuthCookie()) return;
    setSignedIn(true);
    const cached = readRoomsState();
    if (!cached || !badgeCacheFresh(cached.at, Date.now())) {
      fetchRooms()
        .then((r) => saveRoomsState({ unread: r.unread, waiting: r.waiting, hiddenUntil: r.hiddenUntil }))
        .catch(() => {
          // The badge is a hint; the window shows the real list.
        });
    }
    function onOpen() {
      void loadWindow();
      markCirclesSeen(istToday());
      setOpen(true);
    }
    window.addEventListener(OPEN_ROOMS_EVENT, onOpen);
    return () => window.removeEventListener(OPEN_ROOMS_EVENT, onOpen);
  }, []);

  // A 2-hour hide ends by itself on an open page.
  const hiddenUntil = state?.hiddenUntil ?? null;
  useEffect(() => {
    const ms = msUntilShown(hiddenUntil, Date.now());
    if (ms === null) return;
    const t = setTimeout(() => setTick((n) => n + 1), Math.min(ms + 500, 2 ** 31 - 1));
    return () => clearTimeout(t);
  }, [hiddenUntil]);

  // Hides at once and saves in the background: on a slow network the save took
  // 2 s in testing, and the button must not linger after the student chose.
  // A failed save brings the button back with an error.
  async function hide(mode: Exclude<HideMode, "show">) {
    const before = readRoomsState()?.hiddenUntil ?? null;
    const until = hideUntilFor(mode, Date.now());
    saveRoomsState({ hiddenUntil: until });
    setOpen(false);
    toast(hiddenToast(until ?? ""), {
      action: {
        label: "Undo",
        onClick: () => {
          saveRoomsState({ hiddenUntil: null });
          setRoomsButton("show").catch(() => {
            saveRoomsState({ hiddenUntil: until });
            toast.error("Could not show it again. Use the account menu.");
          });
        },
      },
    });
    try {
      const r = await setRoomsButton(mode);
      saveRoomsState({ hiddenUntil: r.hiddenUntil });
    } catch (e) {
      saveRoomsState({ hiddenUntil: before });
      toast.error(e instanceof Error ? `Could not hide the button: ${e.message}` : "Could not hide the button.");
    }
  }

  if (!signedIn || placement.hidden || placement.noButton) return null;

  const hidden = buttonHidden(hiddenUntil, Date.now());
  const unread = state?.unread ?? 0;
  const count = bubbleCount({ unread, waiting: state?.waiting ?? 0, seenDay: state?.seenDay ?? null, today: istToday() });
  const badge = badgeText(count);
  const label =
    count === 0 ? "Exam circles" : unread > 0 ? `Exam circles, ${unread} unread` : "Exam circles, today's question is up";

  if (hidden && !open) return null;

  return (
    <div className="rooms-launcher chat-launcher-offset fixed left-4 z-50 print:hidden">
      {open && (
        <Suspense fallback={null}>
          <RoomsWindow
            onClose={() => setOpen(false)}
            onCounts={(c) => saveRoomsState(c)}
            onHide={hide}
          />
        </Suspense>
      )}
      {!hidden && (
        <button
          type="button"
          onClick={() => {
            markCirclesSeen(istToday());
            setOpen(true);
          }}
          onPointerEnter={() => void loadWindow()}
          onTouchStart={() => void loadWindow()}
          onFocus={() => void loadWindow()}
          aria-label={label}
          aria-expanded={open}
          title="Exam circles"
          tabIndex={tucked ? -1 : undefined}
          className={`relative ${open ? "hidden" : "flex"} h-11 w-11 items-center justify-center rounded-full bg-background text-foreground shadow-lg transition-[transform,opacity] duration-200 hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 motion-reduce:transition-none sm:h-14 sm:w-14 ${
            tucked ? "pointer-events-none translate-y-[160%] opacity-0" : ""
          }`}
        >
          <MessagesSquare className="h-5 w-5 sm:h-6 sm:w-6" aria-hidden />
          {badge && (
            <span
              aria-hidden
              className="absolute -right-1 -top-1 inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-red-600 px-1 text-[11px] font-semibold leading-none text-white ring-2 ring-background"
            >
              {badge}
            </span>
          )}
        </button>
      )}
    </div>
  );
}
