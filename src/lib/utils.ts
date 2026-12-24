import { clsx, type ClassValue } from "clsx";
import { extendTailwindMerge } from "tailwind-merge";

// tailwind-merge only knows Tailwind's own names: an unknown `text-body` reads
// as a COLOUR and is dropped beside `text-brand-accent`. So the named sizes and
// corners in tailwind.config.ts (DESIGN_SPEC.md Rules 4 and 5) are listed here.
const twMerge = extendTailwindMerge({
  extend: {
    classGroups: {
      "font-size": [{ text: ["caption", "ui", "body", "section", "title", "title-lg"] }],
      rounded: [{ rounded: ["control", "card"] }],
    },
  },
});

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
