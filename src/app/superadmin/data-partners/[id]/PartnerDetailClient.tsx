"use client";

/**
 * The four parts of a data partner's page: details and status, logins,
 * exams, API keys. Every change goes through a server action that checks for
 * a superadmin first; the rules live in lib/dataApi/partnerAdmin*.ts.
 */
import { useState } from "react";
import { useRouter } from "next/navigation";
import { Check, Copy, KeyRound, Plus, UserPlus } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { formatDay, formatIstDateTime } from "@/app/data/_components/format";
import { PARTNER_STATUSES, partnerStatusLabel } from "@/lib/dataApi/partnerAdminRules";
import { DATA_LANGUAGES } from "@/lib/dataApi/languages";
import type { PartnerGrant, PartnerLogin, PartnerRow } from "@/lib/dataApi/partnerAdmin";
import type { PortalKey } from "@/lib/dataApi/portalService";
import type { AccessStatus } from "@/lib/dataApi/portal";
import PartnerFields, { type PartnerFormState } from "../PartnerFields";
import {
  addLoginAction,
  cancelKeyAction,
  createKeyAction,
  removeGrantAction,
  removeLoginAction,
  resetLoginPasswordAction,
  setGrantAction,
  setLanguagesAction,
  updatePartnerAction,
} from "../actions";

const SELECT_CLASS =
  "mt-1 flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2";

const STATUS_HINTS: Record<string, string> = {
  active: "The API answers as usual.",
  suspended: "The API refuses every call (an unpaid invoice). The company keeps the data it has.",
  ended: "The API refuses every call, and the company must delete the data.",
};

const ACCESS_LABELS: Record<AccessStatus, string> = {
  active: "Active",
  not_started: "Starts later",
  ended: "Ended",
  paused: "Paused",
};

function Section({ title, id, children }: { title: string; id: string; children: React.ReactNode }) {
  return (
    <section aria-labelledby={id} className="space-y-4 rounded-lg border bg-card p-6">
      <h2 id={id} className="text-lg font-semibold">{title}</h2>
      {children}
    </section>
  );
}

/** An in-page "are you sure" for a destructive button. */
function ConfirmButton({
  label,
  ariaLabel,
  warning,
  yes,
  onConfirm,
}: {
  label: string;
  ariaLabel: string;
  warning: string;
  yes: string;
  onConfirm: () => Promise<boolean>;
}) {
  const [asking, setAsking] = useState(false);
  const [busy, setBusy] = useState(false);
  if (!asking) {
    return (
      <Button type="button" size="sm" variant="outline" onClick={() => setAsking(true)} aria-label={ariaLabel}>
        {label}
      </Button>
    );
  }
  return (
    <div role="group" aria-label={`${ariaLabel}?`} className="flex w-full flex-wrap items-center gap-2">
      <span className="text-sm text-muted-foreground">{warning}</span>
      <Button
        type="button"
        size="sm"
        variant="destructive"
        disabled={busy}
        onClick={async () => {
          setBusy(true);
          const done = await onConfirm();
          setBusy(false);
          if (done) setAsking(false);
        }}
      >
        {busy ? "Working..." : yes}
      </Button>
      <Button type="button" size="sm" variant="ghost" onClick={() => setAsking(false)} disabled={busy}>
        Keep it
      </Button>
    </div>
  );
}

/** A strong random password the superadmin can hand to the company. */
function suggestPassword(): string {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnpqrstuvwxyz23456789";
  const bytes = new Uint8Array(16);
  crypto.getRandomValues(bytes);
  return Array.from(bytes, (b) => chars[b % chars.length]).join("");
}

// ─── Details ───────────────────────────────────────────────────────────────

export function DetailsSection({ partner }: { partner: PartnerRow }) {
  const router = useRouter();
  const [form, setForm] = useState<PartnerFormState>({
    name: partner.name,
    contactEmail: partner.contact_email,
    licenceEndsOn: partner.licence_ends_on ?? "",
    notes: partner.notes ?? "",
  });
  const [status, setStatus] = useState(partner.status);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function onSave(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setError(null);
    const r = await updatePartnerAction(partner.id, { ...form, status });
    setBusy(false);
    if (!r.ok) {
      setError(r.error);
      toast.error(r.error);
      return;
    }
    toast.success("Saved");
    router.refresh();
  }

  return (
    <Section title="Details" id="details-title">
      <form onSubmit={onSave} className="space-y-4">
        <PartnerFields idPrefix="edit" value={form} onChange={setForm} />
        <div className="max-w-xs">
          <Label htmlFor="edit-status">Status</Label>
          <select
            id="edit-status"
            value={status}
            onChange={(e) => setStatus(e.target.value)}
            aria-describedby="edit-status-hint"
            className={SELECT_CLASS}
          >
            {PARTNER_STATUSES.map((s) => (
              <option key={s} value={s}>
                {partnerStatusLabel(s)}
              </option>
            ))}
          </select>
          <p id="edit-status-hint" className="mt-1 text-xs text-muted-foreground">{STATUS_HINTS[status]}</p>
        </div>
        {error ? <p role="alert" className="text-sm text-destructive">{error}</p> : null}
        <Button type="submit" disabled={busy}>
          {busy ? "Saving..." : "Save details"}
        </Button>
      </form>
    </Section>
  );
}

