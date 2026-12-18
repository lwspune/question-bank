import type { SubtopicNote } from "@/app/notes/_types";

export const UP_CH_PB_GROUP15_NOTE: SubtopicNote = {
  subtopicName: "Group 15 Elements",
  title: "Group 15 Elements: Why Nitrogen Is Different",
  oneLineDefinition:
    "The group 15 elements and the anomalous behaviour of nitrogen: no d orbitals, so no NCl₅; a small, electronegative atom, so hydrogen bonds.",
  whyItMatters:
    "2 questions, both \"explain\" parts from the 2023 UP Board paper: why NCl₃ exists but NCl₅ does not, and why nitrogen forms hydrogen bonds while chlorine, of almost equal electronegativity, does not. Both come down to the small size of nitrogen and the lack of d orbitals in its valence shell.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "upcpb-nitrogen-anomaly",
      name: "Anomalous behaviour of nitrogen",
      intuition:
        "Nitrogen is the first member of its group, so it is the smallest and most electronegative, and its valence shell (n = 2) has only s and p orbitals. Everything odd about it follows: it can never hold more than four bonds, it can form strong pπ-pπ multiple bonds, and its lone pair sits on a tiny atom, ready to form hydrogen bonds.",
      definition:
        "- **Group 15:** N, P, As, Sb, Bi; valence configuration ns² np³; common oxidation states −3, +3, +5.\n" +
        "- **No d orbitals:** nitrogen's valence shell has no d orbitals, so it cannot expand its octet. Its maximum covalency is 4. It forms NCl₃ but not NCl₅; phosphorus, with vacant 3d orbitals, forms both PCl₃ and PCl₅.\n" +
        "- **Hydrogen bonding:** nitrogen is small, so the electron density of its lone pair is concentrated and can attract the H of a nearby molecule strongly. Chlorine has almost the same electronegativity but is much larger, so its charge is spread thin and it forms no hydrogen bond.\n" +
        "- **Multiple bonds:** nitrogen forms pπ-pπ bonds with itself (N≡N), so it exists as a diatomic gas; phosphorus forms single-bonded P₄.",
      table: {
        columns: ["Property of nitrogen", "Reason", "Consequence"],
        rows: [
          { cells: ["Maximum covalency 4", "No d orbitals in the valence shell", "NCl₃ forms, NCl₅ does not; PCl₅ exists"], pyqExampleId: "6cb689de-1309-49bf-a400-bb12c12ab143" },
          { cells: ["Forms hydrogen bonds", "Small atom, concentrated lone pair", "NH₃ is associated; HCl is not, though Cl is equally electronegative"], pyqExampleId: "b2649d9b-da4c-4ddd-8bb3-f26c3e10d795", noteAmber: "UP Board 2023 asked this comparison with chlorine." },
          { cells: ["Triple bond N≡N", "Small size allows pπ-pπ bonding", "Diatomic gas, very unreactive"] },
        ],
      },
      practiceSet: [
        { prompt: "Why does phosphorus form PCl₅ while nitrogen cannot form NCl₅?", answer: "Phosphorus has vacant 3d orbitals and can expand its octet; nitrogen has no d orbitals" },
        { prompt: "What is the maximum covalency of nitrogen?", answer: "Four" },
        { prompt: "Why is nitrogen a gas while phosphorus is a solid?", answer: "Nitrogen forms N≡N by pπ-pπ bonding and exists as small N₂ molecules; phosphorus forms P₄ with single bonds" },
      ],
      pyqExampleId: "6cb689de-1309-49bf-a400-bb12c12ab143",
      traps: [
        {
          title: "Electronegativity alone",
          body: "Nitrogen and chlorine are both about 3.0, so electronegativity cannot explain the difference. The answer is SIZE: nitrogen's small atom concentrates the charge.",
        },
        {
          title: "\"Nitrogen has no electrons for a fifth bond\"",
          body: "The reason is the missing d orbitals, so nitrogen cannot expand its octet. Name the orbitals.",
        },
      ],
    },
  ],
};
