import type { ChapterNote } from "@/app/notes/_types";

export const CT_SC_EL_CHAPTER: ChapterNote = {
  chapterName: "Electricity",
  title: "Electricity: CBSE Class 10 Science",
  intro:
    "Electricity has 224 questions in this bank: every in-text question and exercise of the NCERT chapter, and CBSE's board papers from 2022 to 2026. " +
    "One hundred and sixty-two come from board papers, and thirty-one of the board items are one-mark MCQs or assertion-reason items. " +
    "Every year from 2022 to 2026 the board set questions on Ohm's law, on how resistance depends on length and area, on resistors in series and parallel, on Joule heating and on electric power. " +
    "Marks go to the formula written first, every quantity in SI units (mm² to m², minutes to seconds, kWh to joules), and a neat circuit diagram with the ammeter in series and the voltmeter in parallel.",
  cardBlurb:
    "Current and charge, potential difference, Ohm's law, resistance and resistivity, resistors in series and parallel, the heating effect, and electric power and energy.",
  subtopicOrder: [
    "cts-el-current",
    "cts-el-potential",
    "cts-el-ohm",
    "cts-el-resistivity",
    "cts-el-combinations",
    "cts-el-heating",
    "cts-el-power",
  ],
};
