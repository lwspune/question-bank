import { useEffect, useState, type RefObject } from "react";
import { PRESENT_SIZE_KEY, readPresentSize, stepPresentSize } from "@/lib/present/textSize";

/** The board's text size (kept per browser) and full screen, shared by the projector and the class deck. */
export function useBoardControls(rootRef: RefObject<HTMLElement>) {
  const [sizePx, setSizePx] = useState(() => readPresentSize(null));
  const [isFullscreen, setIsFullscreen] = useState(false);

  // Restore the persisted size after mount. Read here rather than in the
  // initialiser so the first client render matches the server HTML.
  useEffect(() => {
    try {
      setSizePx(readPresentSize(localStorage.getItem(PRESENT_SIZE_KEY)));
    } catch {
      /* private mode / storage disabled — the default is fine */
    }
  }, []);

  function resize(direction: 1 | -1) {
    setSizePx((px) => {
      const next = stepPresentSize(px, direction);
      try {
        localStorage.setItem(PRESENT_SIZE_KEY, String(next));
      } catch {
        /* not persisting is not a reason to refuse the resize */
      }
      return next;
    });
  }

  useEffect(() => {
    const onChange = () => setIsFullscreen(!!document.fullscreenElement);
    document.addEventListener("fullscreenchange", onChange);
    return () => {
      document.removeEventListener("fullscreenchange", onChange);
      // Leaving the overlay while still fullscreen would strand the whole
      // browser there, with the page behind it and no obvious way back.
      if (document.fullscreenElement) void document.exitFullscreen().catch(() => {});
    };
  }, []);

  async function toggleFullscreen() {
    try {
      if (document.fullscreenElement) {
        await document.exitFullscreen();
      } else {
        await rootRef.current?.requestFullscreen?.();
      }
    } catch {
      // iOS Safari refuses requestFullscreen on a non-video element. The
      // overlay already fills the viewport, so this is a bonus, not a
      // requirement — swallow it rather than show an error on a projector.
    }
  }

  return { sizePx, resize, isFullscreen, toggleFullscreen };
}
