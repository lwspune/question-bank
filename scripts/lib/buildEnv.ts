/**
 * The AWS build's settings, picked from GitHub secrets (passed to the step as environment
 * variables of the same name). Replaced `vercel pull` + fill-vercel-env on 2026-12-21, when
 * Vercel was retired. Spec: tests/build-env.test.ts. The caller prints names only, never values.
 *
 * The server's runtime-only secrets (webhooks, Anthropic, ...) are NOT here: the deploy step in
 * aws-prod.yml adds them to the server's settings, so the build never sees them.
 */
export const BUILD_SETTINGS = {
  /** A deploy without any of these is broken, so the step fails before the build starts. */
  required: [
    "EMAIL_FROM",
    "NEXT_PUBLIC_CLARITY_PROJECT_ID",
    "NEXT_PUBLIC_GOOGLE_CLIENT_ID",
    "NEXT_PUBLIC_PADDLE_CLIENT_TOKEN",
    "NEXT_PUBLIC_SUPABASE_ANON_KEY",
    "NEXT_PUBLIC_SUPABASE_URL",
    "PADDLE_API_KEY",
    "RAZORPAY_KEY_ID",
    "RAZORPAY_KEY_SECRET",
    "RESEND_API_KEY",
    "SUPABASE_SERVICE_ROLE_KEY",
    "VAPID_PUBLIC_KEY",
  ],
  /** Switches: absent means off. */
  optional: ["NEXT_PUBLIC_FUNNEL_ANALYTICS"],
} as const;

export type BuildSettings = { env: Record<string, string>; missing: string[] };

export function pickBuildSettings(source: Record<string, string | undefined>): BuildSettings {
  const out: BuildSettings = { env: {}, missing: [] };
  const has = (n: string) => typeof source[n] === "string" && source[n]!.trim() !== "";
  for (const n of BUILD_SETTINGS.required) {
    if (has(n)) out.env[n] = source[n]!;
    else out.missing.push(n);
  }
  for (const n of BUILD_SETTINGS.optional) if (has(n)) out.env[n] = source[n]!;
  return out;
}
