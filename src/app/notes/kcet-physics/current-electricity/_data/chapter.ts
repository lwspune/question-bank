import type { ChapterNote } from "@/app/notes/_types";

export const KCP_CE_CHAPTER: ChapterNote = {
  chapterName: "Current Electricity",
  title: "Current Electricity: KCET Physics",
  intro:
    "Current Electricity has 29 past-year questions in KCET Physics from 2022 to 2026, the second most of all chapters: 17 EASY and 12 MODERATE. " +
    "They cover charge and drift, resistance and temperature, and circuits with cells. " +
    "The EASY ones use one formula each, so speed matters. " +
    "In circuits, redraw the figure and replace the farthest part first. " +
    "The meter bridge question of 2024 was left out of the marks, but the balance rule still helps in other circuits.",
  cardBlurb:
    "Current and drift speed, resistance and resistivity, colour code, temperature, networks and bridges, cells, and electric power.",
  subtopicOrder: [
    "kcp-ce-current",
    "kcp-ce-resistance",
    "kcp-ce-circuits",
  ],
};
