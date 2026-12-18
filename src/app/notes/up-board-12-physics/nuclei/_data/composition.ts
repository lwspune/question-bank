import type { SubtopicNote } from "@/app/notes/_types";

export const UP_PH_NU_COMPOSITION_NOTE: SubtopicNote = {
  subtopicName: "Atomic Masses and Composition of the Nucleus",
  title: "Composition of the Nucleus: Isotopes, Isobars and Isotones",
  oneLineDefinition:
    "A nucleus of atomic number Z and mass number A holds Z protons and A − Z neutrons; nuclei sharing Z are isotopes, sharing A are isobars, and sharing the neutron number are isotones.",
  whyItMatters:
    "15 questions, from every year from 2023 to 2026, seven of them in 2023. Isotopes, isobars and isotones, defined, told apart and given with examples, came in 2023 (three times), 2024, 2025 (three times, once with the energy of 1 u) and 2026. The make-up of the nucleus fills the rest: mass number against atomic number, the charge on a nucleus, the extra neutrons in ¹⁴C, which particle is not fundamental (all 2023), the proton–neutron hypothesis (2026), and finding the unknown particle in a reaction (2025, 2026).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "uppnu-composition",
      name: "Protons, neutrons, A and Z",
      intuition:
        "A nucleus is a tight cluster of two kinds of particle: protons, which carry the charge and decide which element it is, and neutrons, which add mass and hold it together. Count the protons and you know the element; count both and you know the isotope.",
      definition:
        "By the **proton–neutron hypothesis** a nucleus contains Z protons and A − Z neutrons, together called **nucleons**. The **atomic number** Z is the number of protons (and the charge Ze); the **mass number** A is the total number of nucleons. A nucleus is written with A as a superscript and Z as a subscript before its symbol. In every nuclear reaction A and Z are each conserved, which finds an unknown particle.",
      table: {
        columns: ["Quantity", "Meaning or rule"],
        rows: [
          { cells: ["Atomic number Z", "Number of protons; fixes the element and the nuclear charge Ze"], pyqExampleId: "68fd7812-d357-41ff-9a32-6350afe80c92" },
          { cells: ["Mass number A", "Number of protons + neutrons"] },
          { cells: ["Neutron number N", "A − Z"] },
          { cells: ["Charge of a nucleus", "Ze, for example ¹⁶O: 8 × 1.6 × 10⁻¹⁹ = 1.28 × 10⁻¹⁸ C"], pyqExampleId: "34a07ba9-a368-4a15-9766-0882d8692439" },
          { cells: ["Fundamental particles", "Electron, positron, neutrino are fundamental; an α-particle (2p + 2n) is not"], pyqExampleId: "c9f20356-feb8-4f11-83fe-4079e70c40a9" },
          { cells: ["Unknown particle in a reaction", "Balance A and Z on both sides: A = 1, Z = 0 is a neutron; A = 1, Z = 1 a proton"], pyqExampleId: "66feb7e9-0033-42cd-aa15-d4a672fa15c3" },
        ],
      },
      practiceSet: [
        { prompt: "How many protons and neutrons are in ²³₁₁Na?", answer: "11 protons and 12 neutrons" },
        { prompt: "In ⁹₄Be + ⁴₂He → ¹²₆C + X, what is X?", answer: "A neutron, ¹₀n" },
      ],
      pyqExampleId: "68fd7812-d357-41ff-9a32-6350afe80c92",
      traps: [
        {
          title: "Mass number equals mass",
          body: "A is a COUNT of nucleons, a whole number. The actual mass in u is close to A but not equal to it.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "uppnu-isotopes",
      name: "Isotopes, isobars and isotones",
      intuition:
        "Three nuclei can share one of three numbers. Same protons: same element, so they behave alike in chemistry. Same total: different elements of nearly the same mass. Same neutrons: different elements that happen to match in neutrons. Each name tells you which number is shared.",
      definition:
        "Nuclei are classified by which of Z, A and N they share. **1 atomic mass unit** (1 u = 1.66 × 10⁻²⁷ kg, one twelfth of a ¹²C atom) is equivalent to 931 MeV. The three classes and their marks are below.",
      table: {
        columns: ["Class", "Same", "Different", "Example"],
        rows: [
          { cells: ["Isotopes", "Z (protons)", "A and N", "¹H, ²H, ³H; ¹²C, ¹⁴C"], pyqExampleId: "930a1c84-fbe5-4438-9d4c-e97649c75537" },
          { cells: ["Isobars", "A (nucleons)", "Z and N", "¹⁴C and ¹⁴N; ⁴⁰Ar and ⁴⁰Ca"], pyqExampleId: "a7b0100e-97a6-4087-b0bb-6193ad4fc008" },
          { cells: ["Isotones", "N = A − Z (neutrons)", "Z and A", "¹⁴C and ¹⁶O (N = 8); ³⁷Cl and ³⁹K (N = 20)"], pyqExampleId: "b3b25d20-b869-4042-8cea-c1e82585dadd" },
          { cells: ["Chemical properties", "Isotopes: alike", "Isobars and isotones: different", "²H and ¹H react alike; ¹⁴C and ¹⁴N do not"] },
        ],
      },
      practiceSet: [
        { prompt: "Are ³H and ³He isotopes, isobars or isotones?", answer: "Isobars (same A = 3)" },
        { prompt: "Give a pair of isotones.", answer: "¹³C and ¹⁴N (each N = 7)" },
      ],
      pyqExampleId: "a7b0100e-97a6-4087-b0bb-6193ad4fc008",
      traps: [
        {
          title: "Isotones share A",
          body: "IsotoNes share Neutrons; isobars share A. Remember the n in isotones.",
        },
      ],
    },
  ],
};
