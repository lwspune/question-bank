"use client";

/**
 * Roster table + the invite box (migrations 0083/0084).
 *
 * The invite box takes a PASTED BLOCK rather than one address at a time,
 * because the real input is a class list out of a spreadsheet. Parsing is the
 * shared pure helper, so what the teacher is told here and what the server
 * writes can never disagree.
 */
import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { Copy, Mail, MessageCircle, UserMinus, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { RosterStudent } from "@/lib/batches/invitesAdmin";
import { formatJoinCode } from "@/lib/batches/joinCode";
import { joinHref, joinMessage } from "@/lib/batches/joinLink";
import { buildWhatsappHref } from "@/lib/mocks/share";
import StudentLoginsCard from "./StudentLoginsCard";

type PendingInvite = { id: string; email: string; expiresAt: string };

export default function RosterClient({
  batchId,
  batchName,
  orgName,
  joinCode,
  joinOpen,
  students,
  pendingInvites,
}: {
  batchId: string;
  batchName: string;
  orgName: string;
  joinCode: string | null;
  joinOpen: boolean;
  students: RosterStudent[];
  pendingInvites: PendingInvite[];
}) {
  const router = useRouter();
  const [emails, setEmails] = useState("");
  const [sending, setSending] = useState(false);
  const [busy, setBusy] = useState<string | null>(null);

  async function invite() {
    if (!emails.trim()) return;
    setSending(true);
    try {
      const res = await fetch("/api/batches/invite", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "invite", batchId, emails }),
      });
      const json = (await res.json().catch(() => ({}))) as {
        error?: string;
        invited?: number;
        alreadyEnrolled?: number;
        declined?: number;
        invalid?: string[];
        overflow?: number;
        emailFailures?: number;
      };
      if (!res.ok) {
        toast.error(json.error ?? "Could not send invitations.");
        if (json.invalid?.length) {
          toast.error(`Not valid email addresses: ${json.invalid.join(", ")}`);
        }
        return;
      }
      toast.success(
        json.invited === 0
          ? "No new invitations to send."
          : `${json.invited} invitation${json.invited === 1 ? "" : "s"} sent.`
      );
      // Every partial outcome is surfaced. A silent skip here reads to the
      // teacher as "all sent", and they would not chase the student.
      if (json.alreadyEnrolled) {
        toast.info(`${json.alreadyEnrolled} already in this batch — skipped.`);
      }
      if (json.declined) {
        toast.info(
          `${json.declined} previously declined — not re-invited. Share the join code with them instead.`
        );
      }
      if (json.invalid?.length) {
        toast.warning(`Skipped ${json.invalid.length} invalid: ${json.invalid.join(", ")}`);
      }
      if (json.overflow) {
        toast.warning(`${json.overflow} address(es) over the per-request limit were not invited.`);
      }
      if (json.emailFailures) {
        toast.warning(
          `${json.emailFailures} invitation email(s) failed to send — the invite still shows in the student's account.`
        );
      }
      setEmails("");
      router.refresh();
    } catch {
      toast.error("Network error. Please try again.");
    } finally {
      setSending(false);
    }
  }

  async function codeAction(body: Record<string, unknown>, okMsg: string) {
    setBusy("code");
    try {
      const res = await fetch("/api/batches/invite", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...body, batchId }),
      });
      const json = (await res.json().catch(() => ({}))) as { error?: string };
      if (!res.ok) {
        toast.error(json.error ?? "Something went wrong.");
        return;
      }
      toast.success(okMsg);
      router.refresh();
    } finally {
      setBusy(null);
    }
  }

  async function revoke(inviteId: string) {
    setBusy(inviteId);
    try {
      const res = await fetch("/api/batches/invite", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "revoke", batchId, inviteId }),
      });
      if (!res.ok) {
        toast.error("Could not revoke that invitation.");
        return;
      }
      toast.success("Invitation revoked.");
      router.refresh();
    } finally {
      setBusy(null);
    }
  }

  async function remove(userId: string, label: string) {
    if (!confirm(`Remove ${label} from this batch? They keep their account and their results.`)) {
      return;
    }
    setBusy(userId);
    try {
      const res = await fetch("/api/batches/remove", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ batchId, userId }),
      });
      if (!res.ok) {
        toast.error("Could not remove that student.");
        return;
      }
      toast.success(`${label} removed from this batch.`);
      router.refresh();
    } finally {
      setBusy(null);
    }
  }

  const link = joinCode && joinOpen ? joinHref(joinCode) : null;

  async function copyLink() {
    if (!link) return;
    try {
      await navigator.clipboard.writeText(link);
      toast.success("Link copied.");
    } catch {
      toast.error("Could not copy. Press and hold the link to copy it.");
    }
  }

  const studentsTable = students.length > 0 && (
      <section className="rounded-lg border bg-card">
        <h2 className="border-b px-4 py-3 text-base font-semibold">Students</h2>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[420px] text-sm">
              <thead className="bg-muted/50 text-xs uppercase tracking-wide text-muted-foreground">
                <tr>
                  <th scope="col" className="px-4 py-2 text-left font-medium">Student</th>
                  <th scope="col" className="px-4 py-2 text-right font-medium">Mocks</th>
                  <th scope="col" className="px-4 py-2 text-right font-medium">Last score</th>
                  <th scope="col" className="px-4 py-2 text-right font-medium">
                    <span className="sr-only">Actions</span>
                  </th>
                </tr>
              </thead>
              <tbody>
                {students.map((s) => {
                  const label = s.name ?? s.email;
                  return (
                    <tr key={s.userId} className="border-t">
                      <td className="px-4 py-2">
                        <Link
                          prefetch={false}
                          href={`/dashboard/students/${s.userId}/performance`}
                          aria-label={`${label}: see their progress`}
                          className="rounded font-medium text-brand-accent underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                        >
                          {label}
                        </Link>
                        {s.name && (
                          <div className="text-xs text-muted-foreground">{s.email}</div>
                        )}
                      </td>
                      <td className="px-4 py-2 text-right tabular-nums">{s.attempts}</td>
                      <td className="px-4 py-2 text-right tabular-nums">
                        {s.lastScorePct === null ? (
                          <span className="text-muted-foreground">None yet</span>
                        ) : (
                          `${s.lastScorePct}%`
                        )}
                      </td>
                      <td className="px-4 py-2 text-right">
                        <Button
                          variant="ghost"
                          size="sm"
                          disabled={busy !== null}
                          onClick={() => remove(s.userId, label)}
                          aria-label={`Remove ${label} from this batch`}
                        >
                          <UserMinus className="h-3.5 w-3.5" aria-hidden />
                        </Button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
      </section>
  );

  return (
    <div className="space-y-6">
      {studentsTable}

      <section className="rounded-lg border bg-card p-4 sm:p-6" aria-labelledby="join-heading">
        <h2 id="join-heading" className="text-base font-semibold">
          Add students
        </h2>
        {link && joinCode ? (
          <>
            <p className="mt-1 text-sm text-muted-foreground">
              Share this link. Students open it, sign in and join. They can also type the code{" "}
              <span className="whitespace-nowrap font-mono text-foreground">{formatJoinCode(joinCode)}</span> on their account page.
            </p>
            <p className="mt-3 break-all rounded-md bg-muted px-3 py-2 text-sm">{link}</p>
            <div className="mt-3 flex flex-wrap gap-2">
              <Button asChild variant={students.length === 0 ? "brand" : "outline"} className="h-11">
                <a href={buildWhatsappHref(joinMessage({ orgName, batchName, code: joinCode }))} target="_blank" rel="noopener noreferrer">
                  <MessageCircle className="h-4 w-4" aria-hidden />
                  Share on WhatsApp
                </a>
              </Button>
              <Button type="button" variant="outline" className="h-11" onClick={() => void copyLink()}>
                <Copy className="h-4 w-4" aria-hidden />
                Copy link
              </Button>
            </div>
            <details className="mt-3">
              <summary className="flex min-h-11 cursor-pointer items-center rounded text-sm text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
                Link got out? Change or stop it
              </summary>
              <p className="text-sm text-muted-foreground">Students already in the batch stay in either way.</p>
              <div className="mt-2 flex flex-wrap gap-2">
                <Button
                  type="button"
                  variant="outline"
                  className="h-11"
                  disabled={busy !== null}
                  onClick={() => codeAction({ action: "rotate_code" }, "New link made. The old one no longer works.")}
                >
                  Make a new link
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  className="h-11"
                  disabled={busy !== null}
                  onClick={() => codeAction({ action: "set_join_open", open: false }, "Nobody new can join now.")}
                >
                  Stop new students joining
                </Button>
              </div>
            </details>
          </>
        ) : (
          <>
            <p className="mt-1 text-sm text-muted-foreground">
              {joinCode ? "Joining is stopped: the link and code do not work now." : "Make a link your students can join with."}
            </p>
            <Button
              type="button"
              variant={students.length === 0 ? "brand" : "outline"}
              className="mt-3 h-11"
              disabled={busy !== null}
              onClick={() =>
                joinCode
                  ? codeAction({ action: "set_join_open", open: true }, "Students can join again.")
                  : codeAction({ action: "rotate_code" }, "Join link made.")
              }
            >
              {joinCode ? "Let students join again" : "Make a join link"}
            </Button>
          </>
        )}
      </section>

      <details className="rounded-lg border bg-card">
        <summary className="flex min-h-11 cursor-pointer items-center rounded-lg px-4 text-sm font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
          Other ways to add students: email invites, or logins you make
        </summary>
        <div className="space-y-4 border-t p-4">
          <section className="rounded-xl border bg-card p-4">
            <h2 className="flex items-center gap-2 text-sm font-semibold">
              <Mail className="h-4 w-4 text-brand-accent" aria-hidden />
              Invite students
            </h2>
            <p className="mt-1 text-sm text-muted-foreground">
              Paste email addresses, one per line or separated by commas. Each student gets
              an email and an in-app invitation they must accept.
            </p>
            <label htmlFor="invite-emails" className="sr-only">
              Student email addresses
            </label>
            <textarea
              id="invite-emails"
              value={emails}
              onChange={(e) => setEmails(e.target.value)}
              rows={4}
              placeholder={"anita@example.com\nrahul@example.com"}
              className="mt-3 w-full rounded-lg border bg-background p-3 font-mono text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            />
            <Button
              variant="outline"
              size="sm"
              className="mt-3"
              disabled={sending || !emails.trim()}
              onClick={invite}
            >
              {sending ? "Sending…" : "Send invitations"}
            </Button>
          </section>

          <StudentLoginsCard batchId={batchId} />
        </div>
      </details>

      {pendingInvites.length > 0 && (
        <section className="rounded-xl border bg-card p-4">
          <h2 className="text-sm font-semibold">Invited, no reply yet</h2>
          <ul className="mt-3 space-y-2">
            {pendingInvites.map((inv) => (
              <li
                key={inv.id}
                className="flex flex-wrap items-center justify-between gap-2 rounded-lg border p-2 text-sm"
              >
                <span className="font-mono">{inv.email}</span>
                <Button
                  variant="ghost"
                  size="sm"
                  disabled={busy !== null}
                  onClick={() => revoke(inv.id)}
                  aria-label={`Revoke the invitation to ${inv.email}`}
                >
                  <X className="h-3.5 w-3.5" aria-hidden />
                  Revoke
                </Button>
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}
