"use client";

import { useState } from "react";
import { toast } from "sonner";
import { Loader2, Pencil, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import type { BrandingParts } from "@/lib/export/branding";
import { MAX_ANSWER_CHECK_RUPEES } from "@/lib/answerSheets/checkout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  SELLABLE_SCOPES,
  formatPrice,
  parseCountries,
  planCurrencyFor,
  planEndsAt,
  planLengthLabel,
  validatePlan,
  type Plan,
  type PlanInput,
  type PlanSite,
} from "@/lib/billing/plans";
import type { PaywallLimit, PaywallSettings } from "@/lib/billing/paywallSettings";
import { PYQS_TAB_MODES, type PyqsTabMode } from "@/lib/pyqs/tabSplit";
import { PERK_PLACEHOLDERS } from "@/lib/billing/perkLimits";

type Props = {
  initialPlans: Plan[];
  initialSettings: PaywallSettings;
  loadError: string | null;
};

/** The dialog's form state: strings, so a half-typed price is not "invalid" yet. */
type Draft = {
  id: string;
  label: string;
  blurb: string;
  perks: string;
  urlKey: string;
  /** Which site sells it (0203): www in INR, intl.pyqvault.com in USD. Fixed at creation. */
  site: PlanSite;
  /** Who may buy it (0206): country codes such as "IN"; blank = everywhere. */
  countries: string;
  /** The price in whole currency units (rupees or dollars), as typed. */
  rupees: string;
  durationDays: string;
  /** A fixed last day, YYYY-MM-DD (0256); blank = none. */
  endsOn: string;
  scope: string;
  sortOrder: string;
  active: boolean;
  isNew: boolean;
};

const SCOPE_HELP: Record<string, string> = {
  mocks: "Unlimited mock tests past the free limit, plus question paper + answer key PDF downloads.",
  teacher: "Retired ₹499 pass. Covers the same as the Premium Pass.",
  imat: "IMAT only (intl.pyqvault.com): unlimited IMAT mocks, downloads and answers.",
  mcat: "MCAT only (intl.pyqvault.com): unlimited MCAT mocks, downloads and answers.",
};

const fieldClass =
  "flex w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2";

function toDraft(p: Plan | null): Draft {
  return p
    ? {
        id: p.id,
        label: p.label,
        blurb: p.blurb,
        perks: p.perks.join("\n"),
        urlKey: p.urlKey,
        site: p.site,
        countries: (p.countries ?? []).join(", "),
        rupees: String(p.amountPaise / 100),
        durationDays: p.durationDays === null ? "" : String(p.durationDays),
        endsOn: p.endsOn ?? "",
        scope: p.scope,
        sortOrder: String(p.sortOrder),
        active: p.active,
        isNew: false,
      }
    : {
        id: "",
        label: "",
        blurb: "",
        perks: "",
        urlKey: "",
        site: "pyqvault",
        countries: "",
        rupees: "",
        durationDays: "365",
        endsOn: "",
        scope: SELLABLE_SCOPES[0],
        sortOrder: "10",
        active: true,
        isNew: true,
      };
}

function fromDraft(d: Draft): PlanInput & { active: boolean } {
  const rupees = Number(d.rupees);
  const countries = parseCountries(d.countries);
  return {
    id: d.id.trim(),
    label: d.label,
    blurb: d.blurb,
    perks: d.perks.split("\n").map((s) => s.trim()).filter(Boolean),
    urlKey: d.urlKey.trim(),
    amountPaise: Number.isFinite(rupees) ? Math.round(rupees * 100) : NaN,
    currency: planCurrencyFor(d.site, countries),
    site: d.site,
    countries,
    durationDays: d.durationDays.trim() === "" ? null : Number(d.durationDays),
    endsOn: d.endsOn.trim() === "" ? null : d.endsOn.trim(),
    scope: d.scope,
    sortOrder: Number(d.sortOrder),
    active: d.active,
  };
}

