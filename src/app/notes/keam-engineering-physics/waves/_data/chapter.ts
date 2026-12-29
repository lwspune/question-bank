import type { ChapterNote } from "@/app/notes/_types";

export const KEP_WA_CHAPTER: ChapterNote = {
  chapterName: "Waves",
  title: "Waves: KEAM Engineering Physics",
  intro:
    "Waves has 25 past-year questions in KEAM Engineering Physics, from 2024 to 2026: 22 EASY and 3 MODERATE. " +
    "Three ideas carry the chapter: speed equals frequency times wavelength, the medium fixes the speed, and the length of a string or pipe fixes the wavelengths that fit. " +
    "Many questions only ask you to read numbers from a wave equation, so learn its standard forms. " +
    "For strings and pipes draw the loops before writing any formula. " +
    "The third harmonic of a closed pipe appears often, and a small sketch prevents most errors there.",
  cardBlurb:
    "Wave equation, superposition, beats and echoes, speed of waves on strings and of sound, standing waves on strings, and open and closed organ pipes.",
  subtopicOrder: [
    "kep-wa-basics",
    "kep-wa-speed",
    "kep-wa-standing",
  ],
};
