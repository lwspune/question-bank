import type { ChapterNote } from "@/app/notes/_types";

export const KEC_SA_CHAPTER: ChapterNote = {
  chapterName: "Structure of Atom",
  title: "Structure of Atom: KEAM Engineering Chemistry",
  intro:
    "Structure of Atom has 47 past-year questions in KEAM Chemistry from 2024 to 2026: 17 in the Pharmacy papers and 30 in the Engineering papers. Of the Engineering ones, 26 are EASY and 4 MODERATE. " +
    "There are two kinds of question. One kind is a one-line calculation with energy, wavelength or radius, where the powers of ten need care. " +
    "The other kind asks for facts about quantum numbers, orbitals and Bohr's model, often as a list of true and false statements. " +
    "Quantum numbers alone give a large share of the marks, and their rules are few, so learn those first.",
  cardBlurb:
    "Photon energy, photoelectric effect, Bohr radius and limits of the model, de Broglie and Heisenberg, quantum numbers, nodes, orbital energies and configurations.",
  subtopicOrder: [
    "kec-sa-photon",
    "kec-sa-bohr",
    "kec-sa-orbitals",
  ],
};
