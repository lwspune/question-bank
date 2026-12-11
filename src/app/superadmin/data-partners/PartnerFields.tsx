"use client";

/** The partner's details fields, shared by the New partner form and the partner's page. */
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export type PartnerFormState = { name: string; contactEmail: string; licenceEndsOn: string; notes: string };

export const EMPTY_PARTNER_FORM: PartnerFormState = { name: "", contactEmail: "", licenceEndsOn: "", notes: "" };

export default function PartnerFields({
  idPrefix,
  value,
  onChange,
}: {
  idPrefix: string;
  value: PartnerFormState;
  onChange: (next: PartnerFormState) => void;
}) {
  const set = (k: keyof PartnerFormState) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    onChange({ ...value, [k]: e.target.value });
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      <div>
        <Label htmlFor={`${idPrefix}-name`}>Company name</Label>
        <Input id={`${idPrefix}-name`} value={value.name} onChange={set("name")} maxLength={120} required className="mt-1" />
      </div>
      <div>
        <Label htmlFor={`${idPrefix}-email`}>Contact email</Label>
        <Input
          id={`${idPrefix}-email`}
          type="email"
          value={value.contactEmail}
          onChange={set("contactEmail")}
          placeholder="tech@company.com"
          required
          className="mt-1"
        />
      </div>
      <div>
        <Label htmlFor={`${idPrefix}-licence`}>Licence ends (optional)</Label>
        <Input
          id={`${idPrefix}-licence`}
          type="date"
          value={value.licenceEndsOn}
          onChange={set("licenceEndsOn")}
          aria-describedby={`${idPrefix}-licence-hint`}
          className="mt-1"
        />
        <p id={`${idPrefix}-licence-hint`} className="mt-1 text-xs text-muted-foreground">
          After this day every exam stops, whatever its own dates say.
        </p>
      </div>
      <div className="sm:col-span-2">
        <Label htmlFor={`${idPrefix}-notes`}>Notes (optional, only you see them)</Label>
        <textarea
          id={`${idPrefix}-notes`}
          value={value.notes}
          onChange={set("notes")}
          maxLength={2000}
          rows={3}
          className="mt-1 flex w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
        />
      </div>
    </div>
  );
}
