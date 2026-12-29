"use client";

/**
 * The Set homework form: where the questions come from, the list to check and
 * trim, then which batches and by when. The list can be filled more than once
 * (a chapter, then a few from the cart), so each source ADDS to it.
 */
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Loader2, X } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import KatexRenderer from "@/components/math/KatexRenderer";
import { useCart } from "@/lib/cart/CartProvider";
import { cn } from "@/lib/utils";
import { safeSnippet } from "@/lib/text/safeSnippet";
import { isWrittenFormat, MAX_HOMEWORK_QUESTIONS, MAX_HOMEWORK_TITLE, questionMix } from "@/lib/homework/core";
import { defaultDueLocal, mixText } from "@/lib/homework/view";
import type { PickedQuestion } from "@/lib/homework/service";

type Option = { id: string; name: string };
type Source = "chapter" | "cart" | "paper";

const FIELD =
  "h-11 w-full rounded-md border border-input bg-background px-3 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:opacity-50";

async function readItems(query: string): Promise<Option[]> {
  const res = await fetch(`/api/homework/taxonomy?${query}`);
  const json = (await res.json().catch(() => ({}))) as { items?: Option[]; error?: string };
  if (!res.ok) throw new Error(json.error ?? "Could not load the list.");
  return json.items ?? [];
}

