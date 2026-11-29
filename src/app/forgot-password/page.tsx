"use client";

/**
 * /forgot-password (2026-11-29): set a new password with a code sent by email.
 *
 * Before this there was no way back for an email student who forgot their
 * password. Two steps on one page: the email, then the code and the new
 * password. A code rather than a link, for the reasons in
 * lib/auth/emailCode.ts (the stock link is filed as phishing by Gmail, and a
 * code works when the email is opened on another device). The page never says
 * whether an address has an account: Supabase answers the same either way.
 */
import { Suspense, useEffect, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Eye, EyeOff, KeyRound } from "lucide-react";
import { toast } from "sonner";
import { AUTH_INPUT_CLASS, AUTH_SUBMIT_CLASS, AuthBrandPanel, AuthCard, AuthLogo } from "@/components/auth/AuthLayout";
import { createSupabaseBrowserClient } from "@/lib/supabase/client";
import { isValidEmail } from "@/lib/auth/credentials";
import {
  CODE_LENGTH,
  RESEND_WAIT_SECONDS,
  cleanCode,
  resetPasswordWithCode,
  sendResetCode,
  validateReset,
} from "@/lib/auth/emailCode";
import { safeNextPath, signedInHome, withNext, needsFullLoad } from "@/lib/auth/redirect";
import { readOwnRole } from "@/components/auth/useGoogleOneTap";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";

export default function ForgotPasswordPage() {
  return (
    <main className="grid min-h-screen md:grid-cols-2">
      {/* useSearchParams (reading `?next=`) must sit inside Suspense. */}
      <Suspense fallback={<section className="px-6 py-16" />}>
        <ResetSection />
      </Suspense>
      <AuthBrandPanel
        heading={
          <>
            Back in
            <br />
            two minutes.
          </>
        }
        body="Your saved questions, mock attempts and notes progress stay right where you left them."
        footer="Built on real previous year questions."
      />
    </main>
  );
}