// ─── Logins ────────────────────────────────────────────────────────────────

function SetPasswordForm({ partnerId, login, onDone }: { partnerId: string; login: PartnerLogin; onDone: () => void }) {
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const id = `pw-${login.userId}`;
  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    const r = await resetLoginPasswordAction(partnerId, login.userId, password);
    setBusy(false);
    if (!r.ok) return void toast.error(r.error);
    toast.success(`Password set for ${login.email ?? "the login"}. Send it to them.`);
    onDone();
  }
  return (
    <form onSubmit={onSubmit} className="flex w-full flex-wrap items-end gap-2">
      <div className="min-w-[12rem] flex-1">
        <Label htmlFor={id}>New password</Label>
        <Input id={id} value={password} onChange={(e) => setPassword(e.target.value)} autoComplete="off" minLength={8} required className="mt-1 font-mono" />
      </div>
      <Button type="button" variant="outline" onClick={() => setPassword(suggestPassword())}>
        Suggest one
      </Button>
      <Button type="submit" disabled={busy}>{busy ? "Saving..." : "Set password"}</Button>
      <Button type="button" variant="ghost" onClick={onDone} disabled={busy}>Close</Button>
    </form>
  );
}

export function LoginsSection({ partnerId, logins }: { partnerId: string; logins: PartnerLogin[] }) {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState(logins.length === 0 ? "owner" : "member");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [resetting, setResetting] = useState<string | null>(null);

  async function onAdd(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setError(null);
    const r = await addLoginAction(partnerId, { email, password, role });
    setBusy(false);
    if (!r.ok) {
      setError(r.error);
      toast.error(r.error);
      return;
    }
    toast.success("Login added. Send the email and password to the company.");
    setEmail("");
    setPassword("");
    setRole("member");
    router.refresh();
  }

  return (
    <Section title="Logins" id="logins-title">
      <p className="text-sm text-muted-foreground">
        Each login signs in at data.pyqvault.com with the email and password you set here. Send both to the
        company yourself. An email that already has a PYQ Vault account cannot be used.
      </p>
      {logins.length === 0 ? (
        <p className="text-sm text-muted-foreground">No logins yet.</p>
      ) : (
        <ul className="divide-y rounded-md border">
          {logins.map((l) => (
            <li key={l.userId} className="flex flex-wrap items-center gap-3 p-3">
              <span className="min-w-0 flex-1">
                <span className="block truncate font-medium">{l.email ?? "Account not found"}</span>
                <span className="block text-xs text-muted-foreground">
                  {l.role === "owner" ? "Owner" : "Member"} · added {formatIstDateTime(l.createdAt)}
                </span>
              </span>
              {resetting === l.userId ? (
                <SetPasswordForm partnerId={partnerId} login={l} onDone={() => setResetting(null)} />
              ) : (
                <div className="flex flex-wrap gap-2">
                  <Button type="button" size="sm" variant="outline" onClick={() => setResetting(l.userId)} aria-label={`Set a new password for ${l.email ?? "this login"}`}>
                    Set password
                  </Button>
                  <ConfirmButton
                    label="Remove"
                    ariaLabel={`Remove the login ${l.email ?? ""}`}
                    warning="They can no longer sign in, and the account is deleted."
                    yes="Yes, remove it"
                    onConfirm={async () => {
                      const r = await removeLoginAction(partnerId, l.userId);
                      if (!r.ok) {
                        toast.error(r.error);
                        return false;
                      }
                      toast.success(r.deletedAccount ? "Login removed and account deleted" : "Login removed (the account is used elsewhere, so it stays)");
                      router.refresh();
                      return true;
                    }}
                  />
                </div>
              )}
            </li>
          ))}
        </ul>
      )}

      <form onSubmit={onAdd} className="space-y-3 border-t pt-4" aria-labelledby="add-login-title">
        <h3 id="add-login-title" className="flex items-center gap-2 font-medium">
          <UserPlus className="h-4 w-4" aria-hidden />
          Add a login
        </h3>
        <div className="grid gap-3 sm:grid-cols-[2fr_2fr_1fr]">
          <div>
            <Label htmlFor="login-email">Email</Label>
            <Input id="login-email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="off" required className="mt-1" />
          </div>
          <div>
            <Label htmlFor="login-password">Password</Label>
            <div className="mt-1 flex gap-2">
              <Input id="login-password" value={password} onChange={(e) => setPassword(e.target.value)} autoComplete="off" minLength={8} required className="font-mono" />
              <Button type="button" variant="outline" onClick={() => setPassword(suggestPassword())} aria-label="Suggest a password">
                Suggest
              </Button>
            </div>
          </div>
          <div>
            <Label htmlFor="login-role">Role</Label>
            <select id="login-role" value={role} onChange={(e) => setRole(e.target.value)} className={SELECT_CLASS}>
              <option value="owner">Owner</option>
              <option value="member">Member</option>
            </select>
          </div>
        </div>
        {error ? <p role="alert" className="text-sm text-destructive">{error}</p> : null}
        <Button type="submit" disabled={busy}>
          <Plus className="mr-1.5 h-4 w-4" aria-hidden />
          {busy ? "Adding..." : "Add login"}
        </Button>
      </form>
    </Section>
  );
}