export default function PricingAdminClient({ initialPlans, initialSettings, loadError }: Props) {
  const [plans, setPlans] = useState<Plan[]>(initialPlans);
  const [settings, setSettings] = useState<PaywallSettings>(initialSettings);
  const [busy, setBusy] = useState(false);
  const [draft, setDraft] = useState<Draft | null>(null);


  async function refresh() {
    const res = await callApi({ action: "list" });
    if (res.ok) {
      if (Array.isArray(res.plans)) setPlans(res.plans as Plan[]);
      if (res.settings) setSettings(res.settings as PaywallSettings);
    }
  }

  async function onSavePlan(e: React.FormEvent) {
    e.preventDefault();
    if (!draft) return;
    const plan = fromDraft(draft);
    const v = validatePlan(plan);
    if (!v.ok) {
      toast.error(v.message);
      return;
    }
    setBusy(true);
    const res = await callApi({ action: "upsert", plan });
    setBusy(false);
    if (res.ok) {
      toast.success(`${plan.label} saved.`);
      setDraft(null);
      await refresh();
    } else {
      toast.error(res.error || "Could not save the plan.");
    }
  }

  async function onToggleActive(p: Plan) {
    setBusy(true);
    const res = await callApi({ action: "setActive", id: p.id, active: !p.active });
    setBusy(false);
    if (res.ok) {
      toast.success(p.active ? `${p.label} is off sale.` : `${p.label} is on sale.`);
      await refresh();
    } else {
      toast.error(res.error || "Could not update the plan.");
    }
  }

  async function saveBranding(parts: BrandingParts): Promise<void> {
    setBusy(true);
    const res = await callApi({ action: "saveBranding", ...parts });
    setBusy(false);
    if (res.ok) {
      toast.success("Download branding saved. It applies to the next download.");
      await refresh();
      return;
    }
    toast.error(res.error || "Could not save the branding.");
  }

  async function saveLimit(which: PaywallLimit, enabled: boolean, limit: number): Promise<boolean> {
    setBusy(true);
    const res = await callApi({ action: "saveSettings", which, enabled, limit });
    setBusy(false);
    if (res.ok) {
      const row = LIMIT_ROWS.find((r) => r.which === which)!;
      toast.success(enabled ? `${row.label}: ${limit}.` : `${row.label}: off.`);
      await refresh();
      return true;
    }
    toast.error(res.error || "Could not save the limit.");
    return false;
  }

  async function saveCheckPrice(rupees: number): Promise<void> {
    setBusy(true);
    const res = await callApi({ action: "saveAnswerCheckPrice", rupees });
    setBusy(false);
    if (res.ok) {
      toast.success(`Answer-sheet check: ₹${rupees} a sheet. New checkouts charge it.`);
      await refresh();
      return;
    }
    toast.error(res.error || "Could not save the price.");
  }

  async function saveTabMode(mode: PyqsTabMode): Promise<void> {
    setBusy(true);
    const res = await callApi({ action: "savePyqsTabMode", mode });
    setBusy(false);
    if (res.ok) {
      toast.success(`PYQs tab: ${PYQS_TAB_LABELS[mode].short}. Students see it on their next page load.`);
      await refresh();
      return;
    }
    toast.error(res.error || "Could not save the PYQs tab.");
  }

  async function saveReportPrice(rupees: number): Promise<void> {
    setBusy(true);
    const res = await callApi({ action: "saveScoreReportPrice", rupees });
    setBusy(false);
    if (res.ok) {
      toast.success(`Score report: ₹${rupees}. New checkouts charge it.`);
      await refresh();
      return;
    }
    toast.error(res.error || "Could not save the price.");
  }

  return (
    <div className="space-y-6">
      {loadError && (
        <p className="rounded-md border border-destructive/40 bg-destructive/5 p-3 text-sm">
          Could not load: {loadError}
        </p>
      )}

      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0">
          <CardTitle className="text-base">Passes</CardTitle>
          <Button size="sm" onClick={() => setDraft(toDraft(null))} disabled={busy}>
            <Plus className="h-4 w-4" aria-hidden /> New pass
          </Button>
        </CardHeader>
        <CardContent>
          {plans.length === 0 ? (
            <p className="text-sm text-muted-foreground">No passes yet.</p>
          ) : (
            <ul className="divide-y">
              {plans.map((p) => (
                <li key={p.id} className="flex flex-wrap items-center gap-3 py-3">
                  <div className="min-w-0 flex-1">
                    <p className="flex items-center gap-2 font-medium">
                      {p.label}
                      <Badge variant={p.active ? "default" : "secondary"}>
                        {p.active ? "on sale" : "off sale"}
                      </Badge>
                    </p>
                    <p className="text-sm text-muted-foreground">
                      {formatPrice(p.amountPaise, p.currency)} / {planLengthLabel(p)} ·{" "}
                      {p.site === "intl" ? "intl.pyqvault.com" : "www"}
                      {p.countries ? ` · sold to ${p.countries.join(", ")}` : ""} · scope{" "}
                      <code>{p.scope}</code> · <code>/pricing?plan={p.urlKey}</code> · id{" "}
                      <code>{p.id}</code>
                    </p>
                    {p.endsOn && !planEndsAt(p, Date.now()) && (
                      <p className="text-sm font-medium text-amber-700 dark:text-amber-400">
                        Its end date ({p.endsOn}) has passed, so it now sells{" "}
                        {p.durationDays === null ? "for life" : `${p.durationDays} days`}. Set the next exam&apos;s date.
                      </p>
                    )}
                  </div>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setDraft(toDraft(p))}
                    disabled={busy}
                    aria-label={`Edit ${p.label}`}
                  >
                    <Pencil className="h-4 w-4" aria-hidden /> Edit
                  </Button>
                  <Button variant="outline" size="sm" onClick={() => onToggleActive(p)} disabled={busy}>
                    {p.active ? "Take off sale" : "Put on sale"}
                  </Button>
                </li>
              ))}
            </ul>
          )}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">What a free account gets</CardTitle>
        </CardHeader>
        <CardContent className="divide-y">
          {LIMIT_ROWS.filter((row) => !row.appliesToAll).map((row) => (
            <LimitRow key={row.which} row={row} settings={settings} busy={busy} onSave={saveLimit} />
          ))}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">Downloads</CardTitle>
        </CardHeader>
        <CardContent className="divide-y">
          {LIMIT_ROWS.filter((row) => row.appliesToAll).map((row) => (
            <LimitRow key={row.which} row={row} settings={settings} busy={busy} onSave={saveLimit} />
          ))}
          <BrandingSwitches settings={settings} busy={busy} onSave={saveBranding} />
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">Answer-sheet checking</CardTitle>
        </CardHeader>
        <CardContent>
          <AnswerCheckPrice pricePaise={settings.answerCheckPricePaise} busy={busy} onSave={saveCheckPrice} />
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">Score calculator full report</CardTitle>
        </CardHeader>
        <CardContent>
          <ScoreReportPrice pricePaise={settings.scoreReportPricePaise} busy={busy} onSave={saveReportPrice} />
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">PYQs tab</CardTitle>
        </CardHeader>
        <CardContent>
          <PyqsTabSwitch key={settings.pyqsTabMode} mode={settings.pyqsTabMode} busy={busy} onSave={saveTabMode} />
        </CardContent>
      </Card>

      <Dialog open={draft !== null} onOpenChange={(o) => !o && setDraft(null)}>
        <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-lg">
          {draft && (
            <form onSubmit={onSavePlan} className="space-y-4">
              <DialogHeader>
                <DialogTitle>{draft.isNew ? "New pass" : `Edit ${draft.label}`}</DialogTitle>
                <DialogDescription>
                  {draft.isNew
                    ? "The id and URL key cannot be changed later."
                    : "Price, length and copy can change any time. The id and URL key are fixed."}
                </DialogDescription>
              </DialogHeader>

              <div className="grid gap-3 sm:grid-cols-2">
                <div className="space-y-1">
                  <Label htmlFor="plan-id">Id</Label>
                  <Input
                    id="plan-id"
                    value={draft.id}
                    onChange={(e) => setDraft({ ...draft, id: e.target.value })}
                    placeholder="mock-pass-3m"
                    disabled={!draft.isNew}
                    required
                  />
                </div>
                <div className="space-y-1">
                  <Label htmlFor="plan-url-key">URL key</Label>
                  <Input
                    id="plan-url-key"
                    value={draft.urlKey}
                    onChange={(e) => setDraft({ ...draft, urlKey: e.target.value })}
                    placeholder="mocks"
                    disabled={!draft.isNew}
                    required
                  />
                </div>
              </div>

              <div className="space-y-1">
                <Label htmlFor="plan-site">Sold on</Label>
                <select
                  id="plan-site"
                  className={fieldClass}
                  value={draft.site}
                  onChange={(e) => setDraft({ ...draft, site: e.target.value as PlanSite })}
                  disabled={!draft.isNew}
                >
                  <option value="pyqvault">www.pyqvault.com, in rupees (₹)</option>
                  <option value="intl">intl.pyqvault.com, in US dollars ($)</option>
                </select>
              </div>

              <div className="space-y-1">
                <Label htmlFor="plan-countries">Sold to (country codes, blank = everywhere)</Label>
                <Input
                  id="plan-countries"
                  value={draft.countries}
                  placeholder="e.g. IN"
                  onChange={(e) => setDraft({ ...draft, countries: e.target.value })}
                />
                <p className="text-xs text-muted-foreground">
                  Buyers in these countries get this plan instead of the one sold everywhere for the same
                  pass. An intl plan sold to IN only is priced in rupees.
                </p>
              </div>

              <div className="space-y-1">
                <Label htmlFor="plan-label">Label</Label>
                <Input
                  id="plan-label"
                  value={draft.label}
                  onChange={(e) => setDraft({ ...draft, label: e.target.value })}
                  required
                />
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                <div className="space-y-1">
                  <Label htmlFor="plan-rupees">
                    Price ({planCurrencyFor(draft.site, parseCountries(draft.countries)) === "USD" ? "$" : "₹"})
                  </Label>
                  <Input
                    id="plan-rupees"
                    type="number"
                    min={1}
                    step={planCurrencyFor(draft.site, parseCountries(draft.countries)) === "USD" ? 0.01 : 1}
                    value={draft.rupees}
                    onChange={(e) => setDraft({ ...draft, rupees: e.target.value })}
                    required
                  />
                </div>
                <div className="space-y-1">
                  <Label htmlFor="plan-days">Days (blank = lifetime)</Label>
                  <Input
                    id="plan-days"
                    type="number"
                    min={1}
                    step={1}
                    value={draft.durationDays}
                    onChange={(e) => setDraft({ ...draft, durationDays: e.target.value })}
                  />
                </div>
                <div className="space-y-1">
                  <Label htmlFor="plan-ends-on">Ends on (blank = none)</Label>
                  <Input
                    id="plan-ends-on"
                    type="date"
                    value={draft.endsOn}
                    onChange={(e) => setDraft({ ...draft, endsOn: e.target.value })}
                    aria-describedby="plan-ends-on-help"
                  />
                  <p id="plan-ends-on-help" className="text-xs text-muted-foreground">
                    Every pass sold ends on this day. After it, sales use the days.
                  </p>
                </div>
                <div className="space-y-1">
                  <Label htmlFor="plan-sort">Order</Label>
                  <Input
                    id="plan-sort"
                    type="number"
                    step={1}
                    value={draft.sortOrder}
                    onChange={(e) => setDraft({ ...draft, sortOrder: e.target.value })}
                  />
                </div>
              </div>

              <div className="space-y-1">
                <Label htmlFor="plan-scope">What it unlocks</Label>
                <select
                  id="plan-scope"
                  value={draft.scope}
                  onChange={(e) => setDraft({ ...draft, scope: e.target.value })}
                  className={fieldClass}
                >
                  {SELLABLE_SCOPES.map((s) => (
                    <option key={s} value={s}>
                      {s} — {SCOPE_HELP[s] ?? ""}
                    </option>
                  ))}
                </select>
              </div>

              <div className="space-y-1">
                <Label htmlFor="plan-blurb">Blurb</Label>
                <Input
                  id="plan-blurb"
                  value={draft.blurb}
                  onChange={(e) => setDraft({ ...draft, blurb: e.target.value })}
                  required
                />
              </div>

              <div className="space-y-1">
                <Label htmlFor="plan-perks">Perks (one per line, up to 6)</Label>
                <textarea
                  id="plan-perks"
                  aria-describedby="plan-perks-hint"
                  value={draft.perks}
                  onChange={(e) => setDraft({ ...draft, perks: e.target.value })}
                  rows={4}
                  className={fieldClass}
                />
                <p id="plan-perks-hint" className="text-xs text-muted-foreground">
                  Quote a free limit with a placeholder, filled in from the limits below:{" "}
                  {PERK_PLACEHOLDERS.map((n) => `{${n}}`).join(" ")}. A perk whose limit is off is hidden.
                </p>
              </div>

              <label className="flex items-center gap-2 text-sm">
                <input
                  type="checkbox"
                  checked={draft.active}
                  onChange={(e) => setDraft({ ...draft, active: e.target.checked })}
                  className="h-4 w-4 rounded border-input"
                />
                On sale
              </label>

              <DialogFooter>
                <Button type="button" variant="outline" onClick={() => setDraft(null)} disabled={busy}>
                  Cancel
                </Button>
                <Button type="submit" disabled={busy}>
                  {busy && <Loader2 className="mr-2 h-4 w-4 animate-spin" aria-hidden />}
                  Save
                </Button>
              </DialogFooter>
            </form>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}

async function callApi(body: unknown): Promise<{ ok: boolean; error?: string; [k: string]: unknown }> {
  try {
    const res = await fetch("/api/admin/plans", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });
    const json = (await res.json().catch(() => ({}))) as { error?: string; [k: string]: unknown };
    return { ...json, ok: res.ok && !json.error };
  } catch (err) {
    return { ok: false, error: err instanceof Error ? err.message : "Network error" };
  }
}

/**
 * One free limit on the admin page (paywall_settings, migrations 0120 + 0134).
 * Off = no limit and no number quoted. Mocks and chapter tests count from the
 * day they are switched on; the others need no date.
 */
type LimitRowSpec = {
  which: PaywallLimit;
  label: string;
  unit: string;
  field: keyof PaywallSettings;
  since?: keyof PaywallSettings;
  suggested: number;
  checkbox: string;
  /** Limits everyone, pass holders and staff too (shown in the Downloads card). */
  appliesToAll?: true;
};

const LIMIT_ROWS: LimitRowSpec[] = [
  {
    which: "mocks",
    label: "Free mock tests",
    unit: "full mocks",
    field: "freeMockLimit",
    since: "countsFrom",
    suggested: 3,
    checkbox: "Limit how many different full mocks a free account can start",
  },
  {
    which: "chapterTests",
    label: "Free chapter tests",
    unit: "chapter tests",
    field: "freeChapterTestLimit",
    since: "chapterTestsCountsFrom",
    suggested: 5,
    checkbox: "Limit how many different chapter tests a free account can start (counted apart from mocks)",
  },
  {
    which: "drill",
    label: "Fix your mistakes",
    unit: "questions a day",
    field: "freeDrillPerDay",
    suggested: 15,
    checkbox: "Limit drill questions a free account can answer each day (5 = one set)",
  },
  {
    which: "reveals",
    label: "Answers a day",
    unit: "answers a day",
    field: "freeRevealsPerDay",
    suggested: 50,
    checkbox: "Limit answers a signed-in free account can open each day (bank, board, guides)",
  },
  {
    which: "intlReveals",
    label: "Answers a day (intl)",
    unit: "answers a day",
    field: "freeIntlRevealsPerDay",
    suggested: 10,
    checkbox: "Limit answers a signed-in free account can open each day on an intl exam (IMAT; ENEM stays free). Counts the same day's answers as the limit above",
  },
  {
    which: "saves",
    label: "Saved questions",
    unit: "saved questions",
    field: "freeSaveLimit",
    suggested: 100,
    checkbox: "Limit how many questions a free account can save",
  },
  {
    which: "projection",
    label: "Projected score",
    unit: "days free after reveal",
    field: "projectionTrialDays",
    suggested: 7,
    checkbox: "Free for a number of days after the student reveals it, then Premium Pass only",
  },
  {
    which: "practiceTrial",
    label: "7-day Practice Pass trial",
    unit: "days at the answer limit",
    field: "practiceTrialAfterDays",
    suggested: 3,
    checkbox:
      "Offer a free 7-day Practice Pass on a student's Nth day at the answer limit (on 3 such days at most, once per account; nothing is granted until they tap Activate)",
  },
  {
    which: "practiceTests",
    label: "Practice tests a day",
    unit: "tests a day",
    field: "freePracticeTestsPerDay",
    suggested: 1,
    checkbox: "Limit how many practice tests V builds that a free account can start each day (a retake is free)",
  },
  {
    which: "paperDownloads",
    label: "Paper downloads",
    unit: "papers a day",
    field: "mockPapersPerDay",
    suggested: 5,
    checkbox: "Limit how many different papers (past papers and papers built on /browse) ANY account (pass holders and staff) can download each day; a paper's answer key is free, and saved papers in the staff paper builder do not count",
    appliesToAll: true,
  },
];

function LimitRow({
  row,
  settings,
  busy,
  onSave,
}: {
  row: LimitRowSpec;
  settings: PaywallSettings;
  busy: boolean;
  onSave: (which: PaywallLimit, enabled: boolean, limit: number) => Promise<boolean>;
}) {
  const current = settings[row.field] as number | null;
  const [enabled, setEnabled] = useState(current !== null);
  const [limit, setLimit] = useState(String(current ?? row.suggested));
  const id = `limit-${row.which}`;
  const since = row.since ? (settings[row.since] as string | null) : null;

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        void onSave(row.which, enabled, Number(limit));
      }}
      className="space-y-3 py-4 first:pt-0 last:pb-0"
    >
      <p className="text-sm font-medium">{row.label}</p>
      <label className="flex items-center gap-2 text-sm">
        <input
          type="checkbox"
          checked={enabled}
          onChange={(e) => setEnabled(e.target.checked)}
          className="h-4 w-4 rounded border-input focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        />
        {row.checkbox}
      </label>
      <div className="flex flex-wrap items-end gap-3">
        <div className="space-y-1">
          <Label htmlFor={id}>{row.unit}</Label>
          <Input
            id={id}
            type="number"
            min={0}
            step={1}
            value={limit}
            onChange={(e) => setLimit(e.target.value)}
            disabled={!enabled}
            className="w-28"
          />
        </div>
        <Button type="submit" disabled={busy}>
          {busy && <Loader2 className="mr-2 h-4 w-4 animate-spin" aria-hidden />}
          Save
        </Button>
      </div>
      <p className="text-xs text-muted-foreground">
        {current === null
          ? "Off: unlimited for everyone, and the site quotes no number."
          : since
            ? `On since ${new Date(since).toLocaleDateString("en-IN", { dateStyle: "medium" })}: ones started before then do not count. Changing the number keeps that date; switching off and on again resets it.`
            : row.appliesToAll
              ? `On: ${current} ${row.unit}, for every account, pass holders and staff included.`
              : `On: ${current} ${row.unit}. Pass holders and staff are never limited.`}
      </p>
    </form>
  );
}

