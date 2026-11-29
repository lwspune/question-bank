"use client";

/**
 * "Enter the code we sent to <email>" (2026-11-29): the step that makes an
 * email account usable. Shown by /signup after the account is made, and by
 * /login when the account was never confirmed. The code itself is checked by
 * lib/auth/emailCode.ts; on success the browser holds a session and the
 * page decides where to go.
 */
import { useEffect, useState } from "react";
import { MailCheck } from "lucide-react";
import { toast } from "sonner";
import { createSupabaseBrowserClient } from "@/lib/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { AUTH_INPUT_CLASS, AUTH_SUBMIT_CLASS } from "@/components/auth/AuthLayout";
import {
  CODE_LENGTH,
  RESEND_WAIT_SECONDS,
  cleanCode,
  isCompleteCode,
  sendSignupCode,
  verifySignupCode,
} from "@/lib/auth/emailCode";

export default function EmailCodeForm({
  email,
  onVerified,
  onChangeEmail,
  changeEmailLabel = "Wrong email? Change it",
}: {
  email: string;
  onVerified: () => void;
  onChangeEmail: () => void;
  changeEmailLabel?: string;
}) {
  const [code, setCode] = useState("");
  const [checking, setChecking] = useState(false);
  const [error, setError] = useState<string | null>(null);
  // A code was just sent, so "Send again" waits as Supabase does.
  const [wait, setWait] = useState(RESEND_WAIT_SECONDS);

  useEffect(() => {
    if (wait <= 0) return;
    const t = setTimeout(() => setWait((w) => w - 1), 1000);
    return () => clearTimeout(t);
  }, [wait]);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!isCompleteCode(code)) {
      setError(`Enter the ${CODE_LENGTH}-digit code from the email.`);
      return;
    }
    setChecking(true);
    setError(null);
    const result = await verifySignupCode(createSupabaseBrowserClient(), email, code);
    if (!result.ok) {
      setError(result.message);
      toast.error(result.message);
      setChecking(false);
      return;
    }
    toast.success("Email confirmed. Welcome to PYQ Vault!");
    onVerified();
  }

  async function onResend() {
    setError(null);
    const result = await sendSignupCode(createSupabaseBrowserClient(), email);
    if (!result.ok) {
      setError(result.message);
      toast.error(result.message);
      return;
    }
    setWait(RESEND_WAIT_SECONDS);
    toast.success("We sent a new code.");
  }

  return (
    <div className="space-y-4">
      <MailCheck className="h-8 w-8 text-primary" aria-hidden />
      <header>
        <h1 className="text-2xl font-semibold tracking-tight">Check your email</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          We sent a {CODE_LENGTH}-digit code to <span className="font-medium text-foreground">{email}</span>. Type it
          here to finish.
        </p>
      </header>
      <form onSubmit={onSubmit} className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="email-code">Code</Label>
          <Input
            id="email-code"
            inputMode="numeric"
            autoComplete="one-time-code"
            autoFocus
            placeholder={"0".repeat(CODE_LENGTH)}
            value={code}
            onChange={(e) => setCode(cleanCode(e.target.value))}
            disabled={checking}
            aria-describedby="email-code-help"
            className={`${AUTH_INPUT_CLASS} text-center text-lg tracking-[0.4em]`}
          />
          <p id="email-code-help" className="text-xs text-muted-foreground">
            Can&apos;t find it? Look in Spam or Promotions. The code works for 1 hour.
          </p>
        </div>
        {error && (
          <p className="text-sm text-destructive" role="alert">
            {error}
          </p>
        )}
        <Button type="submit" className={AUTH_SUBMIT_CLASS} disabled={checking || code.length === 0}>
          {checking ? "Checking…" : "Confirm"}
        </Button>
      </form>
      <div className="flex flex-wrap items-center justify-between gap-2 text-sm">
        <Button type="button" variant="link" className="h-auto px-0" onClick={onResend} disabled={wait > 0}>
          {wait > 0 ? `Send again in ${wait}s` : "Send again"}
        </Button>
        <Button type="button" variant="link" className="h-auto px-0 text-muted-foreground" onClick={onChangeEmail}>
          {changeEmailLabel}
        </Button>
      </div>
    </div>
  );
}
