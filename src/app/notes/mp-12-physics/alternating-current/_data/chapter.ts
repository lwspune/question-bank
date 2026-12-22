import type { ChapterNote } from "@/app/notes/_types";

export const MP_PH_AC_CHAPTER: ChapterNote = {
  chapterName: "Alternating Current",
  title: "Alternating Current: MP Board Class 12 Physics",
  intro:
    "Alternating Current has 16 questions in this bank, all from MP Board Class 12 Physics papers of 2023 to 2026: six from 2023, three from 2024, four from 2025 and three from 2026. " +
    "Nine are one-mark objective parts (blanks, true or false, one MCQ and one-line answers) on the rms value, the mean of ac over a cycle, the frequency of dc, the resistance of an ideal inductor, the phase in a capacitor, the power factor, the impedance formula and the quality factor. " +
    "The written answers lean on the transformer, asked in every paper (its principle, the energy losses, the laminated core, step-up against step-down), with the phasor derivation of LCR impedance as the one long derivation and the rms current of a rated bulb as the one numerical. " +
    "Marks are won by giving each formula with its condition, a unit with every number, every loss with its cure, and a labelled phasor diagram where one is asked.",
  cardBlurb:
    "Mean, rms and peak values, reactance of an inductor and a capacitor, impedance and resonance of a series LCR circuit, the power factor and wattless current, and the transformer with its energy losses.",
  subtopicOrder: ["mpp-ac-resistor", "mpp-ac-reactance", "mpp-ac-lcr", "mpp-ac-power", "mpp-ac-transformer"],
};
