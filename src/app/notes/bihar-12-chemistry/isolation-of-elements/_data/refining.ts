import type { SubtopicNote } from "@/app/notes/_types";

export const BH_CH_GP_REFINING_NOTE: SubtopicNote = {
  subtopicName: "Refining",
  title: "Refining Metals: Bessemerisation, van Arkel and Others",
  oneLineDefinition:
    "A crude metal is purified by a method suited to it: Bessemerisation (air blown through the melt), electrolytic refining, zone refining (Si, Ge), distillation (Zn, Hg), liquation (Sn), and vapour phase methods such as Mond (Ni) and van Arkel (Ti, Zr).",
  whyItMatters:
    "2 questions: a 2023 short answer asks how metals are refined by Bessemerisation, and a 2025 MCQ names the process shown by Ti + 2I₂ → TiI₄ → Ti + 2I₂ (van Arkel).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "bhcgp-refining",
      name: "Refining methods",
      intuition:
        "Each method exploits one difference between the metal and its impurities: impurities burn in air (Bessemer), the metal alone forms a volatile compound (Mond, van Arkel), or impurities prefer to stay in the melt (zone refining).",
      definition:
        "- **Bessemerisation:** hot air through molten metal in a Bessemer converter; C and S leave as CO and SO₂; Si and Mn oxides form slag. Used for pig iron and copper matte.\n" +
        "- **van Arkel:** impure Ti or Zr + I₂ at about 773 K gives volatile TiI₄, decomposed on a hot tungsten filament (about 1675 K): \\(\\text{Ti} + 2\\text{I}_2 \\rightarrow \\text{TiI}_4 \\rightarrow \\text{Ti} + 2\\text{I}_2\\).\n" +
        "- **Mond process:** Ni + 4CO at 330 to 350 K gives Ni(CO)₄, decomposed at 450 to 470 K.\n" +
        "- **Zone refining:** very pure Si, Ge, Ga for semiconductors. **Electrolytic refining:** Cu, Zn. **Distillation:** Zn, Hg. **Liquation:** Sn.",
      table: {
        columns: ["Method", "Metal", "Principle"],
        rows: [
          { cells: ["Bessemerisation", "Pig iron, copper matte", "Impurities oxidised by air"] },
          { cells: ["van Arkel", "Ti, Zr", "Volatile iodide, decomposed"] },
          { cells: ["Mond", "Ni", "Volatile Ni(CO)₄, decomposed"] },
          { cells: ["Zone refining", "Si, Ge, Ga", "Impurities stay in the melt"] },
          { cells: ["Electrolytic", "Cu, Zn", "Pure metal at cathode"] },
        ],
      },
      practiceSet: [
        { prompt: "Which metal is refined by the Mond process?", answer: "Nickel" },
        { prompt: "Which method gives the very pure silicon used in semiconductors?", answer: "Zone refining" },
        { prompt: "Which metal is refined by liquation?", answer: "Tin" },
      ],
      pyqExampleId: "2070cec5-446d-46ee-9525-65275c15dc46",
      traps: [
        {
          title: "Zone refining for titanium",
          body: "Titanium and zirconium are refined by van ARKEL (iodide). Zone refining is for semiconductors: Si, Ge, Ga.",
        },
        {
          title: "Mond and van Arkel swapped",
          body: "Mond uses CO for nickel; van Arkel uses iodine for titanium and zirconium.",
        },
      ],
    },
  ],
};