function ResetSection() {
  const router = useRouter();
  const asked = safeNextPath(useSearchParams().get("next"), "");
  const next = asked === "" ? null : asked;
  const [step, setStep] = useState<"email" | "code">("email");
  const [email, setEmail] = useState("");
  const [code, setCode] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [wait, setWait] = useState(0);
  useEffect(() => {
    if (wait <= 0) return;
    const t = setTimeout(() => setWait((w) => w - 1), 1000);
    return () => clearTimeout(t);
  }, [wait]);

  async function sendCode(): Promise<boolean> {
    const result = await sendResetCode(createSupabaseBrowserClient(), email);
    if (!result.ok) {
      setError(result.message);
      toast.error(result.message);
      return false;
    }
    setWait(RESEND_WAIT_SECONDS);
    toast.success("If that email has an account, a code is on its way.");
    return true;
  }

  async function onSendCode(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);
    if (!isValidEmail(email.trim())) {
      setError("Enter a valid email address.");
      return;
    }
    setBusy(true);
    if (await sendCode()) setStep("code");
    setBusy(false);
  }

  async function onReset(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);
    const v = validateReset({ code, password, confirm });
    if (!v.ok) {
      setError(v.message);
      return;
    }
    setBusy(true);
    const supabase = createSupabaseBrowserClient();
    const result = await resetPasswordWithCode(supabase, { email, code, password });
    if (!result.ok) {
      setError(result.message);
      toast.error(result.message);
      setBusy(false);
      return;
    }
    toast.success("Password changed. You're signed in.");
    const { data } = await supabase.auth.getUser();
    const role = next || !data.user ? null : await readOwnRole(data.user.id).catch(() => null);
    const destination = next ?? signedInHome(role);
    if (needsFullLoad(destination)) {
      window.location.assign(destination);
      return;
    }
    router.replace(destination);
    router.refresh();
  }

  return (
    <section className="flex items-center justify-center px-6 py-16">
      <div className="w-full max-w-sm">
        <AuthLogo />
        <AuthCard>
          {step === "email" ? (
            <>
              <header className="mb-6">
                <h1 className="text-2xl font-semibold tracking-tight">Forgot your password?</h1>
                <p className="mt-1 text-sm text-muted-foreground">
                  Enter your account&apos;s email. We&apos;ll send a {CODE_LENGTH}-digit code to set a new password.
                </p>
              </header>
              <form onSubmit={onSendCode} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="email">Email</Label>
                  <Input
                    id="email"
                    type="email"
                    required
                    autoComplete="email"
                    placeholder="you@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    disabled={busy}
                    className={AUTH_INPUT_CLASS}
                  />
                </div>
                {error && (
                  <p className="text-sm text-destructive" role="alert">
                    {error}
                  </p>
                )}
                <Button type="submit" className={AUTH_SUBMIT_CLASS} disabled={busy || !email}>
                  {busy ? "Sending…" : "Send code"}
                </Button>
              </form>
              <p className="mt-6 text-sm text-muted-foreground">
                Signed up with Google? You don&apos;t need a password: use Continue with Google on the{" "}
                <Link
                  href={withNext("/login", next)}
                  className="font-medium text-foreground underline-offset-4 hover:underline"
                >
                  sign-in page
                </Link>
                .
              </p>
            </>
          ) : (
            <>
              <KeyRound className="mb-4 h-8 w-8 text-primary" aria-hidden />
              <header className="mb-6">
                <h1 className="text-2xl font-semibold tracking-tight">Set a new password</h1>
                <p className="mt-1 text-sm text-muted-foreground">
                  If <span className="font-medium text-foreground">{email.trim()}</span> has an account, we sent it a{" "}
                  {CODE_LENGTH}-digit code. Look in Spam or Promotions too.
                </p>
              </header>
              <form onSubmit={onReset} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="reset-code">Code</Label>
                  <Input
                    id="reset-code"
                    inputMode="numeric"
                    autoComplete="one-time-code"
                    autoFocus
                    placeholder={"0".repeat(CODE_LENGTH)}
                    value={code}
                    onChange={(e) => setCode(cleanCode(e.target.value))}
                    disabled={busy}
                    className={cn(AUTH_INPUT_CLASS, "text-center text-lg tracking-[0.4em]")}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="new-password">New password</Label>
                  <div className="relative">
                    <Input
                      id="new-password"
                      type={showPassword ? "text" : "password"}
                      required
                      autoComplete="new-password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      disabled={busy}
                      className={cn(AUTH_INPUT_CLASS, "pr-10")}
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword((v) => !v)}
                      aria-label={showPassword ? "Hide password" : "Show password"}
                      className={cn(
                        "absolute inset-y-0 right-0 flex w-10 items-center justify-center text-muted-foreground transition-colors hover:text-foreground",
                        busy && "pointer-events-none opacity-50",
                      )}
                      tabIndex={-1}
                    >
                      {showPassword ? (
                        <EyeOff className="h-4 w-4" aria-hidden />
                      ) : (
                        <Eye className="h-4 w-4" aria-hidden />
                      )}
                    </button>
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="confirm-password">Type it again</Label>
                  <Input
                    id="confirm-password"
                    type={showPassword ? "text" : "password"}
                    required
                    autoComplete="new-password"
                    value={confirm}
                    onChange={(e) => setConfirm(e.target.value)}
                    disabled={busy}
                    className={AUTH_INPUT_CLASS}
                  />
                </div>
                {error && (
                  <p className="text-sm text-destructive" role="alert">
                    {error}
                  </p>
                )}
                <Button type="submit" className={AUTH_SUBMIT_CLASS} disabled={busy || !code || !password || !confirm}>
                  {busy ? "Saving…" : "Save new password"}
                </Button>
              </form>
              <div className="mt-4 flex flex-wrap items-center justify-between gap-2 text-sm">
                <Button
                  type="button"
                  variant="link"
                  className="h-auto px-0"
                  disabled={wait > 0 || busy}
                  onClick={() => {
                    setError(null);
                    void sendCode();
                  }}
                >
                  {wait > 0 ? `Send again in ${wait}s` : "Send again"}
                </Button>
                <Button
                  type="button"
                  variant="link"
                  className="h-auto px-0 text-muted-foreground"
                  onClick={() => {
                    setStep("email");
                    setCode("");
                    setError(null);
                  }}
                >
                  Wrong email? Change it
                </Button>
              </div>
            </>
          )}
        </AuthCard>
      </div>
    </section>
  );
}
