import type { Metadata } from "next";
import { redirect } from "next/navigation";
import AppHeader from "@/components/AppHeader";
import { getSessionSuperadmin, getSessionUser } from "@/lib/auth";
import { isHash, pcNames } from "@/lib/videoComputers/pair";
import { readState } from "@/lib/videoComputers/server";
import AddComputer from "./AddComputer";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Add a computer", robots: { index: false, follow: false } };

/** The phone's side of /video-generation: the superadmin says yes to the computer whose code was scanned. */
export default async function AddComputerPage(props: { searchParams: Promise<{ c?: string | string[] }> }) {
  const { c } = await props.searchParams;
  const code = isHash(c) ? c : null;
  const admin = await getSessionSuperadmin();
  if (!admin && !(await getSessionUser())) redirect(`/login?next=${encodeURIComponent(`/video-generation/add?c=${code ?? ""}`)}`);

  let name = "";
  if (admin && code) {
    try {
      name = pcNames((await readState()).computers.map((x) => x.name), 1)[0];
    } catch (e) {
      console.error("video computers: naming the next one failed", e);
    }
  }
  return (
    <>
      <AppHeader />
      <main className="mx-auto max-w-md px-4 py-8 sm:px-6">
        {!admin ? (
          <p>This account cannot add computers.</p>
        ) : code ? (
          <AddComputer code={code} suggested={name} />
        ) : (
          <p>This code is not complete. Scan the one on the computer again.</p>
        )}
      </main>
    </>
  );
}
