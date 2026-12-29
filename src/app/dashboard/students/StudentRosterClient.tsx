"use client";

import { useMemo, useRef, useState } from "react";
import Link from "next/link";
import { ArrowDown, ArrowUp, ChevronLeft, ChevronRight, ChevronsUpDown, Download } from "lucide-react";
import StatCard from "@/app/dashboard/StatCard";
import WhatsappLink from "@/components/contact/WhatsappLink";
import { checkInMessage } from "@/lib/students/checkIn";
import { EXAM_REGISTRY } from "@/lib/exam/examContext";
import { paginate, visiblePages } from "@/lib/pagination";
import { cn } from "@/lib/utils";
import {
  EXAM_UNSPECIFIED,
  filterRoster,
  formatMobile,
  sortRoster,
  summariseRoster,
  toRosterCsv,
  type DateField,
  type SortDir,
  type SortKey,
  type StudentRosterRow,
  type TimeWindow,
} from "@/lib/students/roster";

/** Stable, locale-independent (avoids hydration drift): YYYY-MM-DD. */
function fmtDate(iso: string | null): string {
  return iso ? iso.slice(0, 10) : "—";
}

const WINDOWS: { id: string; label: string; window: TimeWindow }[] = [
  { id: "all", label: "All time", window: { kind: "all" } },
  { id: "7", label: "7 days", window: { kind: "days", days: 7 } },
  { id: "30", label: "30 days", window: { kind: "days", days: 30 } },
  { id: "90", label: "90 days", window: { kind: "days", days: 90 } },
  { id: "never", label: "Never active", window: { kind: "never" } },
];

/** Rows per table page. The filters, stat cards and CSV still cover every match. */
const PAGE_SIZE = 50;

type Column = { key: SortKey; label: string; help: string; numeric: boolean };

const COLUMNS: Column[] = [
  { key: "name", label: "Student", help: "name", numeric: false },
  { key: "mocksSubmitted", label: "Mocks", help: "mocks submitted", numeric: true },
  { key: "avgPct", label: "Avg %", help: "average score", numeric: true },
  { key: "qsAnswered", label: "Questions", help: "questions answered", numeric: true },
  { key: "notesSubtopics", label: "Notes", help: "notes subtopics touched", numeric: true },
  { key: "bookmarks", label: "Saved", help: "bookmarked questions", numeric: true },
  { key: "lastActive", label: "Last active", help: "last learning action", numeric: true },
  { key: "signedUp", label: "Joined", help: "signup date", numeric: true },
];

