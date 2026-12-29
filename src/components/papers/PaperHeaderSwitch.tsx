import Link from "next/link";
import { cn } from "@/lib/utils";
import type { PaperHeaderControl } from "./usePaperHeader";

/** Staff only: print the institute's name and logo on this paper, or a link to add them. Nothing for anyone else. */
export default function PaperHeaderSwitch({
  header,
  disabled,
  className,
}: {
  header: PaperHeaderControl;
  disabled?: boolean;
  className?: string;
}) {
  const { state, on, setOn } = header;
  if (!state) return null;
  if (state.name === null && !state.hasLogo) {
    if (!state.canEdit) return null;
    return (
      <p className={cn("text-sm", className)}>
        <Link
          href="/account#paper-header"
          className="rounded font-medium text-brand-accent underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          Add your institute&apos;s name and logo
        </Link>{" "}
        <span className="text-muted-foreground">to the top of your papers.</span>
      </p>
    );
  }
  const what = state.name === null ? "your logo" : state.hasLogo ? `${state.name} and your logo` : state.name;
  return (
    <label className={cn("flex cursor-pointer items-start gap-2 text-sm", className)}>
      <input
        type="checkbox"
        checked={on}
        onChange={(e) => setOn(e.target.checked)}
        disabled={disabled}
        className="mt-0.5 h-4 w-4 shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
      />
      <span className="min-w-0 break-words">Print {what} at the top</span>
    </label>
  );
}
