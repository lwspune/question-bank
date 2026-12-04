"use client";

import TrapLine from "./TrapLine";
import { useTrap } from "./trapStore";

/** The common trap under a bank answer, when the practice route named one. */
export default function BankTrapLine({ questionId }: { questionId: string }) {
  const label = useTrap(questionId);
  return label ? <TrapLine label={label} /> : null;
}
