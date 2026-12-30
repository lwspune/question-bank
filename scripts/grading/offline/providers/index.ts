import { anthropic } from "./anthropic";
import { deepseek } from "./deepseek";
import { openai } from "./openai";
import { session } from "./session";
import type { Provider } from "./types";

export type { Provider, ProviderName, Settings } from "./types";

/** Anthropic first: the default. */
export const PROVIDERS: Provider[] = [anthropic, openai, deepseek];

export function providerFor(name: string): Provider {
  if (name === session.name) return session;
  const p = PROVIDERS.find((x) => x.name === name);
  if (!p) throw new Error(`Unknown provider "${name}": use one of ${PROVIDERS.map((x) => x.name).join(", ")}.`);
  return p;
}

type Grader = { provider: string; model: string };

/**
 * Whether a test may move to another provider or model. Null = yes, else why
 * not. A batch still running belongs to the old provider; and once a sheet is
 * graded the rest must be marked by the same model, or the whole test graded
 * again (--fresh), so no class is marked by two different graders.
 */
export function graderChange(was: Grader, wanted: Grader, s: { anyGraded: boolean; pending: boolean; freshAll: boolean; join?: boolean }): string | null {
  if (was.provider === wanted.provider && was.model === wanted.model) return null;
  const from = `${was.provider} ${was.model}`;
  if (s.pending) return `A batch is still running at ${from}. Run without --provider/--model to collect it first.`;
  // --session --join: a session marks the sheets still to grade against the same approved scheme.
  if (s.join && wanted.provider === "session") return null;
  if (s.anyGraded && !s.freshAll) {
    return `Sheets of this test were graded by ${from}. To switch to ${wanted.provider} ${wanted.model}, grade the whole test again with --fresh (or keep the old grader).`;
  }
  return null;
}
