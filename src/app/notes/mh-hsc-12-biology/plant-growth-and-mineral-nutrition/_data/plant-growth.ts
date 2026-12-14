import type { SubtopicNote } from "@/app/notes/_types";

export const HSC_BI_PG_PLANT_GROWTH_NOTE: SubtopicNote = {
  subtopicName: "Plant Growth",
  title: "Plant Growth: Meaning, Meristems and Open Growth",
  oneLineDefinition:
    "Growth as a permanent, irreversible increase in bulk, its quantitative and qualitative sides, open (indeterminate) growth and the three kinds of meristem.",
  whyItMatters:
    "One exercise question: what open growth means. It rests on meristems and indeterminate growth, the start of the whole chapter.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "hscbpg-growth",
      name: "Growth and meristems",
      intuition:
        "An animal stops growing at adulthood. A tree keeps adding length and girth all its life, because it keeps pockets of dividing cells at its tips and sides.",
      definition:
        "**Growth** is a permanent, **irreversible** increase in the bulk of an organism, accompanied by change of form. It has a **quantitative** side (increase in length, size, volume, dry weight, cell number) and a **qualitative** side (development and differentiation).\n\n" +
        "- In vascular plants growth is **indeterminate** (**open growth**): it goes on throughout life, restricted to **meristems** where new cells are produced continuously.\n" +
        "- Root and stem grow indefinitely; leaves, flowers and fruits show **determinate** growth up to a fixed size. Unicellular plants grow uniformly and determinately.\n\n" +
        "**Meristems:**\n" +
        "- **Apical:** at root and shoot apices; growth in length; **primary growth**.\n" +
        "- **Intercalary:** at the node or base of the internode; lengthens internodes.\n" +
        "- **Lateral:** along the sides of the axis in dicots and gymnosperms (vascular cambium, cork cambium); growth in girth, **secondary growth**.",
      table: {
        columns: ["Meristem", "Position", "Growth"],
        rows: [
          { cells: ["Apical", "Root and shoot tips", "Length (primary)"] },
          { cells: ["Intercalary", "Node or base of internode", "Length of internodes"] },
          { cells: ["Lateral", "Along the sides of the axis", "Girth (secondary)"] },
        ],
      },
      pyqExampleId: "d7c09f63-3b68-494e-8797-d50196fe5c02",
      selfCheckExample: {
        prompt: "A mango tree has grown for 40 years and is still adding new shoots. A leaf on it stopped growing after two weeks. Which growth does each show?",
        steps: ["The tree's stem and roots grow throughout life.", "The leaf grows only to a fixed size."],
        answer: "The tree shows indeterminate (open) growth; the leaf shows determinate growth.",
      },
      practiceSet: [
        { prompt: "What is open growth?", answer: "Indeterminate growth that goes on throughout the plant's life, due to meristems" },
        { prompt: "Which meristem increases the girth of a stem?", answer: "Lateral meristem" },
      ],
      traps: [
        {
          title: "Swelling is not growth",
          body: "Growth is **irreversible**. A seed that swells with water and shrinks again has not grown.",
        },
      ],
    },
  ],
};
