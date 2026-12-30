import type { Job, Raw } from "../api";

export type ProviderName = "anthropic" | "openai" | "deepseek" | "session";

/** What every request of a run is sent with. effort null = the field is left out. */
export type Settings = { model: string; effort: string | null; maxTokens: number };

export interface Provider {
  name: ProviderName;
  label: string;
  /** The .env.local key it needs. */
  keyEnv: string;
  /** Null when model names move too fast to keep here: --model is then required. */
  defaultModel: string | null;
  defaultEffort: string | null;
  defaultMaxTokens: number;
  /** The batch service's discount (0.5 = half price), or null when there is none and every sheet goes one at a time. */
  batchDiscount: number | null;
  /** Writing to the cache costs extra (Claude's 1-hour cache: 2x), so --dry prices the first sheet of a class higher. */
  writesCache: boolean;
  /** One request, answered now. */
  send(job: Job, s: Settings): Promise<Raw>;
  /** Batch service: send every job, return the batch's id. */
  submit?(jobs: Job[], s: Settings): Promise<string>;
  poll?(ref: string): Promise<{ done: boolean; progress: string }>;
  results?(ref: string): Promise<Raw[]>;
}
