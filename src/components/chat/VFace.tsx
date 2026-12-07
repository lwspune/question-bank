export type VAvatar = "idle" | "laugh" | "think" | "talk";

// Plain <img>, deliberately not next/image — this codebase keeps image
// optimization off Vercel's bill on purpose (see the Decisions log); these
// are already pre-sized+optimized static assets in /public/chat.
/** V's face beside a message. Shared by the chat window and /dashboard/chat. */
export default function VFace({ avatar, className }: { avatar: VAvatar; className?: string }) {
  return (
    <img
      src={`/chat/v-${avatar}.png`}
      alt=""
      aria-hidden
      className={className}
      loading="lazy"
    />
  );
}

/**
 * V's face ABOVE the first message of a V turn, with "V" beside it (owner,
 * 2026-12-07): the reply below then gets the chat's full width. Which message
 * opens a turn: lib/chat/turnFace.ts.
 */
export function VTurnHead({ avatar }: { avatar: VAvatar }) {
  return (
    <div className="mb-1 flex items-center gap-1.5">
      <VFace avatar={avatar} className="h-6 w-6 shrink-0 object-contain" />
      <span className="text-xs font-semibold text-muted-foreground">V</span>
    </div>
  );
}
