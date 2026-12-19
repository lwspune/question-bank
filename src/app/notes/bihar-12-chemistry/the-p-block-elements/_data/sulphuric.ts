import type { SubtopicNote } from "@/app/notes/_types";

export const BH_CH_PB_SULPHURIC_NOTE: SubtopicNote = {
  subtopicName: "Sulphuric Acid",
  title: "Sulphuric Acid: Contact Process and Oxoacids of Sulphur",
  oneLineDefinition:
    "Sulphuric acid is made by the contact process: SO₂ is oxidised to SO₃ over V₂O₅ (about 720 K, 2 bar), SO₃ is absorbed in H₂SO₄ to give oleum, which is diluted; conc. H₂SO₄ is a strong dehydrating agent.",
  whyItMatters:
    "3 questions: one each from 2023, 2025 and 2026. A 2023 long answer asks the principle of the contact process and the reaction of conc. H₂SO₄ with oxalic acid; a 2025 short answer asks the catalysts of the contact and Ostwald processes; a 2026 MCQ asks the peroxy acid of sulphur.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "bhcpb-contact",
      name: "Contact process and oxoacids of sulphur",
      intuition:
        "The key step, SO₂ to SO₃, gives out heat and reduces the number of gas molecules. So a fairly low temperature and some pressure favour SO₃, and V₂O₅ makes it fast enough at that temperature.",
      definition:
        "- Step 1: burn S or a sulphide ore: \\(\\text{S} + \\text{O}_2 \\rightarrow \\text{SO}_2\\).\n" +
        "- Step 2: \\(2\\text{SO}_2 + \\text{O}_2 \\xrightarrow{\\text{V}_2\\text{O}_5} 2\\text{SO}_3\\), ΔH = -196.6 kJ/mol; about 720 K and 2 bar; gases purified first so the catalyst is not poisoned.\n" +
        "- Step 3: \\(\\text{SO}_3 + \\text{H}_2\\text{SO}_4 \\rightarrow \\text{H}_2\\text{S}_2\\text{O}_7\\) (oleum), then \\(\\text{H}_2\\text{S}_2\\text{O}_7 + \\text{H}_2\\text{O} \\rightarrow 2\\text{H}_2\\text{SO}_4\\).\n" +
        "- **Dehydrating:** conc. H₂SO₄ takes water out of oxalic acid: \\(\\text{H}_2\\text{C}_2\\text{O}_4 \\rightarrow \\text{CO} + \\text{CO}_2 + \\text{H}_2\\text{O}\\); it chars sugar.\n" +
        "- Oxoacids: H₂SO₃ sulphurous, H₂SO₄ sulphuric, H₂S₂O₇ pyrosulphuric (oleum, S-O-S), **H₂S₂O₈ peroxodisulphuric** (Marshall's acid, has -O-O-).",
      table: {
        columns: ["Acid", "Formula", "Special link"],
        rows: [
          { cells: ["Sulphurous", "H₂SO₃", "None"] },
          { cells: ["Sulphuric", "H₂SO₄", "None"] },
          { cells: ["Pyrosulphuric (oleum)", "H₂S₂O₇", "S-O-S"] },
          { cells: ["Peroxodisulphuric", "H₂S₂O₈", "-O-O- (peroxide)"] },
        ],
      },
      practiceSet: [
        { prompt: "Why is SO₃ not absorbed directly in water?", answer: "It forms a fine mist of acid that is hard to condense; it is absorbed in H₂SO₄ instead" },
        { prompt: "What does conc. H₂SO₄ do to sugar?", answer: "Chars it to carbon by removing water" },
        { prompt: "What is the oxidation state of S in H₂SO₄?", answer: "+6" },
      ],
      pyqExampleId: "2673867a-113e-4e0f-971e-e4e006e02080",
      traps: [
        {
          title: "Oleum as the peroxy acid",
          body: "Oleum, H₂S₂O₇, has an S-O-S link. The peroxy acid is H₂S₂O₈, with an -O-O- link.",
        },
        {
          title: "Platinum for the contact process",
          body: "Today's contact process uses V₂O₅. Platinum (with rhodium) is the Ostwald catalyst for nitric acid.",
        },
      ],
    },
  ],
};
