"use client";

/**
 * The chat bar on the teacher site's "Make a paper" page (TEACHER_SITE_SPEC.md
 * Phase 3). The teacher types "20 NDA Maths questions on Trigonometry, 5 hard";
 * /api/teacher/chat picks real past questions and sends back the new paper,
 * which replaces "Your paper" (the site cart). Undo puts the paper back as it
 * was before the last change. The conversation is kept in this browser
 * (localStorage, like "Your paper" itself) until "New chat", so a teacher who
 * comes back sees how the paper was built and follow-ups like "make 3 of them
 * harder" still work; the server reads its own copy of the conversation
 * (the last few messages), never this one.
 */
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Loader2, MessageSquarePlus, RotateCcw, SendHorizontal, Sparkles, X } from "lucide-react";
import { toast } from "sonner";
import MathText from "@/components/chat/MathText";
import { Button } from "@/components/ui/button";
import { useCart } from "@/lib/cart/CartProvider";
import { teacherAuthNext } from "@/lib/sites/teacher";

const STORAGE_KEY = "qb:teacher:chat:v1";
const MAX_CHARS = 1000;

type Added = { id: string; chapter: string; year: number | null; difficulty: string; snippet: string };
type Turn = { id: string; role: "teacher" | "chat"; text: string; added?: Added[]; removed?: number; isError?: boolean; offerPlan?: boolean };
type Stored = { conversationId: string; turns: Turn[] };
type Allowance = { used: number; limit: number };

function newConversation(): Stored {
  return { conversationId: crypto.randomUUID(), turns: [] };
}

function readStored(): Stored {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    const v = raw ? (JSON.parse(raw) as Partial<Stored>) : null;
    if (v && typeof v.conversationId === "string" && Array.isArray(v.turns)) return { conversationId: v.conversationId, turns: v.turns };
  } catch {
    // Private mode: the conversation lasts this page only.
  }
  return newConversation();
}

function writeStored(s: Stored): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify({ ...s, turns: s.turns.slice(-30) }));
  } catch {
    // Private mode or quota: nothing to keep.
  }
}