// ─── Exams ─────────────────────────────────────────────────────────────────

function GrantDatesForm({
  idPrefix,
  initialStart,
  initialEnd,
  submitLabel,
  onSubmit,
  onClose,
}: {
  idPrefix: string;
  initialStart: string;
  initialEnd: string;
  submitLabel: string;
  onSubmit: (startsOn: string, endsOn: string) => Promise<boolean>;
  onClose?: () => void;
}) {
  const [startsOn, setStartsOn] = useState(initialStart);
  const [endsOn, setEndsOn] = useState(initialEnd);
  const [busy, setBusy] = useState(false);
  return (
    <form
      className="flex w-full flex-wrap items-end gap-2"
      onSubmit={async (e) => {
        e.preventDefault();
        setBusy(true);
        const done = await onSubmit(startsOn, endsOn);
        setBusy(false);
        if (done) onClose?.();
      }}
    >
      <div>
        <Label htmlFor={`${idPrefix}-start`}>Starts</Label>
        <Input id={`${idPrefix}-start`} type="date" value={startsOn} onChange={(e) => setStartsOn(e.target.value)} required className="mt-1" />
      </div>
      <div>
        <Label htmlFor={`${idPrefix}-end`}>Ends</Label>
        <Input id={`${idPrefix}-end`} type="date" value={endsOn} min={startsOn || undefined} onChange={(e) => setEndsOn(e.target.value)} required className="mt-1" />
      </div>
      <Button type="submit" disabled={busy}>{busy ? "Saving..." : submitLabel}</Button>
      {onClose ? (
        <Button type="button" variant="ghost" onClick={onClose} disabled={busy}>Close</Button>
      ) : null}
    </form>
  );
}