/**
 * The price of checking one answer sheet (migration 0317). Each student's
 * first sheet is free whatever this says; no pass includes it.
 */
function AnswerCheckPrice({
  pricePaise,
  busy,
  onSave,
}: {
  pricePaise: number;
  busy: boolean;
  onSave: (rupees: number) => Promise<void>;
}) {
  const [rupees, setRupees] = useState(String(pricePaise / 100));
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        void onSave(Number(rupees));
      }}
      className="space-y-3"
    >
      <div className="flex flex-wrap items-end gap-3">
        <div className="space-y-1">
          <Label htmlFor="answer-check-price">Rupees a sheet</Label>
          <Input
            id="answer-check-price"
            type="number"
            min={1}
            max={MAX_ANSWER_CHECK_RUPEES}
            step={1}
            value={rupees}
            onChange={(e) => setRupees(e.target.value)}
            className="w-28"
          />
        </div>
        <Button type="submit" disabled={busy}>
          {busy && <Loader2 className="mr-2 h-4 w-4 animate-spin" aria-hidden />}
          Save
        </Button>
      </div>
      <p className="text-xs text-muted-foreground">
        Now ₹{pricePaise / 100} a sheet. Each student&apos;s first sheet is free, and no pass includes checking. A change
        applies to the next checkout; one already open keeps its price.
      </p>
    </form>
  );
}

