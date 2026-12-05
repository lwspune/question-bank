"use client";

import { Suspense, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Eye, EyeOff } from "lucide-react";
import {
  AUTH_INPUT_CLASS,
  AUTH_SUBMIT_CLASS,
  AuthBrandPanel,
  AuthCard,
  AuthLogo,
} from "@/components/auth/AuthLayout";
import { createSupabaseBrowserClient } from "@/lib/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import GoogleAuthButton from "@/components/auth/GoogleAuthButton";
import { safeNextPath, signedInHome, withNext, needsFullLoad } from "@/lib/auth/redirect";
import { signInErrorMessage } from "@/lib/auth/credentials";
import { cn } from "@/lib/utils";
import { sendSignupCode } from "@/lib/auth/emailCode";
import EmailCodeForm from "@/components/auth/EmailCodeForm";
import { toast } from "sonner";
import { readOwnRole } from "@/components/auth/useGoogleOneTap";
import { useTeacherSite } from "@/lib/sites/useTeacherSite";
import { teacherAuthNext } from "@/lib/sites/teacher";

export default function LoginPage() {
  return (
    <main className="grid min-h-screen md:grid-cols-2">
      {/* useSearchParams (reading `?next=`) must sit inside Suspense. */}
      <Suspense fallback={<section className="px-6 py-16" />}>
        <LoginSection />
      </Suspense>
      <BrandPanel />
    </main>
  );
}

function LoginSection() {
  const router = useRouter();
  const searchParams = useSearchParams();
  // Where to land after login: a validated `?next=` (used by the sign-up gates
  // to return the student to the page they came from), else null, which sends
  // the person straight to their own home by role (signedInHome) instead of
  // through /dashboard.
  const asked = safeNextPath(searchParams.get("next"), "");
  // On the teacher site every sign-in passes its /welcome, which records the
  // teacher account (TEACHER_SITE_SPEC.md); the host is known after mount.
  const teacherSite = useTeacherSite();
  const next = teacherSite ? teacherAuthNext(asked || null) : asked === "" ? null : asked;
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  // An email account that never typed its sign-up code (2026-11-29): a fresh
  // code is sent and the code step shown here, so the student is not stuck.
  const [needsCode, setNeedsCode] = useState(false);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitting(true);
    setError(null);

    const supabase = createSupabaseBrowserClient();
    const { data: signedIn, error: signInError } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (signInError) {
      if (signInError.code === "email_not_confirmed") {
        const sent = await sendSignupCode(supabase, email);
        // A refused resend (sent too recently) still leaves the earlier code valid.
        if (!sent.ok) toast.error(sent.message);
        setNeedsCode(true);
        setSubmitting(false);
        return;
      }
      setError(signInErrorMessage(signInError));
      setSubmitting(false);
      return;
    }
    await goHome(signedIn.user.id);
  }

  async function goHome(userId: string) {
    const role = next ? null : await readOwnRole(userId).catch(() => null);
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
          {needsCode ? (
            <EmailCodeForm
              email={email.trim()}
              onVerified={() => {
                // A just-confirmed account is new: one-time intent capture first (/welcome self-guards).
                router.replace(`/welcome?next=${encodeURIComponent(next ?? signedInHome(null))}`);
                router.refresh();
              }}
              onChangeEmail={() => setNeedsCode(false)}
              changeEmailLabel="Back to sign in"
            />
          ) : (
          <>
          <header className="mb-6">
            <h1 className="text-2xl font-semibold tracking-tight">Sign in</h1>
            <p className="mt-1 text-sm text-muted-foreground">
              Enter your email and password.
            </p>
          </header>

          <GoogleAuthButton next={next} />

          <div className="my-5 flex items-center gap-3">
            <span className="h-px flex-1 bg-border" />
            <span className="text-xs uppercase tracking-wide text-muted-foreground">
              or
            </span>
            <span className="h-px flex-1 bg-border" />
          </div>

          <form onSubmit={onSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                required
                autoComplete="email"
                placeholder="you@school.edu"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                disabled={submitting}
                className={AUTH_INPUT_CLASS}
              />
            </div>
            <div className="space-y-2">
              <div className="flex items-baseline justify-between gap-2">
                <Label htmlFor="password">Password</Label>
                <Link
                  href={withNext("/forgot-password", next)}
                  className="rounded text-sm text-muted-foreground underline-offset-4 hover:text-foreground hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  Forgot password?
                </Link>
              </div>
              <div className="relative">
                <Input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  required
                  autoComplete="current-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  disabled={submitting}
                  className={cn(AUTH_INPUT_CLASS, "pr-10")}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((v) => !v)}
                  aria-label={
                    showPassword ? "Hide password" : "Show password"
                  }
                  className={cn(
                    "absolute inset-y-0 right-0 flex w-10 items-center justify-center text-muted-foreground transition-colors hover:text-foreground",
                    submitting && "pointer-events-none opacity-50"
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
            {error && (
              <p className="text-sm text-destructive" role="alert">
                {error}
              </p>
            )}
            <Button
              type="submit"
              className={AUTH_SUBMIT_CLASS}
              disabled={submitting || !email || !password}
            >
              {submitting ? "Signing in…" : "Sign in"}
            </Button>
          </form>

          <p className="mt-6 text-sm text-muted-foreground">
            Don&apos;t have an account?{" "}
            <Link
              href={withNext("/signup", next)}
              className="font-medium text-foreground underline-offset-4 hover:underline"
            >
              Sign up
            </Link>
          </p>
          </>
          )}
          </AuthCard>
        </div>
      </section>
  );
}

function BrandPanel() {
  const teacherSite = useTeacherSite();
  // The teacher site (TEACHER_SITE_SPEC.md): a teacher's words, no student pass.
  if (teacherSite) {
    return (
      <AuthBrandPanel
        heading={
          <>
            Real past-year questions.
            <br />
            Your own question paper.
          </>
        }
        body="Pick questions by exam, chapter, difficulty and year, and download the paper with its answer key. Your first paper is free."
        footer="PYQ Vault for teachers."
      />
    );
  }
  return (
    <>
        {/*
          AUDIENCE-NEUTRAL ON PURPOSE. This panel used to read "For coaching
          staff. … A focused tool for teachers." — copy from when the paper
          builder was the whole product. Every route into /login is now a
          STUDENT path (the header Sign in, the /notes paywall, the question and
          concept report dialogs, /pricing, and /signup's "Go to sign in"), and
          the accounts match: 124 of 131 are non-staff. It also promised a Word
          download that has been teacher-gated since 2026-07-18, so a returning
          student read a promise the product would refuse.

          Both audiences sign in here, so this names what an account restores
          for everyone first, then names the download and the pass that unlocks
          it (2026-10-01: the pass, not the role, since the Teacher Pass retired). Positioning follows the homepage hero — do not
          invent a third one here.
        */}
        <AuthBrandPanel
          heading={
            <>
              Pick up right where
              <br />
              you left off.
            </>
          }
          body="Your saved questions, mock attempts and notes progress, all waiting for you. With the Premium Pass you can also download question papers and answer keys as PDF files."
          footer="Built on real previous year questions."
        />
    </>
  );
}
