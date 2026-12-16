import type { SubtopicNote } from "@/app/notes/_types";

export const CB_BI_EV_BIOLOGICAL_NOTE: SubtopicNote = {
  subtopicName: "Biological Evolution",
  title: "Biological Evolution",
  oneLineDefinition:
    "Darwin's theory rests on natural selection and branching descent: heritable variations that help survival let some individuals leave more progeny; Lamarck's use and disuse is no longer accepted.",
  whyItMatters:
    "5 questions, 4 of them from board papers: two in 2024 and two in 2026. The board asks you to list the features of Darwin's theory, to pick the correct statements about it, to name who proposed use and disuse of organs, and to explain how microbes and antibiotic resistance show natural selection.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "cbbev-darwin",
      name: "Darwin's natural selection versus Lamarck",
      intuition:
        "More young are born than can survive, and no two are alike. Those whose inherited traits suit the surroundings live to breed, so their traits become commoner with each generation.",
      definition:
        "- **Special creation** said living forms were created as such, diversity never changes, and earth is about 4000 years old. These ideas were challenged in the nineteenth century.\n" +
        "- **Charles Darwin**, after his voyage on the **H.M.S. Beagle**, concluded that life forms have evolved gradually; populations have **built-in variation**, and those better suited **outbreed** the rest. **Alfred Wallace**, working in the **Malay Archipelago**, reached similar conclusions.\n" +
        "- **Fitness**, to Darwin, means only **reproductive fitness**: the fit leave more progeny and are **selected by nature**. This is **natural selection**.\n" +
        "- Facts it rests on: natural resources are limited; populations are stable in size except for seasonal changes; members **vary**, and most variations are **inherited**; populations could grow exponentially, so there must be **competition**. Thomas **Malthus**'s work on populations may have influenced Darwin.\n" +
        "- **Branching descent** and **natural selection** are the two key concepts of Darwinian theory. Fitness rests on **inherited** characters: there must be a genetic basis for selection.\n" +
        "- Microbes divide fast, so a variant that survives a changed medium can outgrow the others within days; in fish or fowl the same would take millions of years.\n" +
        "- **Lamarck**, a French naturalist, said evolution was driven by **use and disuse of organs**, e.g., giraffes elongating their necks and passing on the acquired character. Nobody believes this any more.",
      table: {
        columns: ["Feature", "Darwin", "Lamarck"],
        rows: [
          { cells: ["Driving force", "Natural selection of inherited variations", "Use and disuse of organs"] },
          { cells: ["Characters passed on", "Inherited variations", "Acquired characters"] },
          {
            cells: ["Example", "Industrial melanism; antibiotic resistance", "Giraffe's long neck"],
            pyqExampleId: "800213ce-b38b-4562-b900-80bc16e4dc88",
            noteAmber: "Board 2026: who proposed use and disuse of organs.",
          },
          { cells: ["Status today", "Accepted, with later additions", "Not believed any more"] },
        ],
      },
      selfCheckExample: {
        prompt: "A bodybuilder's large muscles are not seen in his children. Which theory does this go against, and why?",
        steps: [
          "Large muscles from exercise are an acquired character.",
          "Lamarck held that acquired characters are passed on; Darwin's selection works only on inherited variation.",
        ],
        answer: "It goes against Lamarck's theory: acquired characters are not inherited",
      },
      practiceSet: [
        { prompt: "On which ship did Darwin make his voyage?", answer: "H.M.S. Beagle" },
        { prompt: "Who reached similar conclusions to Darwin in the Malay Archipelago?", answer: "Alfred Wallace" },
        { prompt: "What does fitness mean to Darwin?", answer: "Reproductive fitness: leaving more progeny" },
      ],
      pyqExampleId: "036f73ac-3ac3-4482-a792-87c454708b0c",
      traps: [
        {
          title: "Acquired characters are Lamarck's",
          body: "Inheritance of acquired characters belongs to Lamarck. It is never part of Darwin's theory.",
        },
        {
          title: "Fitness means progeny",
          body: "Darwin's fitness is reproductive fitness, not strength or size.",
        },
      ],
    },
  ],
};
