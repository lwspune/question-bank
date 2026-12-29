import type { ChapterNote } from "@/app/notes/_types";

export const KEP_CE_CHAPTER: ChapterNote = {
  chapterName: "Current Electricity",
  title: "Current Electricity: KEAM Engineering Physics",
  intro:
    "Current Electricity has 63 past-year questions in KEAM Physics from 2024 to 2026: 15 in the Pharmacy papers and 48 in the Engineering papers. Of the Engineering ones, 40 are EASY and 8 MODERATE. It is the second largest chapter of the Engineering paper in Physics. " +
    "The favourites are drift velocity and mobility, the resistance of a wire whose size changes, and cells with internal resistance. " +
    "Most questions ask for a ratio, so write only the quantities that change. " +
    "In circuits, first simplify the resistors and the cells, then use Ohm's law once. " +
    "For temperature questions remember that the usual formula starts from the resistance at zero degrees Celsius.",
  cardBlurb:
    "Current and drift velocity, mobility, resistance and resistivity, effect of temperature, resistor and cell combinations, Kirchhoff's laws, Wheatstone bridge and power.",
  subtopicOrder: [
    "kep-ce-drift",
    "kep-ce-resistance",
    "kep-ce-circuits",
    "kep-ce-cells",
    "kep-ce-power",
  ],
};
