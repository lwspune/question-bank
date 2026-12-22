import type { SubtopicNote } from "@/app/notes/_types";

export const RJ_CH_SC_AROUND_US_NOTE: SubtopicNote = {
  subtopicName: "Colloids Around Us",
  title: "Colloids as Medicines and in Daily Use",
  oneLineDefinition:
    "Many medicines are colloids because their large surface lets the body take them up easily: colloidal antimony for kala-azar, colloidal gold for injection, milk of magnesia for the stomach and argyrol for the eyes.",
  whyItMatters:
    "1 question, an MCQ from the 2023 Rajasthan Board paper: the disease that colloidal antimony cures. The other options belong to other colloidal medicines, so learn each medicine with its use.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rjcsc-colloid-medicines",
      name: "Colloidal medicines and other uses",
      intuition:
        "A medicine broken into colloid-sized particles has an enormous total surface, so the body can take it in quickly and evenly. That is why several metals that would be useless as lumps are given as sols.",
      definition:
        "- Medicines are usually colloidal in nature. Colloidal medicines are more effective because they have a large surface area and are easily assimilated.\n" +
        "- **Colloidal antimony** is used in curing **kala-azar**.\n" +
        "- **Colloidal gold** is used for intramuscular injection.\n" +
        "- **Milk of magnesia**, an emulsion, is used for stomach disorders.\n" +
        "- **Argyrol**, a silver sol, is used as an eye lotion.\n" +
        "- Other uses of colloids: alum coagulates the mud in drinking water so it can settle; charged smoke particles are removed in a Cottrell precipitator; rubber is obtained by coagulating latex.",
      table: {
        columns: ["Colloid", "Use in medicine"],
        rows: [
          { cells: ["Colloidal antimony", "Curing kala-azar"], pyqExampleId: "d9ab7fd6-bbc1-4f47-ad53-a11c05dbcee9", noteAmber: "Rajasthan Board 2023 asked this as an MCQ." },
          { cells: ["Colloidal gold", "Intramuscular injection"] },
          { cells: ["Milk of magnesia (an emulsion)", "Stomach disorders"] },
          { cells: ["Argyrol (a silver sol)", "Eye lotion"] },
        ],
      },
      selfCheckExample: {
        prompt:
          "A doctor gives a patient a metal as a colloidal sol rather than as a fine powder you can see. Give the reason, and name the metal sol given as an intramuscular injection.",
        steps: [
          "Colloid-sized particles have a far larger total surface than visible grains of the same mass.",
          "A larger surface means the body can assimilate the medicine more easily, so it works better.",
          "The metal sol given by intramuscular injection is colloidal gold.",
        ],
        answer: "The large surface of colloidal particles makes the medicine easily assimilated; colloidal gold is given as an intramuscular injection.",
      },
      practiceSet: [
        { prompt: "Name the silver sol used as an eye lotion.", answer: "Argyrol" },
        { prompt: "Which emulsion is taken for stomach disorders?", answer: "Milk of magnesia" },
        { prompt: "How does alum make muddy drinking water clear?", answer: "Its ions coagulate the charged mud particles, which then settle" },
      ],
      pyqExampleId: "d9ab7fd6-bbc1-4f47-ad53-a11c05dbcee9",
      traps: [
        {
          title: "Stomach disorders for antimony",
          body: "Stomach disorders are treated with milk of magnesia. Colloidal antimony is the cure for kala-azar.",
        },
        {
          title: "Gold sol for the eyes",
          body: "The eye lotion is argyrol, a sol of silver. Colloidal gold is given as an intramuscular injection.",
        },
      ],
    },
  ],
};
