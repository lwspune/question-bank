import { cn } from "@/lib/utils";

/** One look for the header's exam chips, on every /me page. */
export const focusChipClass = (on: boolean) =>
  cn(
    "inline-flex h-8 items-center rounded-full border px-3 text-sm font-medium transition-colors",
    on ? "border-primary bg-primary text-primary-foreground" : "bg-card"
  );
