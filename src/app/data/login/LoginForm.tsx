"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Eye, EyeOff } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { createSupabaseBrowserClient } from "@/lib/supabase/client";
import { isValidEmail } from "@/lib/auth/credentials";

export default function LoginForm({ signedInAs }: { signedInAs: string | null }) {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [show, setShow] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);
    if (!isValidEmail(email.trim())) {
      setError("Enter a valid email address.");
      return;
    }
    setBusy(true);
    const { error: signInError } = await createSupabaseBrowserClient().auth.signInWithPassword({
      email: email.trim(),
      password,
    });
    if (signInError) {
      const message =
        signInError.code === "invalid_credentials"
          ? "That email and password do not match."
          : "Sign-in failed. Try again, or write to hello@pyqvault.com.";
      setBusy(false);
      setError(message);
      toast.error(message);
      return;
    }
    // The refresh makes the server render the portal with the new session.
    router.replace("/");
    router.refresh();
  }

  return (
    <div className="rounded-lg border bg-card p-6">
      <h1 className="text-xl font-semibold tracking-tight">Sign in</h1>
      <p className="mt-1 text-sm text-muted-foreground">
        Use the email and password we sent your company.
      </p>
      {signedInAs ? (
        <p role="status" className="mt-4 rounded-md border bg-muted p-3 text-sm">
          You are signed in as {signedInAs}, which has no data access. Sign in with your company&apos;s account instead.
        </p>
      ) : null}
      <form onSubmit={onSubmit} className="mt-5 space-y-4" noValidate>
        <div>
          <Label htmlFor="email">Email</Label>
          <Input id="email" type="email" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} className="mt-1" required />
        </div>
        <div>
          <Label htmlFor="password">Password</Label>
          <div className="relative mt-1">
            <Input
              id="password"
              type={show ? "text" : "password"}
              autoComplete="current-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="pr-10"
              required
            />
            <button
              type="button"
              onClick={() => setShow((s) => !s)}
              className="absolute inset-y-0 right-0 flex w-10 items-center justify-center rounded-md text-muted-foreground hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              aria-label={show ? "Hide password" : "Show password"}
            >
              {show ? <EyeOff className="h-4 w-4" aria-hidden /> : <Eye className="h-4 w-4" aria-hidden />}
            </button>
          </div>
        </div>
        {error ? <p role="alert" className="text-sm text-destructive">{error}</p> : null}
        <Button type="submit" className="w-full" disabled={busy}>
          {busy ? "Signing in..." : "Sign in"}
        </Button>
      </form>
      <p className="mt-5 text-sm text-muted-foreground">
        Forgot the password, or need a login for a colleague? Write to{" "}
        <a className="text-brand-accent underline" href="mailto:hello@pyqvault.com">hello@pyqvault.com</a>.
      </p>
    </div>
  );
}
