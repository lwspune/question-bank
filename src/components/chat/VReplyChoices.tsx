"use client";

/** The student's choices, on their side of V's chat (lib/chat/replyChoices): outlined until tapped, then their blue message. */
import type { ReactNode } from "react";
import { MESSAGE_IN, REPLY_CHOICE } from "./chatStyles";

export type ReplyChoice = { key: string; text: ReactNode; onTap: () => void; disabled?: boolean; aria?: string };

export default function VReplyChoices({ label, choices, children }: { label: string; choices: ReplyChoice[]; /** A quiet link under them, such as Forget this. */ children?: ReactNode }) {
  return (
    <div role="group" aria-label={label} className={`mt-2 flex flex-col items-end gap-2 ${MESSAGE_IN}`}>
      {choices.map((c) => (
        <button key={c.key} type="button" onClick={c.onTap} disabled={c.disabled} aria-label={c.aria} className={REPLY_CHOICE}>
          {c.text}
        </button>
      ))}
      {children}
    </div>
  );
}
