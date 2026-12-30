"use client";

import { COMEBACK_LATER_REPLY, COMEBACK_TRY_LABEL, comeBackText, type ComeBack } from "@/lib/chat/comeBack";
import VReplyChoices from "./VReplyChoices";
import { MESSAGE_IN, USER_BUBBLE, V_BUBBLE } from "./chatStyles";
import { VTurnHead } from "./VFace";

/**
 * V comes back (lib/chat/comeBack.ts, 2026-12-26), in V's window: shown in
 * place of the "Your day" card the first time V opens while today's offer
 * waits. The yes puts a question from the same topic in the chat; Not now
 * sets it aside for the day, and the day card shows.
 */
export default function VComeBackCard({
  offer,
  later = false,
  disabled,
  onTry,
  onLater,
}: {
  offer: ComeBack;
  /** Not now was said: the exchange stays, with V's short answer. */
  later?: boolean;
  disabled: boolean;
  onTry: () => void;
  onLater: () => void;
}) {
  return (
    <div className="mt-2 space-y-2">
      <div className={MESSAGE_IN}>
        <VTurnHead avatar="talk" />
        <div className={`${V_BUBBLE} w-fit max-w-full`}>{comeBackText(offer)}</div>
      </div>
      {later ? (
        <>
          <div className={`${USER_BUBBLE} ${MESSAGE_IN}`}>Not now</div>
          <div className={MESSAGE_IN}>
            <VTurnHead avatar="idle" />
            <div className={`${V_BUBBLE} w-fit max-w-full`}>{COMEBACK_LATER_REPLY}</div>
          </div>
        </>
      ) : (
        <VReplyChoices
          label="Try a question like it?"
          choices={[
            { key: "try", text: COMEBACK_TRY_LABEL, onTap: onTry, disabled },
            { key: "later", text: "Not now", onTap: onLater, disabled },
          ]}
        />
      )}
    </div>
  );
}