export default function TeacherChatBar({ examId, signedIn }: { examId: string | null; signedIn: boolean }) {
  const cart = useCart();
  const [conv, setConv] = useState<Stored | null>(null);
  const [open, setOpen] = useState(false);
  const [text, setText] = useState("");
  const [sending, setSending] = useState(false);
  const [allowance, setAllowance] = useState<Allowance | null>(null);
  const [undo, setUndo] = useState<string[] | null>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const dockRef = useRef<HTMLDivElement>(null);

  // "Your paper" sits just above the bar whatever its height (TeacherPaperPill `raised`).
  useEffect(() => {
    const el = dockRef.current;
    if (!el) return;
    const root = document.documentElement;
    const set = () => root.style.setProperty("--teacher-chat-dock", `${el.offsetHeight}px`);
    set();
    const ro = new ResizeObserver(set);
    ro.observe(el);
    return () => {
      ro.disconnect();
      root.style.removeProperty("--teacher-chat-dock");
    };
  }, []);

  useEffect(() => {
    const s = readStored();
    setConv(s);
    if (s.turns.length > 0) setOpen(true);
  }, []);

  useEffect(() => {
    if (!signedIn) return;
    let live = true;
    fetch("/api/teacher/chat", { cache: "no-store" })
      .then((r) => (r.ok ? r.json() : null))
      .then((j: { allowance?: Allowance } | null) => {
        if (live && j?.allowance) setAllowance(j.allowance);
      })
      .catch((e) => console.error("teacher chat allowance failed", e));
    return () => {
      live = false;
    };
  }, [signedIn]);

  useEffect(() => {
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight });
  }, [conv?.turns.length, open]);

  function update(next: Stored) {
    setConv(next);
    writeStored(next);
  }

  async function send(e?: React.FormEvent) {
    e?.preventDefault();
    const message = text.trim();
    if (!message || sending || !conv || !cart.hydrated) return;
    const before = [...cart.ids];
    const asked: Stored = { ...conv, turns: [...conv.turns, { id: crypto.randomUUID(), role: "teacher", text: message }] };
    update(asked);
    setText("");
    setOpen(true);
    setSending(true);
    try {
      const res = await fetch("/api/teacher/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message, conversationId: conv.conversationId, paperIds: before, examId }),
      });
      const json = (await res.json().catch(() => ({}))) as {
        reply?: string;
        paper?: string[];
        added?: Added[];
        removed?: number;
        allowance?: Allowance;
        error?: string;
        offerPlan?: boolean;
      };
      if (json.allowance) setAllowance(json.allowance);
      if (!res.ok || !json.reply || !json.paper) {
        const error = json.error ?? "The chat could not answer just now. Please try again.";
        update({ ...asked, turns: [...asked.turns, { id: crypto.randomUUID(), role: "chat", text: error, isError: true, offerPlan: json.offerPlan }] });
        toast.error(error);
        return;
      }
      const changed = json.paper.length !== before.length || json.paper.some((id, i) => id !== before[i]);
      if (changed) {
        cart.replace(json.paper);
        setUndo(before);
        toast.success(`Paper updated: ${json.paper.length} question${json.paper.length === 1 ? "" : "s"}`);
      }
      update({
        ...asked,
        turns: [...asked.turns, { id: crypto.randomUUID(), role: "chat", text: json.reply, added: json.added, removed: json.removed }],
      });
    } catch (err) {
      console.error("teacher chat send failed", err);
      const error = "Could not reach the chat. Check your connection and try again.";
      update({ ...asked, turns: [...asked.turns, { id: crypto.randomUUID(), role: "chat", text: error, isError: true }] });
      toast.error(error);
    } finally {
      setSending(false);
      inputRef.current?.focus();
    }
  }

  function undoLast() {
    if (!undo) return;
    cart.replace(undo);
    setUndo(null);
    toast.success(`Undone: the paper has ${undo.length} question${undo.length === 1 ? "" : "s"} again`);
  }

  function startOver() {
    update(newConversation());
    setUndo(null);
  }

  const left = allowance ? Math.max(0, allowance.limit - allowance.used) : null;
  const turns = conv?.turns ?? [];

  return (
    <div
      ref={dockRef}
      className="fixed inset-x-0 bottom-0 z-40 border-t bg-background/95 shadow-[0_-4px_16px_rgba(15,29,74,0.08)] backdrop-blur supports-[backdrop-filter]:bg-background/85">
      <div className="mx-auto max-w-3xl px-3 sm:px-4">
        {open && turns.length > 0 && (
          <section aria-label="Chat" className="border-b">
            <div className="flex items-center justify-between gap-2 py-2">
              <span className="text-sm font-semibold">Paper chat</span>
              <div className="flex items-center gap-1">
                {undo && (
                  <Button type="button" variant="ghost" size="sm" onClick={undoLast}>
                    <RotateCcw className="h-4 w-4" aria-hidden />
                    Undo last change
                  </Button>
                )}
                <Button type="button" variant="ghost" size="sm" onClick={startOver} aria-label="Start a new chat">
                  <MessageSquarePlus className="h-4 w-4" aria-hidden />
                  <span className="hidden sm:inline">New chat</span>
                </Button>
                <Button type="button" variant="ghost" size="sm" onClick={() => setOpen(false)} aria-label="Hide the chat">
                  <X className="h-4 w-4" aria-hidden />
                </Button>
              </div>
            </div>
            <div ref={listRef} className="max-h-[40vh] sm:max-h-[45vh] space-y-3 overflow-y-auto pb-3" aria-live="polite">
              {turns.map((t, i) => (
                <TurnView key={t.id} turn={t} latest={i === turns.length - 1} />
              ))}
              {sending && (
                <p className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Loader2 className="h-4 w-4 animate-spin" aria-hidden />
                  Picking questions…
                </p>
              )}
            </div>
          </section>
        )}

        {signedIn ? (
          <form onSubmit={send} className="flex items-end gap-2 py-2.5">
            {!open && turns.length > 0 && (
              <Button type="button" variant="outline" size="sm" className="mb-0.5 shrink-0" onClick={() => setOpen(true)}>
                Show chat
              </Button>
            )}
            <label htmlFor="teacher-chat-input" className="sr-only">
              Ask for questions
            </label>
            <textarea
              id="teacher-chat-input"
              ref={inputRef}
              value={text}
              rows={1}
              maxLength={MAX_CHARS}
              disabled={sending}
              placeholder="e.g. 20 questions on Trigonometry, 2018 to 2024, 5 hard"
              onChange={(e) => setText(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && !e.shiftKey) {
                  e.preventDefault();
                  void send();
                }
              }}
              className="max-h-32 min-h-10 flex-1 resize-none rounded-xl border bg-card px-3 py-2 text-sm shadow-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            />
            <Button type="submit" size="icon" disabled={sending || !text.trim() || left === 0} aria-label="Send">
              {sending ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden /> : <SendHorizontal className="h-4 w-4" aria-hidden />}
            </Button>
          </form>
        ) : (
          <div className="flex flex-wrap items-center justify-between gap-2 py-3 text-sm">
            <span className="flex items-center gap-2 text-muted-foreground">
              <Sparkles className="h-4 w-4 shrink-0 text-brand-accent" aria-hidden />
              Ask for questions in plain words and the chat adds them to your paper.
            </span>
            <Button asChild size="sm">
              <Link href={`/login?next=${encodeURIComponent(teacherAuthNext("/browse"))}`}>Sign in to ask</Link>
            </Button>
          </div>
        )}
        {signedIn && left !== null && (
          <p className="-mt-1 pb-2 text-xs text-muted-foreground">
            {left === 0 ? "No messages left today. They come back at midnight, India time." : `${left} of ${allowance!.limit} messages left today.`}{" "}
            It picks real past questions only; check the paper before you print it.
          </p>
        )}
      </div>
    </div>
  );
}

