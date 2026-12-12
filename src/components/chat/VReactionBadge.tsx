import { isVReaction, vReactionView } from "@/lib/chat/reaction";

/**
 * V's emoji on the corner of a student's message (2026-12-12, migration 0350):
 * its reply to a bare "thanks" (🙏) or "ok" (👍). Sits on the bubble's bottom
 * left; the bubble is `relative` and its row leaves room below. Shared by the
 * chat window and /dashboard/chat. A stored value that is not one of the two
 * draws nothing (a device's saved chat may carry anything).
 */
export default function VReactionBadge({ reaction }: { reaction: unknown }) {
  if (!isVReaction(reaction)) return null;
  const { emoji, label } = vReactionView(reaction);
  return (
    <span
      role="status"
      className="absolute -bottom-3 left-2 inline-flex h-6 min-w-6 items-center justify-center rounded-full border border-border bg-card px-1 text-sm leading-none text-card-foreground shadow-sm motion-safe:animate-in motion-safe:fade-in motion-safe:zoom-in-50 motion-safe:duration-300"
    >
      <span aria-hidden>{emoji}</span>
      <span className="sr-only">V reacted: {label}</span>
    </span>
  );
}