const PYQS_TAB_LABELS: Record<PyqsTabMode, { short: string; long: string }> = {
  split: { short: "trial, half and half", long: "Trial: half of signed-in students get the PYQs pages, half get /browse" },
  new: { short: "PYQs pages for everyone", long: "PYQs pages for every signed-in student" },
  old: { short: "/browse for everyone", long: "/browse for every signed-in student (the way back)" },
};

/**
 * Where the header's PYQs tab goes for signed-in students (migration 0341,
 * owner 2026-12-10): the pyqs-tab-2 trial, or one tab for all, with no deploy.
 */
function PyqsTabSwitch({ mode, busy, onSave }: { mode: PyqsTabMode; busy: boolean; onSave: (mode: PyqsTabMode) => Promise<void> }) {
  const [picked, setPicked] = useState<PyqsTabMode>(mode);
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        void onSave(picked);
      }}
      className="space-y-3"
    >
      <fieldset className="space-y-2">
        <legend className="text-sm font-medium">Where the PYQs tab goes</legend>
        {PYQS_TAB_MODES.map((m) => (
          <label key={m} className="flex items-center gap-2 text-sm">
            <input
              type="radio"
              name="pyqs-tab-mode"
              value={m}
              checked={picked === m}
              onChange={() => setPicked(m)}
              className="h-4 w-4 border-input focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            />
            {PYQS_TAB_LABELS[m].long}
          </label>
        ))}
      </fieldset>
      <Button type="submit" disabled={busy || picked === mode}>
        {busy && <Loader2 className="mr-2 h-4 w-4 animate-spin" aria-hidden />}
        Save
      </Button>
      <p className="text-xs text-muted-foreground">
        Now: {PYQS_TAB_LABELS[mode].short}. Signed-in students see a change on their next page load, within a minute.
        Signed-out visitors always get the PYQs pages, and teachers and admins always get /browse.
      </p>
    </form>
  );
}

