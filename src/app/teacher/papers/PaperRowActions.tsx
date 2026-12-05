"use client";

/**
 * A saved paper's actions on the teacher site: open it in the builder to
 * change its questions (loads "Your paper" and remembers which paper it is),
 * or delete it. Used on My papers and on a paper's own page.
 */
import { useState } from "react";
import { useRouter } from "next/navigation";
import { Loader2, Pencil, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { useCart } from "@/lib/cart/CartProvider";
import { writeEditing } from "@/components/teacher/TeacherPaperPill";

export default function PaperRowActions({
  paper,
  afterDelete = "refresh",
}: {
  paper: { id: string; title: string; questionIds: string[] };
  /** "refresh" on the list; "list" on the paper's own page, which no longer exists. */
  afterDelete?: "refresh" | "list";
}) {
  const router = useRouter();
  const cart = useCart();
  const [deleting, setDeleting] = useState(false);

  function edit() {
    cart.replace(paper.questionIds);
    writeEditing({ id: paper.id, title: paper.title });
    router.push("/browse");
  }

  async function remove() {
    if (!window.confirm(`Delete "${paper.title}"? This cannot be undone.`)) return;
    setDeleting(true);
    try {
      const res = await fetch(`/api/teacher/papers/${paper.id}`, { method: "DELETE" });
      const json = (await res.json().catch(() => ({}))) as { error?: string };
      if (!res.ok) {
        toast.error(json.error ?? "Could not delete. Please try again.");
        return;
      }
      toast.success("Paper deleted");
      if (afterDelete === "list") router.push("/papers");
      else router.refresh();
    } catch (e) {
      console.error("teacher paper delete failed", e);
      toast.error("Could not delete. Please try again.");
    } finally {
      setDeleting(false);
    }
  }

  return (
    <div className="flex shrink-0 gap-2">
      <Button variant="outline" size="sm" onClick={edit} aria-label={`Change the questions in ${paper.title}`}>
        <Pencil className="h-4 w-4" aria-hidden />
        Edit questions
      </Button>
      <Button variant="ghost" size="sm" onClick={remove} disabled={deleting} aria-label={`Delete ${paper.title}`}>
        {deleting ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden /> : <Trash2 className="h-4 w-4" aria-hidden />}
        <span className="sr-only sm:not-sr-only">Delete</span>
      </Button>
    </div>
  );
}