export function ExamsSection({
  partnerId,
  grants,
  examOptions,
  today,
}: {
  partnerId: string;
  grants: PartnerGrant[];
  examOptions: { id: string; name: string }[];
  /** Today in India, from the server, so the page renders the same in the browser. */
  today: string;
}) {
  const router = useRouter();
  const [editing, setEditing] = useState<string | null>(null);
  const on = new Set(grants.map((g) => g.examId));
  const offered = examOptions.filter((e) => !on.has(e.id));
  const [examId, setExamId] = useState("");

  async function save(id: string, startsOn: string, endsOn: string, success: string): Promise<boolean> {
    const r = await setGrantAction(partnerId, id, startsOn, endsOn);
    if (!r.ok) {
      toast.error(r.error);
      return false;
    }
    toast.success(success);
    router.refresh();
    return true;
  }

  return (
    <Section title="Exams" id="exams-title">
      <p className="text-sm text-muted-foreground">
        The company reads only the exams switched on here, and only between their dates. Only past-year questions are
        shared.
      </p>
      {grants.length === 0 ? (
        <p className="text-sm text-muted-foreground">No exams switched on yet.</p>
      ) : (
        <ul className="divide-y rounded-md border">
          {grants.map((g) => (
            <li key={g.id} className="flex flex-wrap items-center gap-3 p-3">
              <span className="min-w-0 flex-1">
                <span className="block font-medium">{g.examName}</span>
                <span className="block text-xs text-muted-foreground">
                  {ACCESS_LABELS[g.status]} · {formatDay(g.startsOn)} to {formatDay(g.endsOn)} ·{" "}
                  {g.questionCount.toLocaleString()} questions shared
                </span>
              </span>
              {editing === g.id ? (
                <GrantDatesForm
                  idPrefix={`grant-${g.id}`}
                  initialStart={g.startsOn}
                  initialEnd={g.endsOn}
                  submitLabel="Save dates"
                  onSubmit={(s, e) => save(g.examId, s, e, `${g.examName}: dates saved`)}
                  onClose={() => setEditing(null)}
                />
              ) : (
                <div className="flex flex-wrap gap-2">
                  <Button type="button" size="sm" variant="outline" onClick={() => setEditing(g.id)} aria-label={`Change the dates for ${g.examName}`}>
                    Change dates
                  </Button>
                  <ConfirmButton
                    label="Switch off"
                    ariaLabel={`Switch off ${g.examName}`}
                    warning="The company can no longer read it."
                    yes="Yes, switch it off"
                    onConfirm={async () => {
                      const r = await removeGrantAction(partnerId, g.id);
                      if (!r.ok) {
                        toast.error(r.error);
                        return false;
                      }
                      toast.success(`${g.examName} switched off`);
                      router.refresh();
                      return true;
                    }}
                  />
                </div>
              )}
            </li>
          ))}
        </ul>
      )}

      {offered.length > 0 ? (
        <div className="space-y-3 border-t pt-4">
          <h3 className="font-medium">Switch an exam on</h3>
          <div className="max-w-sm">
            <Label htmlFor="grant-exam">Exam</Label>
            <select id="grant-exam" value={examId} onChange={(e) => setExamId(e.target.value)} className={SELECT_CLASS}>
              <option value="">Pick an exam</option>
              {offered.map((e) => (
                <option key={e.id} value={e.id}>
                  {e.name}
                </option>
              ))}
            </select>
          </div>
          <GrantDatesForm
            key={examId}
            idPrefix="grant-new"
            initialStart={today}
            initialEnd=""
            submitLabel="Switch on"
            onSubmit={async (s, e) => {
              if (!examId) {
                toast.error("Pick an exam first.");
                return false;
              }
              const name = offered.find((x) => x.id === examId)?.name ?? "Exam";
              const done = await save(examId, s, e, `${name} switched on`);
              if (done) setExamId("");
              return done;
            }}
          />
        </div>
      ) : null}
    </Section>
  );
}

// ─── Languages ─────────────────────────────────────────────────────────────

export function LanguagesSection({ partnerId, languages }: { partnerId: string; languages: string[] }) {
  const router = useRouter();
  const [picked, setPicked] = useState<string[]>(languages);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const changed = picked.length !== languages.length || picked.some((l) => !languages.includes(l));

  function toggle(code: string, on: boolean) {
    setPicked((cur) => (on ? [...cur, code] : cur.filter((c) => c !== code)));
  }

  async function onSave(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setError(null);
    const r = await setLanguagesAction(partnerId, picked);
    setBusy(false);
    if (!r.ok) {
      setError(r.error);
      toast.error(r.error);
      return;
    }
    toast.success("Languages saved");
    router.refresh();
  }

  return (
    <Section title="Languages" id="languages-title">
      <p className="text-sm text-muted-foreground">
        English is always sent. A ticked language comes with every question that has it, in the API and as its own
        nightly file for each exam that has questions in it. The first file is built tonight at about 00:30 IST.
      </p>
      <form onSubmit={onSave} className="space-y-4">
        <fieldset>
          <legend className="sr-only">Languages this company receives</legend>
          <div className="flex flex-wrap gap-x-6 gap-y-2">
            {DATA_LANGUAGES.map((l) => (
              <label key={l.code} className="flex items-center gap-2 text-sm">
                <input
                  type="checkbox"
                  checked={picked.includes(l.code)}
                  onChange={(e) => toggle(l.code, e.target.checked)}
                  disabled={busy}
                  className="h-4 w-4 rounded border-input accent-[var(--brand)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                />
                {l.name}
              </label>
            ))}
          </div>
        </fieldset>
        {error ? <p role="alert" className="text-sm text-destructive">{error}</p> : null}
        <Button type="submit" disabled={busy || !changed}>
          {busy ? "Saving..." : "Save languages"}
        </Button>
      </form>
    </Section>
  );
}