/** The score calculator's full report price (migration 0325). */
function ScoreReportPrice({ pricePaise, busy, onSave }: { pricePaise: number; busy: boolean; onSave: (rupees: number) => Promise<void> }) {
  const [rupees, setRupees] = useState(String(pricePaise / 100));
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        void onSave(Number(rupees));
      }}
      className="space-y-3"
    >
      <div className="flex flex-wrap items-end gap-3">
        <div className="space-y-1">
          <Label htmlFor="score-report-price">Rupees a report</Label>
          <Input
            id="score-report-price"
            type="number"
            min={1}
            max={MAX_ANSWER_CHECK_RUPEES}
            step={1}
            value={rupees}
            onChange={(e) => setRupees(e.target.value)}
            className="w-28"
          />
        </div>
        <Button type="submit" disabled={busy}>
          {busy && <Loader2 className="mr-2 h-4 w-4 animate-spin" aria-hidden />}
          Save
        </Button>
      </div>
      <p className="text-xs text-muted-foreground">
        Now ₹{pricePaise / 100} a report (RIMC December 2026 calculator). One per student per sitting; no pass includes it.
        A change applies to the next checkout and shows on the calculator at once.
      </p>
    </form>
  );
}

/**
 * The three download-branding switches (migration 0138). They only remove
 * pieces from a branded (pass or free) download; staff downloads are never
 * branded whatever they say.
 */