export default function StudentRosterClient({ rows }: { rows: StudentRosterRow[] }) {
  const [exams, setExams] = useState<string[]>([]);
  const [windowId, setWindowId] = useState("all");
  const [dateField, setDateField] = useState<DateField>("lastActive");
  const [search, setSearch] = useState("");
  const [teachersOnly, setTeachersOnly] = useState(false);
  const [sortKey, setSortKey] = useState<SortKey>("signedUp");
  const [sortDir, setSortDir] = useState<SortDir>("desc");
  const [page, setPage] = useState(1);
  const tableTop = useRef<HTMLDivElement>(null);

  // One clock for filtering and the summary, so a row can't be "active" for one
  // and not the other. Recomputed per render, which is fine for a day-scale window.
  const now = useMemo(() => new Date(), []);
  const window = WINDOWS.find((w) => w.id === windowId)!.window;

  const visible = useMemo(() => {
    const filtered = filterRoster(rows, { exams, window, dateField, search, teachersOnly }, now);
    return sortRoster(filtered, sortKey, sortDir);
  }, [rows, exams, window, dateField, search, teachersOnly, sortKey, sortDir, now]);

  const summary = useMemo(() => summariseRoster(visible, now), [visible, now]);

  // Clamped, so a page number left over from a wider filter can never show an empty table.
  const shown = paginate(visible, page, PAGE_SIZE);

  /** Bottom pager: bring the table's top back into view, or the new page starts off-screen. */
  function goToPage(p: number, scroll: boolean) {
    setPage(p);
    if (scroll) tableTop.current?.scrollIntoView({ block: "start" });
  }

  function toggleExam(slug: string) {
    setExams((prev) => (prev.includes(slug) ? prev.filter((s) => s !== slug) : [...prev, slug]));
    setPage(1);
  }

  function sortOn(key: SortKey) {
    setPage(1);
    if (key === sortKey) {
      setSortDir((d) => (d === "asc" ? "desc" : "asc"));
    } else {
      setSortKey(key);
      // Names read naturally A→Z; every metric is most interesting at the top.
      setSortDir(key === "name" ? "asc" : "desc");
    }
  }

  function exportCsv() {
    // Exports what is on screen — same filters, same order.
    const blob = new Blob([toRosterCsv(visible)], { type: "text/csv;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `students-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  }

  const filtering = exams.length > 0 || windowId !== "all" || search.trim() !== "" || teachersOnly;

  return (
    <div className="space-y-5">
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
        <StatCard kind="numeric" value={summary.students} label={filtering ? "Students (filtered)" : "Students"} />
        <StatCard kind="numeric" value={summary.activeLast7} label="Active last 7 days" />
        <StatCard kind="numeric" value={summary.neverActive} label="Never active" />
        <StatCard kind="numeric" value={summary.totalMocksSubmitted} label="Mocks submitted" />
        <StatCard kind="text" value={summary.avgPct === null ? "—" : `${summary.avgPct}%`} label="Average score" />
        <StatCard kind="numeric" value={summary.withMobile} label="Mobile captured" />
      </div>

      <div className="space-y-3 rounded-lg border bg-card p-4">
        <div className="flex flex-wrap items-center gap-2">
          <input
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setPage(1);
            }}
            placeholder="Search name, email or mobile…"
            aria-label="Search students"
            className="h-9 min-w-[16rem] flex-1 rounded-md border bg-background px-3 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          />
          <label className="sr-only" htmlFor="date-field">
            Date the time filter applies to
          </label>
          <select
            id="date-field"
            value={dateField}
            onChange={(e) => {
              setDateField(e.target.value as DateField);
              setPage(1);
            }}
            className="h-9 rounded-md border bg-background px-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <option value="lastActive">Active in</option>
            <option value="signedUp">Joined in</option>
          </select>
          <div className="flex flex-wrap gap-1" role="group" aria-label="Time window">
            {WINDOWS.filter((w) => !(w.id === "never" && dateField === "signedUp")).map((w) => (
              <button
                key={w.id}
                type="button"
                aria-pressed={windowId === w.id}
                onClick={() => {
                  setWindowId(w.id);
                  setPage(1);
                }}
                className={`rounded-md border px-2.5 py-1.5 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
                  windowId === w.id ? "border-brand bg-brand text-brand-foreground" : "hover:bg-muted"
                }`}
              >
                {w.label}
              </button>
            ))}
          </div>
          <button
            type="button"
            aria-pressed={teachersOnly}
            onClick={() => {
              setTeachersOnly((v) => !v);
              setPage(1);
            }}
            className={`rounded-md border px-2.5 py-1.5 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
              teachersOnly ? "border-brand bg-brand text-brand-foreground" : "hover:bg-muted"
            }`}
          >
            Says teacher
          </button>
          <button
            type="button"
            onClick={exportCsv}
            className="inline-flex items-center gap-1.5 rounded-md border px-3 py-2 text-sm font-medium hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <Download className="h-4 w-4" aria-hidden /> CSV
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-1" role="group" aria-label="Filter by chosen or guessed exam">
          {EXAM_REGISTRY.map((e) => (
            <ExamChip key={e.slug} label={e.displayName} on={exams.includes(e.slug)} onClick={() => toggleExam(e.slug)} />
          ))}
          {/* Students who never named a target exam are a real, sizeable group —
              they get an explicit bucket rather than silently vanishing. */}
          <ExamChip
            label="Not specified"
            on={exams.includes(EXAM_UNSPECIFIED)}
            onClick={() => toggleExam(EXAM_UNSPECIFIED)}
          />
          {exams.length > 0 && (
            <button
              type="button"
              onClick={() => {
                setExams([]);
                setPage(1);
              }}
              className="ml-1 rounded-md px-2 py-1 text-xs text-muted-foreground underline underline-offset-2 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              Clear
            </button>
          )}
        </div>

        <p className="font-mono text-xs text-muted-foreground">
          {visible.length} of {rows.length} students
        </p>
      </div>

      {visible.length === 0 ? (
        <p className="rounded-lg border border-dashed p-8 text-center text-sm text-muted-foreground">
          No students match these filters.
        </p>
      ) : (
        <div ref={tableTop} className="scroll-mt-4 space-y-3">
          <RosterPager shown={shown} onPage={(p) => goToPage(p, false)} />
          <div className="overflow-x-auto rounded-lg border">
            <table className="w-full min-w-[900px] text-sm">
              <thead className="bg-muted/50 text-xs uppercase tracking-wide text-muted-foreground">
                <tr>
                  {COLUMNS.map((c) => (
                    <SortHeader
                      key={c.key}
                      column={c}
                      active={sortKey === c.key}
                      dir={sortDir}
                      onClick={() => sortOn(c.key)}
                    />
                  ))}
                  <th scope="col" className="px-3 py-2 text-left font-medium">
                    Target exams
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y">
                {shown.items.map((s) => (
                  <tr key={s.id} className="group hover:bg-accent/40">
                    <td className="max-w-[16rem] px-3 py-2">
                      <Link
                        // One per student — 315 rows today, each pointing at a
                        // page that re-reads that student whole. Prefetching the
                        // visible ones is a thundering herd; see
                        // tests/dashboard-students-no-prefetch.test.ts.
                        prefetch={false}
                        href={`/dashboard/students/${s.id}`}
                        className="block min-w-0 rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                      >
                        <span className="block truncate font-medium group-hover:text-brand-accent" title={s.name}>
                          {s.name}
                        </span>
                      </Link>
                      {/* Outside the row link on purpose: an anchor nested in an
                          anchor is invalid HTML, and this one has to be its own. */}
                      <span className="block truncate text-xs text-muted-foreground" title={s.email}>
                        <WhatsappLink mobile={s.mobile} icon={false}>
                          {formatMobile(s.mobile)}
                        </WhatsappLink>{" "}
                        · {s.email}
                      </span>
                      {s.mobile && (
                        <WhatsappLink
                          mobile={s.mobile}
                          text={checkInMessage(s.name, s.checkInExam)}
                          className="mt-1 rounded-md border px-2 py-0.5 text-xs font-medium text-foreground"
                        >
                          Message
                        </WhatsappLink>
                      )}
                    </td>
                    <td className="px-3 py-2 tabular-nums">
                      {s.mocksSubmitted}
                      {s.mocksStarted > s.mocksSubmitted && (
                        <span className="text-xs text-muted-foreground"> /{s.mocksStarted}</span>
                      )}
                    </td>
                    {/* No graded attempt is a dash, never 0% — "not scored yet" is not "scored zero". */}
                    <td className="px-3 py-2 tabular-nums">{s.avgPct === null ? "—" : `${s.avgPct}%`}</td>
                    <td className="px-3 py-2 tabular-nums">{s.qsAnswered.toLocaleString("en-IN")}</td>
                    <td className="px-3 py-2 tabular-nums">
                      {s.notesSubtopics}
                      {s.notesMastered > 0 && (
                        <span className="text-xs text-emerald-600 dark:text-emerald-400"> ·{s.notesMastered}★</span>
                      )}
                    </td>
                    <td className="px-3 py-2 tabular-nums">{s.bookmarks}</td>
                    <td className="px-3 py-2 tabular-nums text-muted-foreground">{fmtDate(s.lastActive)}</td>
                    <td className="px-3 py-2 tabular-nums text-muted-foreground">{fmtDate(s.signedUp)}</td>
                    <td className="px-3 py-2">
                      {s.targetExams.length === 0 ? (
                        s.guessedExam ? (
                          // Dashed + "guess": the student never chose this; it is
                          // our guess (lib/students/rosterExamGuess.ts).
                          <span
                            className="rounded border border-dashed px-1.5 py-0.5 text-[11px] italic text-muted-foreground"
                            title={
                              s.guessedExam.source === "practice"
                                ? "Our guess, from the questions they practised"
                                : "Our guess, from the page they landed on"
                            }
                          >
                            {s.guessedExam.slug} · guess
                          </span>
                        ) : (
                          <span className="text-xs text-muted-foreground">—</span>
                        )
                      ) : (
                        <span className="flex flex-wrap gap-1">
                          {s.targetExams.map((x) => (
                            <span key={x} className="rounded border px-1.5 py-0.5 text-[11px] text-muted-foreground">
                              {x}
                            </span>
                          ))}
                        </span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <RosterPager shown={shown} onPage={(p) => goToPage(p, true)} />
        </div>
      )}
    </div>
  );
}

function RosterPager({
  shown,
  onPage,
}: {
  shown: { page: number; totalPages: number; from: number; to: number; total: number };
  onPage: (page: number) => void;
}) {
  const { page, totalPages, from, to, total } = shown;
  const range = (
    <p className="text-sm tabular-nums text-muted-foreground">
      Showing {from.toLocaleString("en-IN")}–{to.toLocaleString("en-IN")} of {total.toLocaleString("en-IN")}
    </p>
  );
  if (totalPages <= 1) return range;

  return (
    <nav aria-label="Student list pages" className="flex flex-wrap items-center justify-between gap-2">
      {range}
      {/* Phone: Prev / Page X of Y / Next, the /browse pager's compact bar. */}
      <div className="flex items-center gap-2 sm:hidden">
        <PagerButton disabled={page === 1} onClick={() => onPage(page - 1)} label="Previous page">
          <ChevronLeft className="h-4 w-4" aria-hidden />
          <span className="ml-1">Prev</span>
        </PagerButton>
        <span className="text-sm tabular-nums text-muted-foreground">
          Page {page} of {totalPages}
        </span>
        <PagerButton disabled={page === totalPages} onClick={() => onPage(page + 1)} label="Next page">
          <span className="mr-1">Next</span>
          <ChevronRight className="h-4 w-4" aria-hidden />
        </PagerButton>
      </div>
      <div className="hidden items-center gap-1 sm:flex">
        <PagerButton disabled={page === 1} onClick={() => onPage(page - 1)} label="Previous page">
          <ChevronLeft className="h-4 w-4" aria-hidden />
        </PagerButton>
        {visiblePages(page, totalPages).map((p, i) =>
          p === "…" ? (
            <span key={`gap-${i}`} className="px-2 text-sm text-muted-foreground" aria-hidden>
              …
            </span>
          ) : (
            <PagerButton key={p} active={p === page} onClick={() => onPage(p)} label={`Page ${p}`}>
              {p}
            </PagerButton>
          )
        )}
        <PagerButton disabled={page === totalPages} onClick={() => onPage(page + 1)} label="Next page">
          <ChevronRight className="h-4 w-4" aria-hidden />
        </PagerButton>
      </div>
    </nav>
  );
}

function PagerButton({
  active,
  disabled,
  onClick,
  label,
  children,
}: {
  active?: boolean;
  disabled?: boolean;
  onClick: () => void;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-label={label}
      aria-current={active ? "page" : undefined}
      className={cn(
        "inline-flex h-9 min-w-9 items-center justify-center rounded-md px-3 text-sm tabular-nums focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
        active
          ? "bg-primary text-primary-foreground"
          : "border border-input bg-background transition-colors hover:bg-accent",
        disabled && "pointer-events-none opacity-40"
      )}
    >
      {children}
    </button>
  );
}

function ExamChip({ label, on, onClick }: { label: string; on: boolean; onClick: () => void }) {
  return (
    <button
      type="button"
      aria-pressed={on}
      onClick={onClick}
      className={`rounded-full border px-2.5 py-1 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
        on ? "border-brand bg-brand text-brand-foreground" : "hover:bg-muted"
      }`}
    >
      {label}
    </button>
  );
}

function SortHeader({
  column,
  active,
  dir,
  onClick,
}: {
  column: Column;
  active: boolean;
  dir: SortDir;
  onClick: () => void;
}) {
  const Icon = !active ? ChevronsUpDown : dir === "asc" ? ArrowUp : ArrowDown;
  return (
    <th
      scope="col"
      // aria-sort on the header cell is what a screen reader announces.
      aria-sort={active ? (dir === "asc" ? "ascending" : "descending") : "none"}
      className={`px-3 py-2 font-medium ${column.numeric && column.key !== "name" ? "text-left" : "text-left"}`}
    >
      <button
        type="button"
        onClick={onClick}
        className="inline-flex items-center gap-1 rounded-sm uppercase tracking-wide hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        aria-label={`Sort by ${column.help}${active ? (dir === "asc" ? ", currently ascending" : ", currently descending") : ""}`}
      >
        {column.label}
        <Icon className={`h-3.5 w-3.5 ${active ? "text-brand-accent" : "text-muted-foreground/50"}`} aria-hidden />
      </button>
    </th>
  );
}
