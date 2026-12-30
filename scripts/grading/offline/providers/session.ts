import type { Provider } from "./types";

/**
 * Not an API: the marks are written by hand in a Claude session (--session).
 * It stands where a provider would, so a test remembers who graded it and is
 * never mixed with an API grader, and it can send nothing.
 */
export const session: Provider = {
  name: "session",
  label: "Marked in a session (no API, no cost)",
  keyEnv: "",
  defaultModel: "in session",
  defaultEffort: null,
  defaultMaxTokens: 32_000,
  batchDiscount: null,
  writesCache: false,
  send: async () => {
    throw new Error("This test is marked in a session: no API is called. Run it with --session.");
  },
};