const BRANDING_SWITCHES: { key: keyof BrandingParts; label: string }[] = [
  { key: "watermark", label: "Watermark: a light diagonal “PYQ Vault” behind every page" },
  { key: "siteUrl", label: "Site address: “www.pyqvault.com” in every page footer (page numbers always print)" },
  { key: "nameLine", label: "Name line: “PYQ Vault” above the paper title (PDF only)" },
];

function BrandingSwitches({
  settings,
  busy,
  onSave,
}: {
  settings: PaywallSettings;
  busy: boolean;
  onSave: (parts: BrandingParts) => Promise<void>;
}) {
  const [parts, setParts] = useState<BrandingParts>({
    watermark: settings.brandWatermark,
    siteUrl: settings.brandSiteUrl,
    nameLine: settings.brandNameLine,
  });
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        void onSave(parts);
      }}
      className="space-y-3 py-4 first:pt-0 last:pb-0"
    >
      <p className="text-sm font-medium">Branding on student downloads</p>
      {BRANDING_SWITCHES.map(({ key, label }) => (
        <label key={key} className="flex items-center gap-2 text-sm">
          <input
            type="checkbox"
            checked={parts[key]}
            onChange={(e) => setParts({ ...parts, [key]: e.target.checked })}
            className="h-4 w-4 rounded border-input focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          />
          {label}
        </label>
      ))}
      <Button type="submit" disabled={busy}>
        {busy && <Loader2 className="mr-2 h-4 w-4 animate-spin" aria-hidden />}
        Save
      </Button>
      <p className="text-xs text-muted-foreground">
        Applies to Premium Pass and free downloads from the next file on. Institute staff downloads are never branded.
      </p>
    </form>
  );
}