function TurnView({ turn, latest }: { turn: Turn; latest: boolean }) {
  if (turn.role === "teacher") {
    return (
      <div className="flex justify-end">
        <p className="max-w-[85%] whitespace-pre-wrap rounded-2xl rounded-br-sm bg-primary px-3 py-2 text-sm text-primary-foreground">{turn.text}</p>
      </div>
    );
  }
  return (
    <div className="max-w-[92%] space-y-2">
      <p className={`whitespace-pre-wrap rounded-2xl rounded-bl-sm border px-3 py-2 text-sm ${turn.isError ? "border-destructive/40 text-destructive" : "bg-card"}`}>
        {turn.text}
        {turn.offerPlan && (
          <>
            {" "}
            <Link href="/pricing" className="font-medium text-brand-accent underline-offset-4 hover:underline">
              The Teacher Plan gives 100 a day.
            </Link>
          </>
        )}
      </p>
      {turn.added && turn.added.length > 0 && (
        <details open={latest} className="rounded-xl border bg-muted/30 px-3 py-2 text-sm">
          <summary className="cursor-pointer font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
            {turn.added.length} question{turn.added.length === 1 ? "" : "s"} added
          </summary>
          <ol className="mt-2 space-y-1.5">
            {turn.added.map((a) => (
              <li key={a.id} className="leading-snug">
                <span className="text-xs font-medium text-muted-foreground">
                  {[a.chapter, a.year, a.difficulty.toLowerCase()].filter(Boolean).join(" · ")}
                </span>
                <br />
                <span className="font-serif">
                  <MathText text={a.snippet} />
                </span>
              </li>
            ))}
          </ol>
        </details>
      )}
    </div>
  );
}