// ─── Keys ──────────────────────────────────────────────────────────────────

export function KeysSection({ partnerId, keys, max }: { partnerId: string; keys: PortalKey[]; max: number }) {
  const router = useRouter();
  const [name, setName] = useState("");
  const [busy, setBusy] = useState(false);
  const [made, setMade] = useState<{ raw: string; name: string } | null>(null);
  const [copied, setCopied] = useState(false);
  const working = keys.filter((k) => !k.revoked_at).length;

  async function onMake(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    const r = await createKeyAction(partnerId, name);
    setBusy(false);
    if (!r.ok) return void toast.error(r.error);
    setMade({ raw: r.raw, name: r.name });
    setCopied(false);
    setName("");
    toast.success("Key made. Copy it now.");
    router.refresh();
  }

  async function onCopy() {
    if (!made) return;
    try {
      await navigator.clipboard.writeText(made.raw);
      setCopied(true);
      toast.success("Copied");
    } catch {
      toast.error("Copy failed: select the key and copy it by hand.");
    }
  }

  return (
    <Section title="API keys" id="keys-title">
      <p className="text-sm text-muted-foreground">
        The company usually makes its own keys on the portal. Make one here only when they ask. {working} of {max} working.
      </p>
      {made ? (
        <div role="status" className="rounded-md border border-amber-300 bg-amber-50 p-4 dark:bg-amber-950">
          <p className="text-sm font-medium text-amber-900 dark:text-amber-100">
            New key &ldquo;{made.name}&rdquo;. Copy it now: it is shown this one time.
          </p>
          <div className="mt-3 flex flex-wrap items-center gap-2">
            <code className="break-all rounded bg-background px-2 py-1.5 font-mono text-sm">{made.raw}</code>
            <Button type="button" size="sm" variant="outline" onClick={onCopy} aria-label="Copy the new key">
              {copied ? <Check className="mr-1.5 h-4 w-4" aria-hidden /> : <Copy className="mr-1.5 h-4 w-4" aria-hidden />}
              {copied ? "Copied" : "Copy"}
            </Button>
            <Button type="button" size="sm" variant="ghost" onClick={() => setMade(null)}>
              I have saved it
            </Button>
          </div>
        </div>
      ) : null}

      {keys.length === 0 ? (
        <p className="text-sm text-muted-foreground">No keys yet.</p>
      ) : (
        <ul className="divide-y rounded-md border">
          {keys.map((k) => (
            <li key={k.id} className="flex flex-wrap items-center gap-3 p-3">
              <KeyRound className="h-4 w-4 shrink-0 text-muted-foreground" aria-hidden />
              <span className="min-w-0 flex-1">
                <span className="block font-medium">
                  {k.name} <code className="ml-1 font-mono text-xs text-muted-foreground">{k.key_prefix}...</code>
                </span>
                <span className="block text-xs text-muted-foreground">
                  Made {formatIstDateTime(k.created_at)} ·{" "}
                  {k.last_used_at ? `last used ${formatIstDateTime(k.last_used_at)}` : "never used"}
                  {k.revoked_at ? ` · cancelled ${formatIstDateTime(k.revoked_at)}` : ""}
                </span>
              </span>
              {k.revoked_at ? null : (
                <ConfirmButton
                  label="Cancel key"
                  ariaLabel={`Cancel the key ${k.name}`}
                  warning="Every call with it stops at once."
                  yes="Yes, cancel it"
                  onConfirm={async () => {
                    const r = await cancelKeyAction(partnerId, k.id);
                    if (!r.ok) {
                      toast.error(r.error);
                      return false;
                    }
                    toast.success(`Key "${k.name}" cancelled`);
                    router.refresh();
                    return true;
                  }}
                />
              )}
            </li>
          ))}
        </ul>
      )}

      {working < max ? (
        <form onSubmit={onMake} className="flex flex-wrap items-end gap-3 border-t pt-4">
          <div className="min-w-[14rem] flex-1">
            <Label htmlFor="admin-key-name">New key name</Label>
            <Input id="admin-key-name" value={name} onChange={(e) => setName(e.target.value)} placeholder="Production server" maxLength={60} required className="mt-1" />
          </div>
          <Button type="submit" variant="outline" disabled={busy}>
            <Plus className="mr-1.5 h-4 w-4" aria-hidden />
            {busy ? "Making..." : "Make key"}
          </Button>
        </form>
      ) : null}
    </Section>
  );
}
