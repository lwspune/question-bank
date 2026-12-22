import type { SubtopicNote } from "@/app/notes/_types";

export const BT_SC_HE_EVOLUTION_NOTE: SubtopicNote = {
  subtopicName: "Evolution and Evidence for Evolution",
  title: "Evolution: Darwin, Lamarck and the Evidence",
  oneLineDefinition:
    "Evolution is the slow change of living things over many generations; Darwin explained it by natural selection, and homologous organs, analogous organs, fossils, vestigial organs and atavism are the evidence that living things share common ancestors.",
  whyItMatters:
    "3 questions, all from 2025 and 2026. The present NCERT book has dropped this part, but the Bihar board still asks it: two 2025 MCQs on the name of the theory of natural selection and the meaning of atavism, and a 2026 written answer on homologous organs with examples.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "btshe-darwinism",
      name: "Theories of evolution: Lamarck and Darwin",
      intuition:
        "In a field of green grass, green beetles are hard for crows to see, while red beetles are eaten. After many years most beetles left are green. Nature has picked the beetles that suit it best: that is natural selection.",
      definition:
        "- **Evolution** is the slow change in living things over many generations, by which new kinds of organisms arise from older ones.\n" +
        "- **Lamarckism** (Jean-Baptiste **Lamarck**): organs used a lot grow and organs not used shrink, and these **acquired characters** are passed to the offspring. This is **not accepted** today: experiments showed that mice whose tails were cut still had young with normal tails.\n" +
        "- **Darwinism** (Charles **Darwin**, in his book *On the Origin of Species*, 1859): evolution happens by **natural selection**.\n" +
        "- Living things produce **more offspring** than can survive, so there is a **struggle for existence**.\n" +
        "- Offspring show **variations**. Those with variations that suit the surroundings **survive and reproduce more**.\n" +
        "- Over many generations the useful variations add up and a **new species** can form.\n" +
        "- **Mendelism** is something else: Mendel's rules of how traits are inherited, not a theory of evolution.\n" +
        "- Only changes in the **DNA of the gametes** pass to the next generation. Changes in body cells during life, such as a cut tail or strong muscles, are not inherited.",
      table: {
        columns: ["Name", "Scientist", "Main idea"],
        rows: [
          { cells: ["Lamarckism", "Lamarck", "Acquired characters are inherited (not accepted)"] },
          { cells: ["Darwinism", "Charles Darwin", "Evolution by natural selection"] },
          { cells: ["Mendelism", "Gregor Mendel", "Rules of inheritance of traits"] },
        ],
      },
      practiceSet: [
        { prompt: "Name the book in which Darwin set out his theory of evolution.", answer: "On the Origin of Species" },
        { prompt: "Why are the strong muscles a wrestler builds not passed to his children?", answer: "They are a change in body cells during life, not a change in the DNA of the gametes" },
        { prompt: "Which scientist said that characters acquired during life are passed on?", answer: "Lamarck" },
      ],
      pyqExampleId: "d76234e2-5e21-4f41-a49a-ad7cae48f6ac",
      traps: [
        {
          title: "Lamarckism taken as natural selection",
          body: "Lamarck's idea was use and disuse of organs with acquired characters passed on. Natural selection is Darwin's idea, so its name is Darwinism.",
        },
        {
          title: "Mendelism chosen for evolution",
          body: "Mendelism is about how traits are inherited in crosses. It does not explain how new species arise.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "btshe-evidence",
      name: "Evidence for evolution",
      intuition:
        "If a cycle, a scooter and a motorbike are all built on the same kind of frame, you can guess they came from one early design. The same bones inside very different limbs tell us the animals came from one early ancestor.",
      definition:
        "- **Homologous organs:** the **same basic structure and origin**, but **different functions**. Example: the forelimbs of a frog, a lizard, a bird and a human, built on the same plan of bones but used for jumping, crawling, flying and holding. They show a **common ancestor**.\n" +
        "- **Analogous organs:** **different structure and origin**, but the **same function** and often a similar look. Example: the wing of a butterfly and the wing of a bird, both used for flying.\n" +
        "- **Fossils:** the remains or impressions of organisms that lived long ago, preserved in rocks. They show how living things have changed over time.\n" +
        "- **Vestigial organs:** organs that have no clear use now but were useful in ancestors, such as the **appendix** in humans.\n" +
        "- **Atavism:** the **reappearance** in a child of a character of its **distant ancestors** that its parents do not show, such as a short tail or very thick body hair in a human baby.\n" +
        "- **A written answer** on homologous organs scores with the definition (same structure, different function) and at least two named examples.",
      table: {
        columns: ["Evidence", "What it is", "Example"],
        rows: [
          { cells: ["Homologous organs", "Same structure and origin, different function", "Forelimbs of a frog, a bird and a human"] },
          { cells: ["Analogous organs", "Different structure, same function", "Wings of a butterfly and a bird"] },
          { cells: ["Vestigial organs", "No clear use now, useful in ancestors", "Appendix in humans"] },
          { cells: ["Atavism", "An ancestral character comes back in a child", "A tail-like structure in a human baby"], pyqExampleId: "0d688844-1dab-40d5-8eb0-7dcf39e8cc66", noteAmber: "Board 2025 asked: MCQ, the meaning of atavism" },
          { cells: ["Fossils", "Remains of old organisms preserved in rock", "Fossil fish and fern leaves in rocks"] },
        ],
      },
      practiceSet: [
        { prompt: "The wing of a butterfly and the wing of a bird do the same job but are built differently. What kind of organs are they?", answer: "Analogous organs" },
        { prompt: "Name one vestigial organ in the human body.", answer: "The appendix" },
        { prompt: "What is a fossil?", answer: "The remains or impression of an organism that lived long ago, preserved in rock" },
      ],
      pyqExampleId: "89fe6c45-ffbc-470a-add3-824b3442c7d5",
      traps: [
        {
          title: "Homologous and analogous swapped",
          body: "Homologous organs share a structure but differ in function. Analogous organs share a function but differ in structure. Same build means homologous.",
        },
        {
          title: "Atavism taken as ordinary inheritance",
          body: "Getting a trait from your parents is ordinary heredity. Atavism is a trait of distant ancestors that the parents themselves do not show.",
        },
        {
          title: "Homologous organs without examples",
          body: "\"Give examples\" carries marks of its own. Name at least two animals whose forelimbs share the bone plan, such as a lizard and a human.",
        },
      ],
    },
  ],
};
