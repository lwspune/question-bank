"use client";

/**
 * Whether the questions below can have Step by step (lib/steps
 * stepsEligible): set by a board chapter or past-paper page from its exam and
 * subject, read by each BoardQuestionItem, so the flag does not travel through
 * every reader component. Absent = no (homework, mock papers).
 */
import { createContext, useContext, type ReactNode } from "react";

const StepsEligibleContext = createContext(false);

export function StepsEligibleProvider({
  value,
  children,
}: {
  value: boolean;
  children: ReactNode;
}) {
  return (
    <StepsEligibleContext.Provider value={value}>
      {children}
    </StepsEligibleContext.Provider>
  );
}

export function useStepsEligible(): boolean {
  return useContext(StepsEligibleContext);
}
