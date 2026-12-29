"use client";

/**
 * The name and logo form for a paper header: a teacher's on the teacher site,
 * an institute's on /account (0394). The logo is checked here for size and type
 * so a wrong file is named at once; the server checks it again by its real
 * first bytes (lib/export/headerStore).
 */
import { useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { ImageUp, Loader2, Save, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";

const MAX_BYTES = 512_000;

export default function PaperHeaderForm({
  initialName,
  hasLogo,
  endpoint,
  logoUrl,
  nameLabel,
  note,
  className,
}: {
  initialName: string;
  hasLogo: boolean;
  /** Where the form is saved, and where the stored logo is read for the preview. */
  endpoint: string;
  logoUrl: string;
  nameLabel: string;
  /** Said beside Save. */
  note?: React.ReactNode;
  className?: string;
}) {
  const router = useRouter();
  const fileRef = useRef<HTMLInputElement>(null);
  const [name, setName] = useState(initialName);
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(hasLogo ? logoUrl : null);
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
      const res = await fetch(endpoint, { method: "POST", body: form });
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
      console.error("paper header save failed", err);
      setError("Could not save. Please try again.");
      toast.error("Could not save. Please try again.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <form onSubmit={save} className={cn("space-y-6", className)}>
      <div className="space-y-1.5">
        <Label htmlFor="paper-header-name">{nameLabel}</Label>
        <Input
          id="paper-header-name"
          value={name}
          maxLength={80}
          placeholder="For example, Sunrise Academy, Pune"
          onChange={(e) => setName(e.target.value)}
        />
      </div>

      <div className="space-y-2">
        <span className="text-sm font-medium" id="paper-header-logo-label">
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
              aria-labelledby="paper-header-logo-label"
              tabIndex={-1}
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
        <Button type="submit" variant="brand" disabled={saving}>
          {saving ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden /> : <Save className="h-4 w-4" aria-hidden />}
          Save
        </Button>
        {note}
      </div>
    </form>
  );
}
