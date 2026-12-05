"use client";

/**
 * The teacher's name and logo form (POST /api/teacher/settings). The logo is
 * checked here for size and type so a wrong file is named at once; the server
 * checks it again by its real first bytes.
 */
import { useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ImageUp, Loader2, Save, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

const MAX_BYTES = 512_000;

export default function SettingsForm({
  initialName,
  hasLogo,
  hasPlan,
}: {
  initialName: string;
  hasLogo: boolean;
  hasPlan: boolean;
}) {
  const router = useRouter();
  const fileRef = useRef<HTMLInputElement>(null);
  const [name, setName] = useState(initialName);
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(hasLogo ? "/api/teacher/logo" : null);
  const [removeLogo, setRemoveLogo] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  function pick(f: File | null) {
    setError(null);
    if (!f) return;
    if (f.size > MAX_BYTES) {
      setError("The logo must be 500 KB or smaller.");
      return;
    }
    if (f.type !== "image/png" && f.type !== "image/jpeg") {
      setError("The logo must be a PNG or JPEG picture.");
      return;
    }
    setFile(f);
    setRemoveLogo(false);
    setPreview(URL.createObjectURL(f));
  }

  async function save(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    setError(null);
    try {
      const form = new FormData();
      form.set("name", name);
      if (file) form.set("logo", file);
      else if (removeLogo) form.set("removeLogo", "1");
      const res = await fetch("/api/teacher/settings", { method: "POST", body: form });
      const json = (await res.json().catch(() => ({}))) as { error?: string };
      if (!res.ok) {
        const msg = json.error ?? "Could not save. Please try again.";
        setError(msg);
        toast.error(msg);
        return;
      }
      toast.success("Saved");
      setFile(null);
      router.refresh();
    } catch (err) {
      console.error("teacher settings save failed", err);
      setError("Could not save. Please try again.");
      toast.error("Could not save. Please try again.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <form onSubmit={save} className="mt-6 space-y-6 rounded-xl border bg-card p-6">
      <div className="space-y-1.5">
        <Label htmlFor="teacher-name">Institute or teacher name</Label>
        <Input
          id="teacher-name"
          value={name}
          maxLength={80}
          placeholder="For example, Sunrise Academy, Pune"
          onChange={(e) => setName(e.target.value)}
        />
      </div>

      <div className="space-y-2">
        <span className="text-sm font-medium" id="teacher-logo-label">
          Logo
        </span>
        <div className="flex flex-wrap items-center gap-4">
          <div className="grid h-16 w-24 place-items-center rounded-lg border bg-muted/40">
            {preview && !removeLogo ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={preview} alt="Your logo" className="max-h-14 max-w-[5.5rem] object-contain" />
            ) : (
              <span className="text-xs text-muted-foreground">No logo</span>
            )}
          </div>
          <div className="flex flex-wrap gap-2">
            <input
              ref={fileRef}
              type="file"
              accept="image/png,image/jpeg"
              aria-labelledby="teacher-logo-label"
              className="sr-only"
              onChange={(e) => pick(e.target.files?.[0] ?? null)}
            />
            <Button type="button" variant="outline" size="sm" onClick={() => fileRef.current?.click()}>
              <ImageUp className="h-4 w-4" aria-hidden />
              {preview && !removeLogo ? "Change logo" : "Upload logo"}
            </Button>
            {preview && !removeLogo && (
              <Button
                type="button"
                variant="ghost"
                size="sm"
                onClick={() => {
                  setFile(null);
                  setRemoveLogo(true);
                }}
              >
                <Trash2 className="h-4 w-4" aria-hidden />
                Remove
              </Button>
            )}
          </div>
        </div>
        <p className="text-xs text-muted-foreground">PNG or JPEG, up to 500 KB. A wide logo on a plain background prints best.</p>
      </div>

      {error && (
        <p role="alert" className="text-sm text-destructive">
          {error}
        </p>
      )}

      <div className="flex flex-wrap items-center gap-3">
        <Button type="submit" disabled={saving}>
          {saving ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden /> : <Save className="h-4 w-4" aria-hidden />}
          Save
        </Button>
        {!hasPlan && (
          <p className="text-sm text-muted-foreground">
            Your name and logo print with the{" "}
            <Link href="/pricing" className="font-medium text-brand-accent underline-offset-4 hover:underline">
              Teacher Plan
            </Link>
            .
          </p>
        )}
      </div>
    </form>
  );
}
