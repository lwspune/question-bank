import type { Slide } from "./types";

/** A slide's line in the slide list and on the session page. Plain text: no maths is rendered there. */
export function slideName(slide: Slide, past: string | null): string {
  switch (slide.kind) {
    case "idea":
      return slide.title;
    case "worked":
      return `Example: ${slide.title.toLowerCase()}`;
    case "try":
      return `Your turn: ${slide.title.toLowerCase()}`;
    case "question":
      if (slide.challenge) return "Harder question";
      return past ? `Past question, ${past}` : "Practice question";
    case "mistake":
      return `Common mistake: ${slide.title.toLowerCase()}`;
    case "recap":
      return "Recap";
    case "homework":
      return "Homework";
  }
}
