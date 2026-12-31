import type { Slide } from "./types";

/** "Factor pairs" inside a sentence; "HCF" stays as it is. */
export const lowerFirst = (title: string) => (/^[A-Z][^A-Z]/.test(title) ? title[0].toLowerCase() + title.slice(1) : title);

/** A slide's line in the slide list and on the session page. Plain text: no maths is rendered there. */
export function slideName(slide: Slide, past: string | null): string {
  switch (slide.kind) {
    case "idea":
      return slide.title;
    case "worked":
      return `Example: ${lowerFirst(slide.title)}`;
    case "try":
      return `Your turn: ${lowerFirst(slide.title)}`;
    case "check":
      return `Quick check: ${lowerFirst(slide.skill)}`;
    case "question":
      if (slide.challenge) return "Harder question";
      return past ? `Past question, ${past}` : "Practice question";
    case "mistake":
      return `Common mistake: ${lowerFirst(slide.title)}`;
    case "recap":
      return "Recap";
    case "homework":
      return "Homework";
  }
}
