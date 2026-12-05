"use client";

/**
 * "Your paper" on the teacher site (TEACHER_SITE_SPEC.md Phase 2): the
 * questions a teacher has ticked (the site cart, kept in this browser), with
 * Save to My papers and Download. A saved paper opened for editing loads its
 * questions here and remembers which paper it is, so Save updates it.
 */
import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { FileText, Loader2, Save, Trash2, X } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { useCart } from "@/lib/cart/CartProvider";
import { teacherAuthNext } from "@/lib/sites/teacher";
import TeacherDownload, { type TeacherDownloadAccess } from "./TeacherDownload";

const EDITING_KEY = "qb:teacher:editing:v1";

export type EditingPaper = { id: string; title: string };

/** The saved paper this browser is editing, if any. */
export function readEditing(): EditingPaper | null {
  try {
    const raw = window.localStorage.getItem(EDITING_KEY);
    const v = raw ? (JSON.parse(raw) as Partial<EditingPaper>) : null;
    return v && typeof v.id === "string" && typeof v.title === "string" ? { id: v.id, title: v.title } : null;
  } catch {
    return null;
  }
}

export function writeEditing(p: EditingPaper | null): void {
  try {
    if (p) window.localStorage.setItem(EDITING_KEY, JSON.stringify(p));
    else window.localStorage.removeItem(EDITING_KEY);
  } catch {
    // Private mode: editing is remembered for this page only.
  }
}

export default function TeacherPaperPill({
  access,
  isTeacher,
  raised = false,
}: {
  access: TeacherDownloadAccess;
  /** Sit above the chat bar on the builder page (Phase 3). */
  raised?: boolean;
  /** Signed in with a teacher account (saving needs one). */
  isTeacher: boolean;
}) {
  const cart = useCart();
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState<EditingPaper | null>(null);
  const [title, setTitle] = useState("Question paper");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    const e = readEditing();
    setEditing(e);
    if (e) setTitle(e.title);
  }, []);

  if (!cart.hydrated || (cart.count === 0 && !editing)) return null;

  async function save() {
    setSaving(true);
    try {
      const body = JSON.stringify({ title: title.trim() || "Question paper", questionIds: cart.ids });
      const res = editing
        ? await fetch(`/api/teacher/papers/${editing.id}`, { method: "PATCH", headers: { "Content-Type": "application/json" }, body })
        : await fetch("/api/teacher/papers", { method: "POST", headers: { "Content-Type": "application/json" }, body });
      const json = (await res.json().catch(() => ({}))) as { error?: string; paper?: { id: string; title: string } };
      if (!res.ok) {
        toast.error(json.error ?? "Could not save. Please try again.");
        return;
      }
      const saved = editing ? { id: editing.id, title: title.trim() || "Question paper" } : json.paper!;
      setEditing(saved);
      writeEditing(saved);
      toast.success(editing ? "Paper saved" : "Saved to My papers");
      router.refresh();
    } catch (e) {
      console.error("teacher paper save failed", e);
      toast.error("Could not save. Please try again.");
    } finally {
      setSaving(false);
    }
  }

  function startNew() {
    cart.clear();
    setEditing(null);
    writeEditing(null);
    setTitle("Question paper");
    setOpen(false);
  }

  const n = cart.count;
  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label={`Your paper: ${n} question${n === 1 ? "" : "s"}. Open to save or download.`}
        style={raised ? { bottom: "calc(var(--teacher-chat-dock, 0px) + 0.75rem)" } : undefined}
        className={`fixed ${raised ? "" : "bottom-4"} left-1/2 z-40 inline-flex -translate-x-1/2 items-center gap-2 whitespace-nowrap rounded-full bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground shadow-lg transition-transform hover:scale-[1.02] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 motion-reduce:transition-none`}
      >
        <FileText className="h-4 w-4" aria-hidden />
        {editing ? `${editing.title}: ` : "Your paper: "}
        {n} question{n === 1 ? "" : "s"}
      </button>

      <Sheet open={open} onOpenChange={setOpen}>
        <SheetContent side="bottom" className="mx-auto max-w-lg rounded-t-2xl">
          <SheetHeader>
            <SheetTitle>{editing ? "Editing a saved paper" : "Your paper"}</SheetTitle>
          </SheetHeader>
          <div className="mt-4 space-y-4">
            <p className="text-sm text-muted-foreground">
              {n} question{n === 1 ? "" : "s"} picked, in the order you ticked them. Tick or untick questions on the
              page to change it.
            </p>
            <div className="space-y-1.5">
              <Label htmlFor="teacher-pill-title">Paper title</Label>
              <Input id="teacher-pill-title" value={title} maxLength={120} onChange={(e) => setTitle(e.target.value)} />
            </div>
            <div className="flex flex-wrap gap-2">
              {isTeacher ? (
                <Button onClick={save} disabled={saving || n === 0}>
                  {saving ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden /> : <Save className="h-4 w-4" aria-hidden />}
                  {editing ? "Save changes" : "Save to My papers"}
                </Button>
              ) : (
                <Button asChild variant="outline">
                  <Link href={`/login?next=${encodeURIComponent(teacherAuthNext("/browse"))}`}>Sign in to save</Link>
                </Button>
              )}
              <TeacherDownload
                source={{ questionIds: cart.ids }}
                count={n}
                access={access}
                defaultTitle={title.trim() || "Question paper"}
              />
            </div>
            <div className="flex flex-wrap items-center justify-between gap-2 border-t pt-3 text-sm">
              <Link href="/papers" className="font-medium text-brand-accent underline-offset-4 hover:underline">
                My papers
              </Link>
              <div className="flex gap-2">
                {n > 0 && (
                  <Button variant="ghost" size="sm" onClick={() => cart.clear()}>
                    <Trash2 className="h-4 w-4" aria-hidden />
                    Untick all
                  </Button>
                )}
                {editing && (
                  <Button variant="ghost" size="sm" onClick={startNew}>
                    <X className="h-4 w-4" aria-hidden />
                    Start a new paper
                  </Button>
                )}
              </div>
            </div>
          </div>
        </SheetContent>
      </Sheet>
    </>
  );
}
