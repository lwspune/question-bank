"use client";

/** A saved paper's title, renamed in place (PATCH /api/teacher/papers/<id>). */
import { useState } from "react";
import { useRouter } from "next/navigation";
import { Check, Loader2, Pencil, X } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { readEditing, writeEditing } from "@/components/teacher/TeacherPaperPill";

export default function RenamePaper({ id, title }: { id: string; title: string }) {
  const router = useRouter();
  const [editing, setEditing] = useState(false);
  const [value, setValue] = useState(title);
  const [saving, setSaving] = useState(false);

  async function save() {
    const next = value.trim();
    if (!next || next === title) {
      setEditing(false);
      setValue(title);
      return;
    }
    setSaving(true);
    try {
      const res = await fetch(`/api/teacher/papers/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title: next }),
      });
      const json = (await res.json().catch(() => ({}))) as { error?: string };
      if (!res.ok) {
        toast.error(json.error ?? "Could not rename. Please try again.");
        return;
      }
      // "Your paper" shows the title of the paper it is editing.
      if (readEditing()?.id === id) writeEditing({ id, title: next });
      toast.success("Paper renamed");
      setEditing(false);
      router.refresh();
    } catch (e) {
      console.error("teacher paper rename failed", e);
      toast.error("Could not rename. Please try again.");
    } finally {
      setSaving(false);
    }
  }

  if (!editing) {
    return (
      <div className="flex min-w-0 items-center gap-2">
        <h1 className="truncate text-2xl font-bold tracking-tight">{title}</h1>
        <Button variant="ghost" size="sm" onClick={() => setEditing(true)} aria-label="Rename this paper">
          <Pencil className="h-4 w-4" aria-hidden />
        </Button>
      </div>
    );
  }
  return (
    <form
      className="flex min-w-0 flex-1 items-center gap-2"
      onSubmit={(e) => {
        e.preventDefault();
        void save();
      }}
    >
      <Input
        aria-label="Paper title"
        value={value}
        maxLength={120}
        onChange={(e) => setValue(e.target.value)}
        autoFocus
        className="max-w-md"
      />
      <Button type="submit" size="sm" disabled={saving} aria-label="Save the title">
        {saving ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden /> : <Check className="h-4 w-4" aria-hidden />}
      </Button>
      <Button
        type="button"
        variant="ghost"
        size="sm"
        onClick={() => {
          setEditing(false);
          setValue(title);
        }}
        aria-label="Cancel renaming"
      >
        <X className="h-4 w-4" aria-hidden />
      </Button>
    </form>
  );
}
