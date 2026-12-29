import type { ChapterNote } from "@/app/notes/_types";

export const KEC_EQ_CHAPTER: ChapterNote = {
  chapterName: "Equilibrium",
  title: "Equilibrium: KEAM Engineering Chemistry",
  intro:
    "Equilibrium has 34 past-year questions in KEAM Engineering Chemistry, from 2024 to 2026: 28 EASY and 6 MODERATE. " +
    "Half of them are about the equilibrium constant: finding it from concentrations, using it to find a concentration, or changing between Kc and Kp. " +
    "The other half cover pH, Lewis acids, buffers and the solubility product, mostly in one step. " +
    "Write the expression for K before you put in any number, with each power equal to the coefficient in the equation. " +
    "Then count the moles of gas on both sides, since that number is needed again and again.",
  cardBlurb:
    "Kc and Kp, equilibrium concentrations, K and Gibbs energy, Le Chatelier's principle, catalyst, Lewis acids, pH, buffers, salt hydrolysis and solubility product.",
  subtopicOrder: [
    "kec-eq-constant",
    "kec-eq-shift",
    "kec-eq-acid",
    "kec-eq-ionic",
  ],
};
