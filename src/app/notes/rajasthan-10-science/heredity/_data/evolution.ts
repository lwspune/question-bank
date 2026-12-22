import type { SubtopicNote } from "@/app/notes/_types";

export const RT_SC_HE_EVOLUTION_NOTE: SubtopicNote = {
  subtopicName: "Evolution and Evidence for Evolution",
  title: "Homologous and Analogous Organs",
  oneLineDefinition:
    "Homologous organs share one basic plan and origin but do different jobs, which points to a common ancestor; analogous organs do the same job but are built differently and come from different origins.",
  whyItMatters:
    "1 question: the 2023 paper asked for the definitions of homologous and analogous organs. The present NCERT book has dropped evolution from this chapter, and the Rajasthan paper has not asked it since 2023, so learn the two definitions with one example each and move on.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rtshe-organs",
      name: "Homologous and analogous organs",
      intuition:
        "Two organs can be alike in two ways. They can be built from the same set of bones, like two houses from one plan that are used as a shop and a home. Or they can do the same job with quite different parts, like a kite and an aeroplane that both fly.",
      definition:
        "- **Homologous organs:** organs with the **same basic structure and origin** that do **different jobs**. The forelimbs of a frog, a lizard, a bird and a human have the same plan of bones, used for hopping, walking, flying and holding. They show that these animals came from a **common ancestor**.\n" +
        "- **Analogous organs:** organs with **different structure and origin** that do the **same job**. The wings of a bird and of a bat both help in flying, but a bird flies with feathers spread along its whole arm, while a bat flies on a thin sheet of skin held mostly by its long fingers.\n" +
        "- Similar looks alone do not prove that two animals are close relatives: only homologous organs point to a shared ancestor.\n" +
        "- This topic was in the older NCERT chapter \"Heredity and Evolution\"; the present book does not cover it.",
      table: {
        columns: ["Point", "Homologous organs", "Analogous organs"],
        rows: [
          { cells: ["Basic structure", "Same", "Different"] },
          { cells: ["Origin", "Same", "Different"] },
          { cells: ["Function", "Different", "Same"] },
          { cells: ["Example", "Forelimbs of a frog, a bird and a human", "Wings of a bird and a bat"] },
          { cells: ["What they show", "A common ancestor", "Not a close relationship"] },
        ],
      },
      practiceSet: [
        { prompt: "The forelimb of a lizard and the arm of a human have the same plan of bones but do different jobs. What are such organs called?", answer: "Homologous organs" },
        { prompt: "Name the kind of organs that share a job while their structure and origin differ.", answer: "Analogous organs" },
        { prompt: "Frogs, birds and humans have homologous forelimbs. What does this point to?", answer: "A common ancestor of these animals" },
      ],
      pyqExampleId: "91be7123-e747-4125-8c64-96aed920bbf9",
      traps: [
        {
          title: "The two words reversed",
          body: "Homologous: same structure, different job. Analogous: different structure, same job. Tie \"homo\" (same) to the structure.",
        },
        {
          title: "A definition without an example",
          body: "A definition question set for more than one mark expects an example for each kind. Add forelimbs for homologous and bird and bat wings for analogous.",
        },
      ],
    },
  ],
};
