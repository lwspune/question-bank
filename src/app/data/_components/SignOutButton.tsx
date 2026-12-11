"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { LogOut } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { createSupabaseBrowserClient } from "@/lib/supabase/client";

export default function SignOutButton() {
  const router = useRouter();
  const [busy, setBusy] = useState(false);

  async function onSignOut() {
    setBusy(true);
    try {
      await createSupabaseBrowserClient().auth.signOut();
      toast.success("Signed out");
      // The refresh makes the server render without the old session.
      router.replace("/login");
      router.refresh();
    } catch (err) {
      setBusy(false);
      toast.error(err instanceof Error ? err.message : "Sign-out failed");
    }
  }

  return (
    <Button variant="ghost" size="sm" onClick={onSignOut} disabled={busy}>
      <LogOut className="mr-1.5 h-4 w-4" aria-hidden />
      Sign out
    </Button>
  );
}