export default function NewHomework({
  batches,
  papers,
  exams,
  batchId,
  batchExamId,
  paperId,
  fromCart,
}: {
  batches: Option[];
  papers: { id: string; title: string; count: number }[];
  exams: Option[];
  batchId: string | null;
  batchExamId: string | null;
  paperId: string | null;
  fromCart: boolean;
}) {
  const router = useRouter();
  const cart = useCart();
  const [source, setSource] = useState<Source>(paperId ? "paper" : fromCart ? "cart" : "chapter");
  const [paper, setPaper] = useState(paperId ?? "");
  const [examId, setExamId] = useState(batchExamId ?? "");
  const [subjects, setSubjects] = useState<Option[]>([]);
  const [subjectId, setSubjectId] = useState("");
  const [chapters, setChapters] = useState<Option[]>([]);
  const [chapterId, setChapterId] = useState("");
  const [count, setCount] = useState("10");
  const [markedOnly, setMarkedOnly] = useState(true);
  const [questions, setQuestions] = useState<PickedQuestion[]>([]);
  const [chosen, setChosen] = useState<string[]>(batchId ? [batchId] : []);
  const [title, setTitle] = useState("");
  const [due, setDue] = useState("");
  const [note, setNote] = useState("");
  const [busy, setBusy] = useState<"add" | "open" | "draft" | null>(null);

  /** The cart's questions went into this homework, so it empties once saved. */
  const cartUsed = useRef(false);

  // The browser's clock, so it is set after the page loads.
  useEffect(() => setDue(defaultDueLocal()), []);

  useEffect(() => {
    setSubjects([]);
    setSubjectId("");
    if (!examId) return;
    let off = false;
    readItems(`exam=${examId}`)
      .then((s) => !off && setSubjects(s))
      .catch((e: Error) => toast.error(e.message));
    return () => {
      off = true;
    };
  }, [examId]);

  useEffect(() => {
    setChapters([]);
    setChapterId("");
    if (!subjectId) return;
    let off = false;
    readItems(`subject=${subjectId}`)
      .then((c) => !off && setChapters(c))
      .catch((e: Error) => toast.error(e.message));
    return () => {
      off = true;
    };
  }, [subjectId]);

  async function add(body: Record<string, unknown>, suggestedTitle: string) {
    if ("ids" in body) cartUsed.current = true;
    setBusy("add");
    try {
      const res = await fetch("/api/homework/questions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
      const json = (await res.json().catch(() => ({}))) as { questions?: PickedQuestion[]; short?: boolean; error?: string };
      if (!res.ok || !json.questions) {
        toast.error(json.error ?? "Could not load the questions.");
        return;
      }
      const have = new Set(questions.map((q) => q.id));
      const fresh = json.questions.filter((q) => !have.has(q.id) && !q.isPrivate && !q.cancelled);
      const left = json.questions.filter((q) => q.isPrivate || q.cancelled).length;
      const room = MAX_HOMEWORK_QUESTIONS - questions.length;
      setQuestions([...questions, ...fresh.slice(0, room)]);
      if (!title && suggestedTitle && fresh.length > 0) setTitle(suggestedTitle.slice(0, MAX_HOMEWORK_TITLE));
      if (left > 0) toast.info(`${left} left out: students cannot open private or cancelled questions.`);
      if (fresh.length > room) toast.info(`Homework holds ${MAX_HOMEWORK_QUESTIONS} questions, so ${fresh.length - room} did not fit.`);
      else if (json.short) toast.info("This chapter has no more questions that these batches have not had.");
      else if (fresh.length === 0 && left === 0) toast.info("Nothing new to add.");
    } catch {
      toast.error("Could not reach the server. Please try again.");
    } finally {
      setBusy(null);
    }
  }

  function addFromSource() {
    if (source === "cart") return add({ ids: cart.ids }, "");
    if (source === "paper") return add({ paperId: paper }, papers.find((p) => p.id === paper)?.title ?? "");
    return add(
      { chapterId, count: Number(count), markedOnly, batchIds: chosen, have: questions.map((q) => q.id) },
      chapters.find((c) => c.id === chapterId)?.name ?? ""
    );
  }

  // Opened from the cart or a saved paper: its questions are already there.
  const filled = useRef(false);
  useEffect(() => {
    if (filled.current) return;
    if (fromCart && cart.hydrated && cart.count > 0) {
      filled.current = true;
      void add({ ids: cart.ids }, "");
    } else if (paperId) {
      filled.current = true;
      void add({ paperId }, papers.find((p) => p.id === paperId)?.title ?? "");
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [cart.hydrated]);

  async function save(state: "open" | "draft") {
    if (!due) return;
    setBusy(state);
    try {
      const res = await fetch("/api/homework", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "create",
          title,
          questionIds: questions.map((q) => q.id),
          batchIds: chosen,
          dueAt: new Date(due).toISOString(),
          note,
          state,
        }),
      });
      const json = (await res.json().catch(() => ({}))) as { assignmentIds?: string[]; error?: string };
      if (!res.ok || !json.assignmentIds) {
        toast.error(json.error ?? "Could not save.");
        setBusy(null);
        return;
      }
      toast.success(state === "draft" ? "Saved as a draft. Students cannot see it yet." : "Homework set. Students can see it now.");
      if (cartUsed.current) cart.clear();
      router.push(json.assignmentIds.length === 1 ? `/dashboard/homework/${json.assignmentIds[0]}` : "/dashboard/homework");
      router.refresh();
    } catch {
      toast.error("Could not reach the server. Please try again.");
      setBusy(null);
    }
  }

  if (batches.length === 0) {
    return (
      <div className="rounded-lg border bg-card p-6">
        <p className="font-medium">Make a batch first</p>
        <p className="mt-1 text-sm text-muted-foreground">Homework goes to a batch of students, who join with a link you share.</p>
        <Button asChild variant="brand" className="mt-4">
          <Link href="/dashboard/batches">Go to batches</Link>
        </Button>
      </div>
    );
  }

  const canAdd = source === "cart" ? cart.count > 0 : source === "paper" ? paper !== "" : chapterId !== "" && Number(count) > 0;
  const ready = questions.length > 0 && chosen.length > 0 && title.trim() !== "" && due !== "";
  const missing =
    questions.length === 0
      ? "Add at least one question."
      : chosen.length === 0
        ? "Pick a batch."
        : title.trim() === ""
          ? "Give it a name."
          : null;

  return (
    <form
      className="space-y-6"
      onSubmit={(e) => {
        e.preventDefault();
        if (ready && !busy) void save("open");
      }}
    >
      <section className="rounded-lg border bg-card p-4 sm:p-6" aria-labelledby="hw-questions">
        <h2 id="hw-questions" className="text-base font-semibold">
          Questions
        </h2>
        <div role="group" aria-label="Add questions from" className="mt-3 flex flex-wrap gap-2">
          {(
            [
              ["chapter", "A chapter"],
              ["cart", cart.hydrated && cart.count > 0 ? `Picked in the bank (${cart.count})` : "Picked in the bank"],
              ["paper", "A saved paper"],
            ] as const
          ).map(([key, label]) => (
            <button
              key={key}
              type="button"
              aria-pressed={source === key}
              onClick={() => setSource(key)}
              className={cn(
                "min-h-11 rounded-full border px-4 text-sm font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                source === key ? "border-brand-accent text-brand-accent" : "text-muted-foreground hover:text-foreground"
              )}
            >
              {label}
            </button>
          ))}
        </div>

        <div className="mt-4 space-y-3">
          {source === "chapter" && (
            <>
              <div className="grid gap-3 sm:grid-cols-3">
                <Pick label="Exam" value={examId} onChange={setExamId} options={exams} />
                <Pick label="Subject" value={subjectId} onChange={setSubjectId} options={subjects} disabled={!examId} />
                <Pick label="Chapter" value={chapterId} onChange={setChapterId} options={chapters} disabled={!subjectId} />
              </div>
              <div className="flex flex-wrap items-end gap-4">
                <label className="grid gap-1 text-sm font-medium">
                  How many
                  <Input
                    type="number"
                    inputMode="numeric"
                    min={1}
                    max={MAX_HOMEWORK_QUESTIONS}
                    value={count}
                    onChange={(e) => setCount(e.target.value)}
                    className="h-11 w-24"
                  />
                </label>
                <label className="flex min-h-11 items-center gap-2 text-sm">
                  <input
                    type="checkbox"
                    checked={markedOnly}
                    onChange={(e) => setMarkedOnly(e.target.checked)}
                    className="h-4 w-4 accent-brand focus-visible:ring-2 focus-visible:ring-ring"
                  />
                  Leave out written questions
                </label>
              </div>
            </>
          )}
          {source === "cart" && cart.hydrated && cart.count === 0 && (
            <p className="text-sm text-muted-foreground">
              Nothing picked yet.{" "}
              <Link
                href="/browse"
                className="font-medium text-brand-accent underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                Open the question bank
              </Link>
              , add the questions you want, then tap Set as homework in your paper.
            </p>
          )}
          {source === "paper" &&
            (papers.length === 0 ? (
              <p className="text-sm text-muted-foreground">No saved papers with questions yet.</p>
            ) : (
              <Pick
                label="Paper"
                value={paper}
                onChange={setPaper}
                options={papers.map((p) => ({ id: p.id, name: `${p.title} (${p.count})` }))}
              />
            ))}
          <Button type="button" variant="outline" className="h-11" disabled={!canAdd || busy !== null} onClick={() => void addFromSource()}>
            {busy === "add" && <Loader2 className="h-4 w-4 animate-spin" aria-hidden />}
            Add questions
          </Button>
        </div>

        {questions.length > 0 && (
          <>
            <div className="mt-6 flex items-center justify-between gap-3 border-t pt-4">
              <p className="text-sm font-medium">{mixText(questionMix(questions.map((q) => q.format)))}</p>
              <Button type="button" variant="tertiary" size="sm" onClick={() => setQuestions([])}>
                Remove all
              </Button>
            </div>
            <ol className="mt-2 max-h-96 divide-y overflow-y-auto rounded-lg border">
              {questions.map((q, i) => (
                <li key={q.id} className="flex items-start gap-3 p-3">
                  <span className="w-6 shrink-0 pt-0.5 text-right text-sm tabular-nums text-muted-foreground">{i + 1}</span>
                  <div className="min-w-0 flex-1">
                    <div className="overflow-x-auto font-serif text-sm leading-snug">
                      <KatexRenderer text={safeSnippet(q.text, 160)} />
                    </div>
                    <p className="mt-1 text-xs text-muted-foreground">
                      {q.chapter}
                      {isWrittenFormat(q.format) && " · Written, not marked"}
                    </p>
                  </div>
                  <Button
                    type="button"
                    variant="ghost"
                    size="iconTap"
                    aria-label={`Remove question ${i + 1}`}
                    onClick={() => setQuestions(questions.filter((x) => x.id !== q.id))}
                  >
                    <X className="h-4 w-4" aria-hidden />
                  </Button>
                </li>
              ))}
            </ol>
          </>
        )}
      </section>

      <section className="space-y-4 rounded-lg border bg-card p-4 sm:p-6" aria-labelledby="hw-details">
        <h2 id="hw-details" className="text-base font-semibold">
          Who and when
        </h2>
        <fieldset>
          <legend className="text-sm font-medium">Batches</legend>
          <div className="mt-1 flex flex-wrap gap-x-6">
            {batches.map((b) => (
              <label key={b.id} className="flex min-h-11 items-center gap-2 text-sm">
                <input
                  type="checkbox"
                  checked={chosen.includes(b.id)}
                  onChange={(e) => setChosen(e.target.checked ? [...chosen, b.id] : chosen.filter((x) => x !== b.id))}
                  className="h-4 w-4 accent-brand focus-visible:ring-2 focus-visible:ring-ring"
                />
                {b.name}
              </label>
            ))}
          </div>
        </fieldset>
        <div className="grid gap-4 sm:grid-cols-2">
          <label className="grid gap-1 text-sm font-medium">
            Name
            <Input
              value={title}
              maxLength={MAX_HOMEWORK_TITLE}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Trigonometry, set 1"
              className="h-11 font-normal"
            />
          </label>
          <label className="grid gap-1 text-sm font-medium">
            Due
            <input type="datetime-local" value={due} onChange={(e) => setDue(e.target.value)} className={cn(FIELD, "font-normal dark:[color-scheme:dark]")} />
          </label>
        </div>
        <label className="grid gap-1 text-sm font-medium">
          Note for students (optional)
          <Input value={note} maxLength={200} onChange={(e) => setNote(e.target.value)} className="h-11 font-normal" />
        </label>
      </section>

      <div className="flex flex-wrap items-center gap-3">
        <Button type="submit" variant="brand" size="lg" disabled={!ready || busy !== null}>
          {busy === "open" && <Loader2 className="h-4 w-4 animate-spin" aria-hidden />}
          Set homework
        </Button>
        <Button type="button" variant="outline" size="lg" disabled={!ready || busy !== null} onClick={() => void save("draft")}>
          {busy === "draft" && <Loader2 className="h-4 w-4 animate-spin" aria-hidden />}
          Save as draft
        </Button>
        {missing && <p className="text-sm text-muted-foreground">{missing}</p>}
      </div>
    </form>
  );
}

function Pick({
  label,
  value,
  onChange,
  options,
  disabled = false,
}: {
  label: string;
  value: string;
  onChange: (id: string) => void;
  options: Option[];
  disabled?: boolean;
}) {
  return (
    <label className="grid min-w-0 gap-1 text-sm font-medium">
      {label}
      <select value={value} disabled={disabled} onChange={(e) => onChange(e.target.value)} className={cn(FIELD, "font-normal")}>
        <option value="">Choose</option>
        {options.map((o) => (
          <option key={o.id} value={o.id}>
            {o.name}
          </option>
        ))}
      </select>
    </label>
  );
}
