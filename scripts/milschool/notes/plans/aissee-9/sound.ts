/**
 * Reshape plan: AISSEE Class 9 "Sound" (8 q, 2020, 2021, 2022, 2024, 2025, 2026). Every key re-solved and agreed.
 * One page: how sound travels, the hearing range and noise, and frequency, amplitude, loudness and pitch.
 */
import type { ReshapePlan } from "../../../reshape";

const T = { vibration: "Vibration, Loudness and Pitch" } as const;

const plan: ReshapePlan = {
  exam: "aissee-9",
  subject: "General Science",
  chapter: "Sound",
  order: [T.vibration],
  byPrefix: {
    [T.vibration]: ["83ba2de3", "b5278b8e", "dbdb78f4", "a07dc05a", "af0559a2", "5683e882", "4ece4fe4", "3c60969b"],
  },
  expected: { [T.vibration]: 8 },
  total: 8,
};

export default plan;
