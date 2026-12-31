import Link from "next/link";
import { redirect } from "next/navigation";
import AppHeader from "@/components/AppHeader";
import BackToDashboard from "@/app/dashboard/BackToDashboard";
import { getSessionSuperadmin } from "@/lib/auth";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";

export const dynamic = "force-dynamic";
export const metadata = { title: "V+ students" };

/** Who has V+ (0402). Superadmin only: read with the service role, across every organisation. */
export default async function PlusMembersPage() {
  if (!(await getSessionSuperadmin())) redirect("/dashboard");
  const admin = createSupabaseAdminClient();
  const { data, error } = await admin.from("v_plus_members").select("user_id, subjects, active, created_at").order("created_at").limit(200);
  const rows = (data ?? []) as { user_id: string; subjects: string[]; active: boolean }[];
  const users = await Promise.all(rows.map((r) => admin.auth.admin.getUserById(r.user_id)));
  return (
    <>
      <AppHeader />
      <main className="mx-auto max-w-3xl space-y-6 p-8">
        <BackToDashboard />
        <h1 className="text-xl font-semibold">V+ students</h1>
        {error && <p className="text-sm">The V+ tables could not be read: {error.message}</p>}
        <ul className="divide-y rounded-2xl border bg-card px-4">
          {rows.map((r, i) => {
            const u = users[i].data.user;
            return (
              <li key={r.user_id} className="flex items-center justify-between gap-3 py-3 text-sm">
                <span>
                  <Link href={`/dashboard/plus/${r.user_id}`} prefetch={false} className="font-medium text-brand-accent underline-offset-4 hover:underline">
                    {(u?.user_metadata?.full_name as string | undefined) ?? u?.email ?? r.user_id}
                  </Link>
                  <span className="block text-muted-foreground">{r.subjects.join(", ")}</span>
                </span>
                <span className="text-muted-foreground">{r.active ? "On" : "Off"}</span>
              </li>
            );
          })}
          {rows.length === 0 && <li className="py-3 text-sm text-muted-foreground">Nobody has V+ yet.</li>}
        </ul>
      </main>
    </>
  );
}
